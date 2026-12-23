import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { ensureSchema, getPool, isMySqlConfigured, RowDataPacket } from "@/lib/mysql";
import { SESSION_COOKIE_NAME, signSessionToken, UserRole } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    if (!isMySqlConfigured()) {
      return NextResponse.json(
        { error: "DATABASE_URL (MySQL) is not configured in .env.local" },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, name, email, password_hash, role, avatar, is_active FROM users WHERE email = ? LIMIT 1",
      [parsed.data.email.toLowerCase()]
    );

    const user = rows[0];
    if (!user || !user.is_active) {
      return NextResponse.json(
        { error: "Invalid credentials or inactive account." },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(parsed.data.password, String(user.password_hash));
    if (!valid) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    await pool.query("UPDATE users SET last_login_at = NOW() WHERE id = ?", [user.id]);

    const token = await signSessionToken({
      userId: String(user.id),
      email: String(user.email),
      name: String(user.name),
      role: user.role as UserRole,
      avatar: user.avatar ? String(user.avatar) : undefined,
    });

    const res = NextResponse.json({
      user: {
        id: String(user.id),
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
