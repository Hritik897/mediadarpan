import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();

    const [[aggRow], [todayRow]] = await Promise.all([
      pool.query<RowDataPacket[]>(`
        SELECT
          COUNT(*) AS totalArticles,
          SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS publishedArticles,
          SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) AS draftArticles,
          SUM(CASE WHEN status = 'pending_review' THEN 1 ELSE 0 END) AS pendingArticles,
          SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) AS archivedArticles
        FROM articles
      `),
      pool.query<RowDataPacket[]>(`
        SELECT COUNT(*) AS todayArticles
        FROM articles
        WHERE DATE(created_at) = CURDATE()
      `),
    ]);

    let recentLogs: string[] = [];
    let lastSyncLine: string | null = null;
    try {
      const logPath = path.join(process.cwd(), "logs", "nightly_sync.log");
      const content = await fs.readFile(logPath, "utf-8");
      const lines = content
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      recentLogs = lines.slice(-20).reverse();
      lastSyncLine =
        [...lines].reverse().find((l) => l.includes("Sync complete")) ||
        lines[lines.length - 1] ||
        null;
    } catch {
      recentLogs = [];
    }

    const agg = aggRow[0] || {};
    return NextResponse.json({
      counts: {
        totalArticles: Number(agg.totalArticles || 0),
        publishedArticles: Number(agg.publishedArticles || 0),
        draftArticles: Number(agg.draftArticles || 0),
        pendingArticles: Number(agg.pendingArticles || 0),
        archivedArticles: Number(agg.archivedArticles || 0),
        todayArticles: Number(todayRow[0]?.todayArticles || 0),
      },
      lastSyncLine,
      recentLogs,
    });
  } catch (err) {
    console.error("GET sync-status error:", err);
    return NextResponse.json(
      { error: "Failed to load article & sync status" },
      { status: 500 }
    );
  }
}
