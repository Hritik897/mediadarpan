import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapPollRow } from "@/lib/mysql-mappers";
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

    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const body = await req.json();

    if (body.isActive === true) {
      await pool.query("UPDATE polls SET is_active = 0 WHERE id != ?", [Number(id)]);
    }

    const [existingRows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM polls WHERE id = ? LIMIT 1",
      [Number(id)]
    );
    if (existingRows.length === 0) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }
    const existing = mapPollRow(existingRows[0]);

    await pool.query(
      "UPDATE polls SET question = ?, image = ?, options = ?, is_active = ? WHERE id = ?",
      [
        body.question ?? existing.question,
        body.image ?? existing.image,
        JSON.stringify(body.options ?? existing.options),
        body.isActive !== undefined ? (body.isActive ? 1 : 0) : existing.isActive ? 1 : 0,
        Number(id),
      ]
    );

    const [updated] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM polls WHERE id = ?",
      [Number(id)]
    );

    revalidatePath("/");
    return NextResponse.json({ poll: mapPollRow(updated[0]) });
  } catch (err) {
    console.error("PATCH poll error:", err);
    return NextResponse.json({ error: "Failed to update poll" }, { status: 500 });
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
    await pool.query("DELETE FROM polls WHERE id = ?", [Number(id)]);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE poll error:", err);
    return NextResponse.json({ error: "Failed to delete poll" }, { status: 500 });
  }
}
