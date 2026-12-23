import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import {
  ensureSchema,
  getPool,
  isMySqlConfigured,
  ResultSetHeader,
  RowDataPacket,
} from "@/lib/mysql";
import { READER_COOKIE_NAME, signSessionToken } from "@/lib/auth";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: NextRequest) {
  try {
    if (!isMySqlConfigured()) {
      return NextResponse.json(
        { error: "Database is not configured" },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration data" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const email = parsed.data.email.trim().toLowerCase();
    const name = parsed.data.name.trim();

    const [existing] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (name, email, password_hash, role, bio, is_active, last_login_at) VALUES (?, ?, ?, 'reader', 'Registered Reader', 1, NOW())",
      [name, email, passwordHash]
    );

    const userId = String(res.insertId);
    const token = await signSessionToken({
      userId,
      email,
      name,
      role: "reader",
    });

    const response = NextResponse.json(
      {
        user: {
          userId,
          name,
          email,
          role: "reader",
        },
      },
      { status: 201 }
    );

    response.cookies.set(READER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return response;
  } catch (err) {
    console.error("Reader register error:", err);
    return NextResponse.json(
      { error: "Failed to create reader account" },
      { status: 500 }
    );
  }
}
