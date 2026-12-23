import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapUserRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";

const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["admin", "editor", "author", "reader"]),
  bio: z.string().optional(),
});

export async function GET() {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, name, email, role, avatar, bio, is_active, last_login_at, created_at FROM users ORDER BY created_at DESC"
    );
    return NextResponse.json({ users: rows.map(mapUserRow) });
  } catch (err) {
    console.error("GET users error:", err);
    return NextResponse.json({ error: "Failed to load users" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid user data" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const email = parsed.data.email.toLowerCase();

    const [existing] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if (existing.length > 0) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (name, email, password_hash, role, bio, is_active) VALUES (?, ?, ?, ?, ?, 1)",
      [parsed.data.name, email, passwordHash, parsed.data.role, parsed.data.bio || ""]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, name, email, role, avatar, bio, is_active, last_login_at, created_at FROM users WHERE id = ?",
      [res.insertId]
    );

    return NextResponse.json({ user: mapUserRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST user error:", err);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
