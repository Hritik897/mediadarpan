import { NextResponse } from "next/server";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();

    const [
      [summaryRows],
      [articleViewsRows],
      [dailyRows],
      [topArticlesRows],
      [categoryRows],
    ] = await Promise.all([
      pool.query<RowDataPacket[]>(`
        SELECT
          COUNT(DISTINCT visitor_id) AS uniqueVisitors,
          SUM(CASE WHEN event_type = 'page_view' THEN 1 ELSE 0 END) AS trackedPageViews,
          COALESCE(ROUND(AVG(CASE WHEN event_type = 'engagement' AND duration_seconds > 0 THEN duration_seconds END)), 0) AS avgEngagementSec
        FROM analytics_events
        WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      `),
      pool.query<RowDataPacket[]>(`
        SELECT COALESCE(SUM(views), 0) AS totalArticleViews
        FROM articles
        WHERE status = 'published'
      `),
      pool.query<RowDataPacket[]>(`
        SELECT
          DATE_FORMAT(created_at, '%b %d') AS dayLabel,
          DATE(created_at) AS dayDate,
          SUM(CASE WHEN event_type = 'page_view' THEN 1 ELSE 0 END) AS pageViews,
          COUNT(DISTINCT visitor_id) AS visitors
        FROM analytics_events
        WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
        GROUP BY DATE(created_at), DATE_FORMAT(created_at, '%b %d')
        ORDER BY dayDate ASC
      `),
      pool.query<RowDataPacket[]>(`
        SELECT
          a.id,
          a.title,
          a.slug,
          a.category,
          a.category_slug,
          a.author,
          a.views,
          a.published_at,
          COALESCE(ROUND(AVG(CASE WHEN e.event_type = 'engagement' AND e.duration_seconds > 0 THEN e.duration_seconds END)), 0) AS avgTimeSec
        FROM articles a
        LEFT JOIN analytics_events e ON e.article_slug = a.slug
        WHERE a.status = 'published'
        GROUP BY a.id
        ORDER BY a.views DESC
        LIMIT 10
      `),
      pool.query<RowDataPacket[]>(`
        SELECT
          category,
          category_slug,
          COUNT(*) AS articleCount,
          COALESCE(SUM(views), 0) AS totalViews
        FROM articles
        WHERE status = 'published'
        GROUP BY category, category_slug
        ORDER BY totalViews DESC
        LIMIT 8
      `),
    ]);

    const summary = summaryRows[0] || {};
    const totalArticleViews = Number(articleViewsRows[0]?.totalArticleViews || 0);
    const trackedPageViews = Number(summary.trackedPageViews || 0);

    return NextResponse.json({
      summary: {
        uniqueVisitors: Number(summary.uniqueVisitors || 0),
        pageViews: Math.max(trackedPageViews, totalArticleViews),
        trackedPageViews,
        avgEngagementSec: Number(summary.avgEngagementSec || 0),
        totalArticleViews,
      },
      dailyTrend: dailyRows.map((r) => ({
        dayLabel: String(r.dayLabel),
        pageViews: Number(r.pageViews || 0),
        visitors: Number(r.visitors || 0),
      })),
      popularArticles: topArticlesRows.map((r) => ({
        _id: String(r.id),
        title: String(r.title),
        slug: String(r.slug),
        category: String(r.category),
        categorySlug: String(r.category_slug),
        author: String(r.author),
        views: Number(r.views || 0),
        publishedAt: String(r.published_at),
        avgTimeSec: Number(r.avgTimeSec || 0),
      })),
      categoryBreakdown: categoryRows.map((r) => ({
        category: String(r.category),
        categorySlug: String(r.category_slug),
        articleCount: Number(r.articleCount || 0),
        totalViews: Number(r.totalViews || 0),
      })),
    });
  } catch (err) {
    console.error("Analytics error:", err);
    return NextResponse.json(
      { error: "Failed to load analytics" },
      { status: 500 }
    );
  }
}
