import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapAdRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    const adId = Number(id);
    if (Number.isNaN(adId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    const [existing] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM advertisements WHERE id = ? LIMIT 1",
      [adId]
    );
    if (existing.length === 0) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 });
    }

    const body = await req.json();
    const current = mapAdRow(existing[0]);

    await pool.query(
      `UPDATE advertisements SET
        title = ?, placement = ?, image_url = ?, headline = ?, subtext = ?,
        cta_text = ?, target_url = ?, bg_color = ?, is_active = ?, display_order = ?
       WHERE id = ?`,
      [
        body.title !== undefined ? String(body.title).trim() : current.title,
        body.placement !== undefined ? String(body.placement) : current.placement,
        body.imageUrl !== undefined ? String(body.imageUrl).trim() : current.imageUrl,
        body.headline !== undefined ? String(body.headline).trim() : current.headline,
        body.subtext !== undefined ? String(body.subtext).trim() : current.subtext,
        body.ctaText !== undefined ? String(body.ctaText).trim() : current.ctaText,
        body.targetUrl !== undefined ? String(body.targetUrl).trim() : current.targetUrl,
        body.bgColor !== undefined ? String(body.bgColor).trim() : current.bgColor,
        body.isActive !== undefined ? (body.isActive ? 1 : 0) : current.isActive ? 1 : 0,
        body.displayOrder !== undefined ? Number(body.displayOrder) : current.displayOrder,
        adId,
      ]
    );

    const [updated] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM advertisements WHERE id = ?",
      [adId]
    );

    revalidatePath("/", "layout");
    revalidatePath("/epaper");
    return NextResponse.json({ ad: mapAdRow(updated[0]) });
  } catch (err) {
    console.error("PATCH ad error:", err);
    return NextResponse.json({ error: "Failed to update ad" }, { status: 500 });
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

    const { id } = await context.params;
    const adId = Number(id);
    if (Number.isNaN(adId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query("DELETE FROM advertisements WHERE id = ?", [adId]);

    revalidatePath("/", "layout");
    revalidatePath("/epaper");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE ad error:", err);
    return NextResponse.json({ error: "Failed to delete ad" }, { status: 500 });
  }
}
