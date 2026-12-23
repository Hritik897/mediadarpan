import mysql, { Pool, RowDataPacket, ResultSetHeader } from "mysql2/promise";

declare global {
  // eslint-disable-next-line no-var
  var mysqlPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var mysqlSchemaReady: boolean | undefined;
}

export function isMySqlConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getPool(): Pool {
  const uri = process.env.DATABASE_URL;
  if (!uri) {
    throw new Error(
      "DATABASE_URL is not defined. Please add your MySQL connection string to .env.local (see .env.example)."
    );
  }

  if (!global.mysqlPool) {
    global.mysqlPool = mysql.createPool({
      uri,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }

  return global.mysqlPool;
}

export async function ensureSchema(): Promise<void> {
  if (global.mysqlSchemaReady) return;
  const pool = getPool();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin', 'editor', 'author', 'reader') NOT NULL DEFAULT 'author',
      avatar VARCHAR(500) DEFAULT '',
      bio TEXT,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      last_login_at DATETIME NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      slug VARCHAR(150) NOT NULL UNIQUE,
      description TEXT,
      subcategories JSON NOT NULL,
      display_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS articles (
      id INT AUTO_INCREMENT PRIMARY KEY,
      legacy_id VARCHAR(120) NULL,
      slug VARCHAR(220) NOT NULL UNIQUE,
      category VARCHAR(150) NOT NULL,
      category_slug VARCHAR(150) NOT NULL,
      subcategory VARCHAR(150) DEFAULT '',
      title VARCHAR(500) NOT NULL,
      excerpt TEXT NOT NULL,
      author VARCHAR(150) NOT NULL,
      author_role VARCHAR(150) DEFAULT '',
      author_avatar VARCHAR(500) DEFAULT '',
      author_id INT NULL,
      published_at VARCHAR(100) NOT NULL,
      published_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at_display VARCHAR(100) NOT NULL,
      scheduled_at DATETIME NULL,
      location VARCHAR(150) DEFAULT 'Kathmandu',
      image VARCHAR(500) DEFAULT '/images/articles/dummyimg.jpg',
      image_caption TEXT,
      image_credit VARCHAR(255) DEFAULT '',
      body JSON NOT NULL,
      content_html LONGTEXT,
      tags JSON NOT NULL,
      status ENUM('draft', 'pending_review', 'published', 'archived') NOT NULL DEFAULT 'draft',
      is_opinion TINYINT(1) NOT NULL DEFAULT 0,
      is_featured TINYINT(1) NOT NULL DEFAULT 0,
      views INT NOT NULL DEFAULT 0,
      seo JSON NOT NULL,
      created_by INT NULL,
      updated_by INT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_articles_status_date (status, published_date),
      INDEX idx_articles_category (category_slug)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS media (
      id INT AUTO_INCREMENT PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      url VARCHAR(500) NOT NULL,
      mime_type VARCHAR(120) NOT NULL,
      size INT NOT NULL,
      alt VARCHAR(255) DEFAULT '',
      caption TEXT,
      credit VARCHAR(255) DEFAULT '',
      uploaded_by INT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS polls (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(180) NOT NULL UNIQUE,
      image VARCHAR(500) DEFAULT '/images/articles/dummyimg.jpg',
      question VARCHAR(500) NOT NULL,
      options JSON NOT NULL,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS videos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(200) NOT NULL UNIQUE,
      title VARCHAR(400) NOT NULL,
      image VARCHAR(500) DEFAULT '/images/articles/dummyimg.jpg',
      video_url VARCHAR(500) DEFAULT '',
      duration VARCHAR(40) DEFAULT '03:00',
      published_at VARCHAR(100) NOT NULL,
      description TEXT,
      is_published TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS visual_stories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(200) NOT NULL UNIQUE,
      title VARCHAR(400) NOT NULL,
      image VARCHAR(500) DEFAULT '/images/articles/dummyimg.jpg',
      photo_count INT NOT NULL DEFAULT 1,
      photographer VARCHAR(150) DEFAULT 'Post Photo',
      date VARCHAR(100) NOT NULL,
      description TEXT,
      is_published TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS analytics_events (
      id BIGINT AUTO_INCREMENT PRIMARY KEY,
      visitor_id VARCHAR(120) NOT NULL,
      path VARCHAR(500) NOT NULL,
      article_slug VARCHAR(220) DEFAULT '',
      category_slug VARCHAR(150) DEFAULT '',
      event_type ENUM('page_view', 'engagement') NOT NULL DEFAULT 'page_view',
      duration_seconds INT NOT NULL DEFAULT 0,
      referrer VARCHAR(500) DEFAULT '',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_analytics_created (created_at),
      INDEX idx_analytics_visitor (visitor_id),
      INDEX idx_analytics_article (article_slug)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS advertisements (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      placement ENUM('homepage_leaderboard', 'homepage_mid', 'epaper_banner', 'epaper_sidebar', 'article_inline', 'category_banner') NOT NULL DEFAULT 'homepage_leaderboard',
      image_url VARCHAR(500) DEFAULT '',
      headline VARCHAR(255) DEFAULT '',
      subtext VARCHAR(300) DEFAULT '',
      cta_text VARCHAR(80) DEFAULT 'Learn More',
      target_url VARCHAR(500) DEFAULT '/about/advertise',
      bg_color VARCHAR(40) DEFAULT '#911118',
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      display_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_ads_placement_active (placement, is_active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // Ensure existing MySQL databases include 'reader' in users.role ENUM
  try {
    await pool.query(
      "ALTER TABLE users MODIFY COLUMN role ENUM('admin', 'editor', 'author', 'reader') NOT NULL DEFAULT 'author'"
    );
  } catch {
    // ignore if already updated or insufficient privileges
  }

  global.mysqlSchemaReady = true;
}

export function parseJsonCol<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

export type { RowDataPacket, ResultSetHeader };
