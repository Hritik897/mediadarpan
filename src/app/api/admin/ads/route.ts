import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapAdRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";

const adSchema = z.object({
  title: z.string().min(2, "Title is required"),
  placement: z.enum([
    "homepage_leaderboard",
    "homepage_mid",
    "epaper_banner",
    "epaper_sidebar",
    "article_inline",
    "category_banner",
  ]),
  imageUrl: z.string().optional(),
  headline: z.string().optional(),
  subtext: z.string().optional(),
  ctaText: z.string().optional(),
  targetUrl: z.string().optional(),
  bgColor: z.string().optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().int().optional(),
});

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM advertisements ORDER BY placement ASC, display_order ASC, created_at DESC"
    );
    return NextResponse.json({ ads: rows.map(mapAdRow) });
  } catch (err) {
    console.error("GET ads error:", err);
    return NextResponse.json(
      { error: "Failed to load advertisements" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const raw = await req.json();
    const parsed = adSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid advertisement data" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const d = parsed.data;

    const [res] = await pool.query<ResultSetHeader>(
      `INSERT INTO advertisements (
        title, placement, image_url, headline, subtext, cta_text, target_url, bg_color, is_active, display_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.title.trim(),
        d.placement,
        (d.imageUrl || "").trim(),
        (d.headline || d.title).trim(),
        (d.subtext || "").trim(),
        (d.ctaText || "Learn More").trim(),
        (d.targetUrl || "/about/advertise").trim(),
        (d.bgColor || "#911118").trim(),
        d.isActive !== false ? 1 : 0,
        d.displayOrder ?? 0,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM advertisements WHERE id = ?",
      [res.insertId]
    );

    revalidatePath("/", "layout");
    revalidatePath("/epaper");
    return NextResponse.json({ ad: mapAdRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST ad error:", err);
    return NextResponse.json(
      { error: "Failed to create advertisement" },
      { status: 500 }
    );
  }
}
