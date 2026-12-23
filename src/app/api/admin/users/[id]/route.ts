import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapUserRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM users WHERE id = ? LIMIT 1",
      [Number(id)]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const existing = rows[0];
    const body = await req.json();

    const name = body.name !== undefined ? body.name : existing.name;
    const role = body.role !== undefined ? body.role : existing.role;
    const bio = body.bio !== undefined ? body.bio : existing.bio;
    const isActive =
      body.isActive !== undefined ? (body.isActive ? 1 : 0) : existing.is_active;
    const passwordHash =
      body.password && String(body.password).length >= 6
        ? await bcrypt.hash(String(body.password), 12)
        : existing.password_hash;

    await pool.query(
      "UPDATE users SET name = ?, role = ?, bio = ?, is_active = ?, password_hash = ? WHERE id = ?",
      [name, role, bio, isActive, passwordHash, Number(id)]
    );

    const [updated] = await pool.query<RowDataPacket[]>(
      "SELECT id, name, email, role, avatar, bio, is_active FROM users WHERE id = ?",
      [Number(id)]
    );

    return NextResponse.json({ user: mapUserRow(updated[0]) });
  } catch (err) {
    console.error("PATCH user error:", err);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    if (session?.userId === id) {
      return NextResponse.json(
        { error: "You cannot delete your own account" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query("DELETE FROM users WHERE id = ?", [Number(id)]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE user error:", err);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
