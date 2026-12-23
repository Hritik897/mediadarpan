import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool } from "@/lib/mysql";
import { getServerSession, hasRole } from "@/lib/auth";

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
    await pool.query("DELETE FROM videos WHERE id = ?", [Number(id)]);
    revalidatePath("/");
    revalidatePath("/videos");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE video error:", err);
    return NextResponse.json({ error: "Failed to delete video" }, { status: 500 });
  }
}
