import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapMediaRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const body = await req.json();

    await pool.query(
      "UPDATE media SET alt = ?, caption = ?, credit = ? WHERE id = ?",
      [body.alt ?? "", body.caption ?? "", body.credit ?? "", Number(id)]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM media WHERE id = ?",
      [Number(id)]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    return NextResponse.json({ media: mapMediaRow(rows[0]) });
  } catch (err) {
    console.error("PATCH media error:", err);
    return NextResponse.json({ error: "Failed to update media" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT filename FROM media WHERE id = ? LIMIT 1",
      [Number(id)]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    const filePath = path.join(process.cwd(), "public", "uploads", String(rows[0].filename));
    await fs.unlink(filePath).catch(() => {});
    await pool.query("DELETE FROM media WHERE id = ?", [Number(id)]);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE media error:", err);
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
