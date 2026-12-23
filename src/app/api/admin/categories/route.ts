import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
import { mapCategoryRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";
import { slugify } from "@/lib/slugify";

const categorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().optional(),
  subcategories: z.array(z.string()).optional(),
  order: z.number().optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories ORDER BY display_order ASC, name ASC"
    );
    return NextResponse.json({ categories: rows.map(mapCategoryRow) });
  } catch (err) {
    console.error("GET categories error:", err);
    return NextResponse.json({ error: "Failed to load categories" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid category data" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    const slug = slugify(parsed.data.slug || parsed.data.name);

    const [existing] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM categories WHERE slug = ? LIMIT 1",
      [slug]
    );
    if (existing.length > 0) {
      return NextResponse.json({ error: "Category slug already exists" }, { status: 409 });
    }

    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO categories (name, slug, description, subcategories, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?)",
      [
        parsed.data.name,
        slug,
        parsed.data.description || "",
        JSON.stringify(parsed.data.subcategories || []),
        parsed.data.order ?? 0,
        parsed.data.isActive ?? true ? 1 : 0,
      ]
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories WHERE id = ?",
      [res.insertId]
    );

    revalidatePath("/");
    return NextResponse.json({ category: mapCategoryRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error("POST category error:", err);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
