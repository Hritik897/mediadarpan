import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapVideoRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";
import { formatDisplayDate, slugify } from "@/lib/slugify";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM videos ORDER BY created_at DESC"
    );
    return NextResponse.json({ videos: rows.map(mapVideoRow) });
  } catch (err) {
    console.error("GET videos error:", err);
    return NextResponse.json({ error: "Failed to load videos" }, { status: 500 });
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
      "INSERT INTO videos (slug, title, image, video_url, duration, published_at, description, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        slug,
        body.title,
        body.image || "/images/articles/dummyimg.jpg",
        body.videoUrl || "",
        body.duration || "03:00",
        body.publishedAt || formatDisplayDate(),
        body.description || "",
        body.isPublished ?? true ? 1 : 0,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM videos WHERE id = ?",
      [res.insertId]
    );

    revalidatePath("/");
    revalidatePath("/videos");
    return NextResponse.json({ video: mapVideoRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST video error:", err);
    return NextResponse.json({ error: "Failed to create video" }, { status: 500 });
  }
}
