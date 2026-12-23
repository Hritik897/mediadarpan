import { ensureSchema, getPool, isMySqlConfigured, parseJsonCol, RowDataPacket } from "@/lib/mysql";
import {
  ALL_ARTICLES,
  EDITORS_PICKS_ARTICLES,
  MOST_READ_ARTICLES,
  PUBLIC_PULSE_POLL,
  VIDEOS_LIST,
  VISUAL_STORIES,
  getArticlesByCategory as staticGetByCategory,
  getArticleBySlug as staticGetBySlug,
  searchArticles as staticSearchArticles,
} from "@/data/articles";
import type { Article, PollData, PollOption, VideoItem, VisualStory } from "@/types/news";
import { AdItem, mapAdRow } from "@/lib/mysql-mappers";

function mapPublicArticleRow(row: RowDataPacket): Article {
  return {
    id: String(row.id || row.legacy_id || row.slug),
    slug: String(row.slug || ""),
    category: String(row.category || ""),
    categorySlug: String(row.category_slug || ""),
    subcategory: row.subcategory ? String(row.subcategory) : undefined,
    title: String(row.title || ""),
    excerpt: String(row.excerpt || ""),
    author: String(row.author || ""),
    authorRole: row.author_role ? String(row.author_role) : undefined,
    authorAvatar: row.author_avatar ? String(row.author_avatar) : undefined,
    publishedAt: String(row.published_at || ""),
    updatedAt: String(row.updated_at_display || row.published_at || ""),
    location: String(row.location || "Kathmandu"),
    image: String(row.image || "/images/articles/dummyimg.jpg"),
    imageCaption: row.image_caption ? String(row.image_caption) : undefined,
    imageCredit: row.image_credit ? String(row.image_credit) : undefined,
    body: parseJsonCol<string[]>(row.body, []),
    isOpinion: Boolean(row.is_opinion),
    isFeatured: Boolean(row.is_featured),
    views: typeof row.views === "number" ? row.views : Number(row.views || 0),
    tags: parseJsonCol<string[]>(row.tags, []),
    seo: parseJsonCol<{
      metaTitle?: string;
      metaDescription?: string;
      keywords?: string;
      ogImage?: string;
    }>(row.seo, {}),
  };
}

export async function searchPublishedArticles(
  query: string,
  limit = 30
): Promise<Article[]> {
  if (!isMySqlConfigured()) return staticSearchArticles(query);
  try {
    await ensureSchema();
    const pool = getPool();
    const q = query.trim();
    if (!q) {
      const [rows] = await pool.query<RowDataPacket[]>(
        "SELECT * FROM articles WHERE status = 'published' ORDER BY published_date DESC LIMIT ?",
        [limit]
      );
      return rows.length > 0 ? rows.map(mapPublicArticleRow) : staticSearchArticles(query);
    }
    const like = `%${q}%`;
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM articles
       WHERE status = 'published'
         AND (title LIKE ? OR excerpt LIKE ? OR author LIKE ? OR category LIKE ?)
       ORDER BY published_date DESC
       LIMIT ?`,
      [like, like, like, like, limit]
    );
    return rows.map(mapPublicArticleRow);
  } catch {
    return staticSearchArticles(query);
  }
}

export async function getPublishedArticles(limit = 50): Promise<Article[]> {
  if (!isMySqlConfigured()) return ALL_ARTICLES.slice(0, limit);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE status = 'published' ORDER BY published_date DESC, created_at DESC LIMIT ?",
      [limit]
    );
    if (rows.length === 0) return ALL_ARTICLES.slice(0, limit);
    return rows.map(mapPublicArticleRow);
  } catch {
    return ALL_ARTICLES.slice(0, limit);
  }
}

export async function getTodayPublishedArticles(
  fallbackLimit = 30
): Promise<{ articles: Article[]; isTodayOnly: boolean }> {
  if (!isMySqlConfigured()) {
    return { articles: ALL_ARTICLES.slice(0, fallbackLimit), isTodayOnly: false };
  }
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE status = 'published' AND DATE(created_at) = CURDATE() ORDER BY published_date DESC, created_at DESC"
    );
    if (rows.length > 0) {
      return { articles: rows.map(mapPublicArticleRow), isTodayOnly: true };
    }
    const fallback = await getPublishedArticles(fallbackLimit);
    return { articles: fallback, isTodayOnly: false };
  } catch {
    return { articles: ALL_ARTICLES.slice(0, fallbackLimit), isTodayOnly: false };
  }
}

export async function getPublishedArticlesByCategory(
  categorySlug: string
): Promise<Article[]> {
  if (!isMySqlConfigured()) return staticGetByCategory(categorySlug);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE status = 'published' AND category_slug = ? ORDER BY published_date DESC, created_at DESC",
      [categorySlug.toLowerCase()]
    );
    if (rows.length === 0) return staticGetByCategory(categorySlug);
    return rows.map(mapPublicArticleRow);
  } catch {
    return staticGetByCategory(categorySlug);
  }
}

export async function getPublishedArticleBySlug(
  slug: string
): Promise<Article | undefined> {
  if (!isMySqlConfigured()) return staticGetBySlug(slug);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE slug = ? AND status = 'published' LIMIT 1",
      [slug]
    );
    if (rows.length === 0) return staticGetBySlug(slug);
    await pool.query("UPDATE articles SET views = views + 1 WHERE id = ?", [rows[0].id]);
    const mapped = mapPublicArticleRow(rows[0]);
    mapped.views = (mapped.views ?? 0) + 1;
    return mapped;
  } catch {
    return staticGetBySlug(slug);
  }
}

export async function getMostReadArticles(limit = 5): Promise<Article[]> {
  if (!isMySqlConfigured()) return MOST_READ_ARTICLES.slice(0, limit);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE status = 'published' ORDER BY views DESC LIMIT ?",
      [limit]
    );
    if (rows.length === 0) return MOST_READ_ARTICLES.slice(0, limit);
    return rows.map(mapPublicArticleRow);
  } catch {
    return MOST_READ_ARTICLES.slice(0, limit);
  }
}

export async function getEditorsPicks(limit = 5): Promise<Article[]> {
  if (!isMySqlConfigured()) return EDITORS_PICKS_ARTICLES.slice(0, limit);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE status = 'published' AND is_featured = 1 ORDER BY published_date DESC LIMIT ?",
      [limit]
    );
    if (rows.length === 0) return EDITORS_PICKS_ARTICLES.slice(0, limit);
    return rows.map(mapPublicArticleRow);
  } catch {
    return EDITORS_PICKS_ARTICLES.slice(0, limit);
  }
}

export async function getActivePoll(): Promise<PollData> {
  if (!isMySqlConfigured()) return PUBLIC_PULSE_POLL;
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM polls WHERE is_active = 1 ORDER BY created_at DESC LIMIT 1"
    );
    if (rows.length === 0) return PUBLIC_PULSE_POLL;
    const row = rows[0];
    return {
      id: String(row.slug || row.id),
      image: String(row.image || "/images/articles/dummyimg.jpg"),
      question: String(row.question),
      options: parseJsonCol<PollOption[]>(row.options, []),
    };
  } catch {
    return PUBLIC_PULSE_POLL;
  }
}

export async function getPublishedVideos(limit = 8): Promise<VideoItem[]> {
  if (!isMySqlConfigured()) return VIDEOS_LIST.slice(0, limit);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM videos WHERE is_published = 1 ORDER BY created_at DESC LIMIT ?",
      [limit]
    );
    if (rows.length === 0) return VIDEOS_LIST.slice(0, limit);
    return rows.map((d) => ({
      id: String(d.id),
      slug: String(d.slug),
      title: String(d.title),
      image: String(d.image),
      duration: String(d.duration),
      publishedAt: String(d.published_at),
      description: String(d.description || ""),
    }));
  } catch {
    return VIDEOS_LIST.slice(0, limit);
  }
}

export async function getPublishedVisualStories(
  limit = 8
): Promise<VisualStory[]> {
  if (!isMySqlConfigured()) return VISUAL_STORIES.slice(0, limit);
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM visual_stories WHERE is_published = 1 ORDER BY created_at DESC LIMIT ?",
      [limit]
    );
    if (rows.length === 0) return VISUAL_STORIES.slice(0, limit);
    return rows.map((d) => ({
      id: String(d.id),
      slug: String(d.slug),
      title: String(d.title),
      image: String(d.image),
      photoCount: Number(d.photo_count || 1),
      photographer: String(d.photographer || "Post Photo"),
      date: String(d.date),
      description: String(d.description || ""),
    }));
  } catch {
    return VISUAL_STORIES.slice(0, limit);
  }
}

export async function getActiveAdsByPlacement(
  placement?: AdItem["placement"]
): Promise<AdItem[]> {
  if (!isMySqlConfigured()) return [];
  try {
    await ensureSchema();
    const pool = getPool();
    const [rows] = placement
      ? await pool.query<RowDataPacket[]>(
          "SELECT * FROM advertisements WHERE is_active = 1 AND placement = ? ORDER BY display_order ASC, created_at DESC",
          [placement]
        )
      : await pool.query<RowDataPacket[]>(
          "SELECT * FROM advertisements WHERE is_active = 1 ORDER BY display_order ASC, created_at DESC"
        );
    return rows.map(mapAdRow);
  } catch {
    return [];
  }
}
