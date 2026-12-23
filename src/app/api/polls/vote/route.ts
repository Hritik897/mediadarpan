import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, isMySqlConfigured, RowDataPacket } from "@/lib/mysql";
import { mapPollRow } from "@/lib/mysql-mappers";

export async function POST(req: NextRequest) {
  try {
    if (!isMySqlConfigured()) {
      return NextResponse.json({ ok: true, localOnly: true });
    }

    const { pollId, optionId } = await req.json();
    if (!pollId || !optionId) {
      return NextResponse.json(
        { error: "pollId and optionId required" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const isNumeric = /^\d+$/.test(String(pollId));
    const [rows] = await pool.query<RowDataPacket[]>(
      isNumeric
        ? "SELECT * FROM polls WHERE id = ? LIMIT 1"
        : "SELECT * FROM polls WHERE slug = ? LIMIT 1",
      [isNumeric ? Number(pollId) : String(pollId)]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Poll not found" }, { status: 404 });
    }

    const poll = mapPollRow(rows[0]);
    const updatedOptions = poll.options.map((o) =>
      o.id === optionId ? { ...o, votes: o.votes + 1 } : o
    );

    await pool.query("UPDATE polls SET options = ? WHERE id = ?", [
      JSON.stringify(updatedOptions),
      poll.id,
    ]);

    revalidatePath("/");
    return NextResponse.json({
      ok: true,
      poll: { ...poll, options: updatedOptions },
    });
  } catch (err) {
    console.error("Poll vote error:", err);
    return NextResponse.json({ error: "Vote failed" }, { status: 500 });
  }
}
