import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import type { RowDataPacket, ResultSetHeader } from "mysql2/promise";

// Load .env.local or .env if present
for (const envFile of [".env.local", ".env"]) {
  const fullPath = path.join(process.cwd(), envFile);
  if (fs.existsSync(fullPath)) {
    const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx > 0) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
        if (!process.env[key]) process.env[key] = val;
      }
    }
  }
}

import { ensureSchema, getPool } from "../src/lib/mysql";
import {
  ALL_ARTICLES,
  PUBLIC_PULSE_POLL,
  VIDEOS_LIST,
  VISUAL_STORIES,
} from "../src/data/articles";
import { DRAWER_GROUPS } from "../src/data/navigation";
import { paragraphsToHtml } from "../src/lib/slugify";

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("ERROR: DATABASE_URL is not set in environment.");
    process.exit(1);
  }

  await ensureSchema();
  const pool = getPool();
  console.log("Connected to MySQL and ensured schema.");

  // 1. Seed Admin User
  const adminEmail = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;
  const adminName = process.env.ADMIN_SEED_NAME || "Chief Editor";

  if (!adminEmail || !adminPassword) {
    console.error(
      "ERROR: ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD must be set in environment."
    );
    process.exit(1);
  }

  const [existingUsers] = await pool.query<RowDataPacket[]>(
    "SELECT id FROM users WHERE email = ?",
    [adminEmail]
  );

  let adminId: number;
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  if (existingUsers.length === 0) {
    const [res] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (name, email, password_hash, role, bio, is_active) VALUES (?, ?, ?, 'admin', ?, 1)",
      [adminName, adminEmail, passwordHash, "Chief Editor & CMS Administrator"]
    );
    adminId = res.insertId;
    console.log(`Created admin user: ${adminEmail}`);
  } else {
    adminId = existingUsers[0].id;
    await pool.query("UPDATE users SET password_hash = ? WHERE id = ?", [
      passwordHash,
      adminId,
    ]);
    console.log(`Updated admin user password: ${adminEmail}`);
  }

  // 2. Seed Categories
  const categoryMap = new Map<
    string,
    { name: string; slug: string; subcategories: Set<string>; order: number }
  >();

  let order = 1;
  for (const group of DRAWER_GROUPS) {
    for (const item of group) {
      if (!item.href.startsWith("/") || item.href.startsWith("/about")) continue;
      const slug = item.href.replace(/^\//, "").split("?")[0];
      if (
        !slug ||
        [
          "videos",
          "visual-stories",
          "epaper",
          "crosswords",
          "horoscope",
          "weather",
          "forex",
          "airquality",
        ].includes(slug)
      ) {
        continue;
      }
      if (!categoryMap.has(slug)) {
        categoryMap.set(slug, {
          name: item.label,
          slug,
          subcategories: new Set((item.children || []).map((c) => c.label)),
          order: order++,
        });
      }
    }
  }

  for (const article of ALL_ARTICLES) {
    const existing = categoryMap.get(article.categorySlug);
    if (existing) {
      if (article.subcategory) existing.subcategories.add(article.subcategory);
    } else {
      categoryMap.set(article.categorySlug, {
        name: article.category,
        slug: article.categorySlug,
        subcategories: new Set(article.subcategory ? [article.subcategory] : []),
        order: order++,
      });
    }
  }

  for (const cat of categoryMap.values()) {
    await pool.query(
      "INSERT IGNORE INTO categories (name, slug, description, subcategories, display_order, is_active) VALUES (?, ?, '', ?, ?, 1)",
      [cat.name, cat.slug, JSON.stringify(Array.from(cat.subcategories)), cat.order]
    );
  }
  console.log(`Seeded ${categoryMap.size} categories.`);

  // 3. Seed Articles
  let seededArticles = 0;
  for (const art of ALL_ARTICLES) {
    const parsedDate = Date.parse(art.publishedAt);
    const publishedDate = Number.isNaN(parsedDate)
      ? new Date()
      : new Date(parsedDate);

    await pool.query(
      `INSERT IGNORE INTO articles (
        legacy_id, slug, category, category_slug, subcategory, title, excerpt,
        author, author_role, author_avatar, author_id, published_at, published_date,
        updated_at_display, location, image, image_caption, image_credit,
        body, content_html, tags, status, is_opinion, is_featured, views, seo,
        created_by, updated_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?, ?, ?, ?)`,
      [
        art.id,
        art.slug,
        art.category,
        art.categorySlug,
        art.subcategory || "",
        art.title,
        art.excerpt,
        art.author,
        art.authorRole || "Staff Correspondent",
        art.authorAvatar || "",
        adminId,
        art.publishedAt,
        publishedDate,
        art.updatedAt || art.publishedAt,
        art.location || "Kathmandu",
        art.image || "/images/articles/dummyimg.jpg",
        art.imageCaption || "",
        art.imageCredit || "",
        JSON.stringify(art.body),
        paragraphsToHtml(art.body),
        JSON.stringify([art.category, art.subcategory].filter(Boolean)),
        art.isOpinion ? 1 : 0,
        art.isFeatured ? 1 : 0,
        art.views || 0,
        JSON.stringify({
          metaTitle: art.title,
          metaDescription: art.excerpt,
          ogImage: art.image,
        }),
        adminId,
        adminId,
      ]
    );
    seededArticles++;
  }
  console.log(`Seeded ${seededArticles} articles.`);

  // 4. Seed Poll
  await pool.query(
    "INSERT IGNORE INTO polls (slug, image, question, options, is_active) VALUES (?, ?, ?, ?, 1)",
    [
      PUBLIC_PULSE_POLL.id,
      PUBLIC_PULSE_POLL.image,
      PUBLIC_PULSE_POLL.question,
      JSON.stringify(PUBLIC_PULSE_POLL.options),
    ]
  );
  console.log("Seeded public pulse poll.");

  // 5. Seed Videos
  for (const vid of VIDEOS_LIST) {
    await pool.query(
      "INSERT IGNORE INTO videos (slug, title, image, duration, published_at, description, is_published) VALUES (?, ?, ?, ?, ?, ?, 1)",
      [vid.slug, vid.title, vid.image, vid.duration, vid.publishedAt, vid.description]
    );
  }
  console.log(`Seeded ${VIDEOS_LIST.length} videos.`);

  // 6. Seed Visual Stories
  for (const story of VISUAL_STORIES) {
    await pool.query(
      "INSERT IGNORE INTO visual_stories (slug, title, image, photo_count, photographer, date, description, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, 1)",
      [
        story.slug,
        story.title,
        story.image,
        story.photoCount,
        story.photographer,
        story.date,
        story.description,
      ]
    );
  }
  console.log(`Seeded ${VISUAL_STORIES.length} visual stories.`);

  await pool.end();
  console.log("MySQL database seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
