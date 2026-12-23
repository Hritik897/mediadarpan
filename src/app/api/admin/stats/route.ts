import { NextResponse } from "next/server";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";

export async function GET() {
  try {
    await ensureSchema();
    const pool = getPool();

    const [
      [articleAgg],
      [catRow],
      [mediaRow],
      [userRow],
      [pollRow],
      [videoRow],
      [storyRow],
      [recentArticles],
      [topArticles],
    ] = await Promise.all([
      pool.query<RowDataPacket[]>(`
        SELECT
          COUNT(*) AS totalArticles,
          SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END) AS publishedArticles,
          SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END) AS draftArticles,
          SUM(CASE WHEN status = 'pending_review' THEN 1 ELSE 0 END) AS pendingArticles,
          SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END) AS archivedArticles,
          COALESCE(SUM(views), 0) AS totalViews
        FROM articles
      `),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM categories"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM media"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM users"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM polls"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM videos"),
      pool.query<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM visual_stories"),
      pool.query<RowDataPacket[]>(`
        SELECT id, title, slug, category, category_slug, status, author, updated_at_display, views
        FROM articles
        ORDER BY updated_at DESC
        LIMIT 6
      `),
      pool.query<RowDataPacket[]>(`
        SELECT id, title, slug, category, category_slug, views, published_at
        FROM articles
        WHERE status = 'published'
        ORDER BY views DESC
        LIMIT 5
      `),
    ]);

    const agg = articleAgg[0] || {};

    return NextResponse.json({
      counts: {
        totalArticles: Number(agg.totalArticles || 0),
        publishedArticles: Number(agg.publishedArticles || 0),
        draftArticles: Number(agg.draftArticles || 0),
        pendingArticles: Number(agg.pendingArticles || 0),
        archivedArticles: Number(agg.archivedArticles || 0),
        totalCategories: Number(catRow[0]?.cnt || 0),
        totalMedia: Number(mediaRow[0]?.cnt || 0),
        totalUsers: Number(userRow[0]?.cnt || 0),
        totalPolls: Number(pollRow[0]?.cnt || 0),
        totalVideos: Number(videoRow[0]?.cnt || 0),
        totalVisualStories: Number(storyRow[0]?.cnt || 0),
        totalViews: Number(agg.totalViews || 0),
      },
      recentArticles: recentArticles.map((r) => ({
        _id: String(r.id),
        title: r.title,
        slug: r.slug,
        category: r.category,
        categorySlug: r.category_slug,
        status: r.status,
        author: r.author,
        updatedAtDisplay: r.updated_at_display,
        views: Number(r.views || 0),
      })),
      topArticles: topArticles.map((r) => ({
        _id: String(r.id),
        title: r.title,
        slug: r.slug,
        category: r.category,
        categorySlug: r.category_slug,
        views: Number(r.views || 0),
        publishedAt: r.published_at,
      })),
    });
  } catch (err) {
    console.error("Stats error:", err);
    return NextResponse.json(
      { error: "Failed to load dashboard stats" },
      { status: 500 }
    );
  }
}
