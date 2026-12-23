import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapMediaRow } from "@/lib/mysql-mappers";
import { getServerSession } from "@/lib/auth";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM media ORDER BY created_at DESC LIMIT 100"
    );
    return NextResponse.json({ media: rows.map(mapMediaRow) });
  } catch (err) {
    console.error("GET media error:", err);
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const alt = String(formData.get("alt") || "");
    const caption = String(formData.get("caption") || "");
    const credit = String(formData.get("credit") || "");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(file.name) || ".jpg";
    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-");
    const filename = `${safeBase}-${Date.now()}${ext}`;

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, filename), buffer);

    await ensureSchema();
    const pool = getPool();
    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO media (filename, original_name, url, mime_type, size, alt, caption, credit, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        filename,
        file.name,
        `/uploads/${filename}`,
        file.type || "image/jpeg",
        file.size,
        alt,
        caption,
        credit,
        Number(session.userId) || null,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM media WHERE id = ?",
      [res.insertId]
    );

    return NextResponse.json({ media: mapMediaRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST media error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
