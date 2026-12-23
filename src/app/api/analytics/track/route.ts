import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getPool, isMySqlConfigured } from "@/lib/mysql";

export async function POST(req: NextRequest) {
  try {
    if (!isMySqlConfigured()) {
      return NextResponse.json({ ok: true });
    }

    const body = await req.json();
    const visitorId = String(body.visitorId || "").slice(0, 120);
    const path = String(body.path || "/").slice(0, 500);
    const eventType = body.eventType === "engagement" ? "engagement" : "page_view";
    const durationSeconds = Math.min(3600, Math.max(0, Number(body.durationSeconds || 0)));
    const referrer = String(body.referrer || "").slice(0, 500);

    if (!visitorId || path.startsWith("/admin")) {
      return NextResponse.json({ ok: true });
    }

    // Parse /<category>/<slug> or /<category>
    const segments = path.split("?")[0].split("/").filter(Boolean);
    const categorySlug = segments[0] || "";
    const articleSlug = segments.length >= 2 ? segments[1] : "";

    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `INSERT INTO analytics_events (
        visitor_id, path, article_slug, category_slug, event_type, duration_seconds, referrer
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [visitorId, path, articleSlug, categorySlug, eventType, durationSeconds, referrer]
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
