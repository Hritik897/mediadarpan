import type { MetadataRoute } from "next";
import { ensureSchema, getPool, isMySqlConfigured, RowDataPacket } from "@/lib/mysql";
import { ALL_ARTICLES } from "@/data/articles";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/+$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "hourly", priority: 1.0 },
    { url: `${baseUrl}/videos`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/visual-stories`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/epaper`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
  ];

  if (!isMySqlConfigured()) {
    const fallbackArticles: MetadataRoute.Sitemap = ALL_ARTICLES.map((art) => ({
      url: `${baseUrl}/${art.categorySlug}/${art.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));
    return [...staticRoutes, ...fallbackArticles];
  }

  try {
    await ensureSchema();
    const pool = getPool();

    const [[catRows], [artRows]] = await Promise.all([
      pool.query<RowDataPacket[]>(
        "SELECT slug, updated_at FROM categories WHERE is_active = 1"
      ),
      pool.query<RowDataPacket[]>(
        "SELECT slug, category_slug, updated_at FROM articles WHERE status = 'published' ORDER BY published_date DESC LIMIT 1000"
      ),
    ]);

    const categoryUrls: MetadataRoute.Sitemap = catRows.map((c) => ({
      url: `${baseUrl}/${c.slug}`,
      lastModified: c.updated_at ? new Date(c.updated_at) : new Date(),
      changeFrequency: "hourly",
      priority: 0.85,
    }));

    const articleUrls: MetadataRoute.Sitemap = artRows.map((a) => ({
      url: `${baseUrl}/${a.category_slug}/${a.slug}`,
      lastModified: a.updated_at ? new Date(a.updated_at) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...categoryUrls, ...articleUrls];
  } catch {
    return staticRoutes;
  }
}
