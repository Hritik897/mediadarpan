import { parseJsonCol, RowDataPacket } from "./mysql";

export function mapArticleRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    legacyId: row.legacy_id || undefined,
    slug: String(row.slug),
    category: String(row.category),
    categorySlug: String(row.category_slug),
    subcategory: row.subcategory ? String(row.subcategory) : "",
    title: String(row.title),
    excerpt: String(row.excerpt),
    author: String(row.author),
    authorRole: row.author_role ? String(row.author_role) : "",
    authorAvatar: row.author_avatar ? String(row.author_avatar) : "",
    publishedAt: String(row.published_at),
    publishedDate: row.published_date,
    updatedAtDisplay: String(row.updated_at_display),
    location: String(row.location || "Kathmandu"),
    image: String(row.image || "/images/articles/dummyimg.jpg"),
    imageCaption: row.image_caption ? String(row.image_caption) : "",
    imageCredit: row.image_credit ? String(row.image_credit) : "",
    body: parseJsonCol<string[]>(row.body, []),
    contentHtml: row.content_html ? String(row.content_html) : "",
    tags: parseJsonCol<string[]>(row.tags, []),
    status: String(row.status),
    isOpinion: Boolean(row.is_opinion),
    isFeatured: Boolean(row.is_featured),
    views: Number(row.views || 0),
    seo: parseJsonCol<{ metaTitle?: string; metaDescription?: string; ogImage?: string }>(
      row.seo,
      {}
    ),
  };
}

export function mapCategoryRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    name: String(row.name),
    slug: String(row.slug),
    description: row.description ? String(row.description) : "",
    subcategories: parseJsonCol<string[]>(row.subcategories, []),
    order: Number(row.display_order || 0),
    isActive: Boolean(row.is_active),
  };
}

export function mapUserRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    name: String(row.name),
    email: String(row.email),
    role: String(row.role),
    avatar: row.avatar ? String(row.avatar) : "",
    bio: row.bio ? String(row.bio) : "",
    isActive: Boolean(row.is_active),
    lastLoginAt: row.last_login_at ? String(row.last_login_at) : null,
    createdAt: row.created_at ? String(row.created_at) : null,
  };
}

export function mapMediaRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    filename: String(row.filename),
    originalName: String(row.original_name),
    url: String(row.url),
    mimeType: String(row.mime_type),
    size: Number(row.size),
    alt: row.alt ? String(row.alt) : "",
    caption: row.caption ? String(row.caption) : "",
    credit: row.credit ? String(row.credit) : "",
  };
}

export function mapPollRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    slug: String(row.slug),
    image: String(row.image || "/images/articles/dummyimg.jpg"),
    question: String(row.question),
    options: parseJsonCol<{ id: string; label: string; votes: number }[]>(
      row.options,
      []
    ),
    isActive: Boolean(row.is_active),
  };
}

export function mapVideoRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    slug: String(row.slug),
    title: String(row.title),
    image: String(row.image || "/images/articles/dummyimg.jpg"),
    videoUrl: row.video_url ? String(row.video_url) : "",
    duration: String(row.duration || "03:00"),
    publishedAt: String(row.published_at),
    description: row.description ? String(row.description) : "",
    isPublished: Boolean(row.is_published),
  };
}

export function mapVisualStoryRow(row: RowDataPacket) {
  return {
    _id: String(row.id),
    id: row.id,
    slug: String(row.slug),
    title: String(row.title),
    image: String(row.image || "/images/articles/dummyimg.jpg"),
    photoCount: Number(row.photo_count || 1),
    photographer: String(row.photographer || "Post Photo"),
    date: String(row.date),
    description: row.description ? String(row.description) : "",
    isPublished: Boolean(row.is_published),
  };
}

export interface AdItem {
  _id: string;
  id: number;
  title: string;
  placement:
    | "homepage_leaderboard"
    | "homepage_mid"
    | "epaper_banner"
    | "epaper_sidebar"
    | "article_inline"
    | "category_banner";
  imageUrl: string;
  headline: string;
  subtext: string;
  ctaText: string;
  targetUrl: string;
  bgColor: string;
  isActive: boolean;
  displayOrder: number;
}

export function mapAdRow(row: RowDataPacket): AdItem {
  return {
    _id: String(row.id),
    id: Number(row.id),
    title: String(row.title),
    placement: String(row.placement) as AdItem["placement"],
    imageUrl: row.image_url ? String(row.image_url) : "",
    headline: row.headline ? String(row.headline) : "",
    subtext: row.subtext ? String(row.subtext) : "",
    ctaText: row.cta_text ? String(row.cta_text) : "Learn More",
    targetUrl: row.target_url ? String(row.target_url) : "/about/advertise",
    bgColor: row.bg_color ? String(row.bg_color) : "#911118",
    isActive: Boolean(row.is_active),
    displayOrder: Number(row.display_order || 0),
  };
}
