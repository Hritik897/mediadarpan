import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapCategoryRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";
import { slugify } from "@/lib/slugify";

export async function PATCH(
  req: NextRequest,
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
    const [existingRows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories WHERE id = ? LIMIT 1",
      [Number(id)]
    );
    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const existing = mapCategoryRow(existingRows[0]);
    const body = await req.json();

    await pool.query(
      "UPDATE categories SET name = ?, slug = ?, description = ?, subcategories = ?, display_order = ?, is_active = ? WHERE id = ?",
      [
        body.name !== undefined ? body.name : existing.name,
        body.slug !== undefined ? slugify(body.slug) : existing.slug,
        body.description !== undefined ? body.description : existing.description,
        JSON.stringify(body.subcategories !== undefined ? body.subcategories : existing.subcategories),
        body.order !== undefined ? Number(body.order) : existing.order,
        body.isActive !== undefined ? (body.isActive ? 1 : 0) : existing.isActive ? 1 : 0,
        existing.id,
      ]
    );

    const [updated] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM categories WHERE id = ?",
      [existing.id]
    );

    revalidatePath("/");
    return NextResponse.json({ category: mapCategoryRow(updated[0]) });
  } catch (err) {
    console.error("PATCH category error:", err);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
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
    await pool.query("DELETE FROM categories WHERE id = ?", [Number(id)]);

    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE category error:", err);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
