-- MySQL Schema for Kathmandu Post CMS
CREATE DATABASE IF NOT EXISTS kathmandu_post_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kathmandu_post_cms;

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
