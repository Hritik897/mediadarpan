import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapVisualStoryRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";
import { formatDisplayDate, slugify } from "@/lib/slugify";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM visual_stories ORDER BY created_at DESC"
    );
    return NextResponse.json({ stories: rows.map(mapVisualStoryRow) });
  } catch (err) {
    console.error("GET visual stories error:", err);
    return NextResponse.json({ error: "Failed to load visual stories" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    if (!body.title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    const slug = `${slugify(body.title)}-${Date.now().toString().slice(-4)}`;

    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO visual_stories (slug, title, image, photo_count, photographer, date, description, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        slug,
        body.title,
        body.image || "/images/articles/dummyimg.jpg",
        Number(body.photoCount || 1),
        body.photographer || "Post Photo",
        body.date || formatDisplayDate(),
        body.description || "",
        body.isPublished ?? true ? 1 : 0,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM visual_stories WHERE id = ?",
      [res.insertId]
    );

    revalidatePath("/");
    revalidatePath("/visual-stories");
    return NextResponse.json({ story: mapVisualStoryRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST visual story error:", err);
    return NextResponse.json({ error: "Failed to create visual story" }, { status: 500 });
  }
}
