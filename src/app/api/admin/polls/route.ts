import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapPollRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";
import { slugify } from "@/lib/slugify";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM polls ORDER BY created_at DESC"
    );
    return NextResponse.json({ polls: rows.map(mapPollRow) });
  } catch (err) {
    console.error("GET polls error:", err);
    return NextResponse.json({ error: "Failed to load polls" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    if (!body.question || !Array.isArray(body.options) || body.options.length < 2) {
      return NextResponse.json(
        { error: "Question and at least 2 options are required" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const isActive = body.isActive !== false;
    if (isActive) {
      await pool.query("UPDATE polls SET is_active = 0");
    }

    const slug = `${slugify(body.question).slice(0, 40)}-${Date.now().toString().slice(-4)}`;
    const options = body.options.map(
      (opt: string | { label: string; id?: string }, idx: number) =>
        typeof opt === "string"
          ? { id: `opt-${idx + 1}`, label: opt, votes: 0 }
          : { id: opt.id || `opt-${idx + 1}`, label: opt.label, votes: 0 }
    );

    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO polls (slug, image, question, options, is_active) VALUES (?, ?, ?, ?, ?)",
      [
        slug,
        body.image || "/images/articles/dummyimg.jpg",
        body.question,
        JSON.stringify(options),
        isActive ? 1 : 0,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM polls WHERE id = ?",
      [res.insertId]
    );

    revalidatePath("/");
    return NextResponse.json({ poll: mapPollRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST poll error:", err);
    return NextResponse.json({ error: "Failed to create poll" }, { status: 500 });
  }
}
