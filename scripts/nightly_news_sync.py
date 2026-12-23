import hashlib
import json
import logging
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import unquote, urlparse

import feedparser
import pymysql
import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
LOG_DIR = BASE_DIR / "logs"
LOG_DIR.mkdir(exist_ok=True)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler(LOG_DIR / "nightly_sync.log", encoding="utf-8"),
        logging.StreamHandler(),
    ],
)
logger = logging.getLogger("nightly_news_sync")

# Load .env.local then .env
load_dotenv(BASE_DIR / ".env.local")
load_dotenv(BASE_DIR / ".env")

SITE_URL = os.getenv("NEXT_PUBLIC_SITE_URL", "").rstrip("/")
USER_AGENT = os.getenv(
    "SYNC_USER_AGENT",
    f"TheInternationalPostCMS/1.0 (+{SITE_URL})" if SITE_URL else "TheInternationalPostCMS/1.0",
)
DEFAULT_IMAGE = os.getenv("DEFAULT_ARTICLE_IMAGE", "/images/articles/dummyimg.jpg")
MIN_WORD_COUNT = int(os.getenv("MIN_ARTICLE_WORDS", "301"))

# Global RSS feeds mapped to CMS categories
CATEGORY_FEEDS = [
    {
        "category": "World",
        "category_slug": "world",
        "subcategory": "Global Affairs",
        "location": "International",
        "feeds": [
            "https://feeds.bbci.co.uk/news/world/rss.xml",
            "https://www.aljazeera.com/xml/rss/all.xml",
            "https://feeds.npr.org/1004/rss.xml",
        ],
    },
    {
        "category": "National",
        "category_slug": "national",
        "subcategory": "South Asia",
        "location": "Kathmandu",
        "feeds": [
            "https://feeds.bbci.co.uk/news/world/asia/rss.xml",
        ],
    },
    {
        "category": "Politics",
        "category_slug": "politics",
        "subcategory": "Diplomacy & Governance",
        "location": "Global",
        "feeds": [
            "https://feeds.bbci.co.uk/news/politics/rss.xml",
            "https://www.theguardian.com/politics/rss",
        ],
    },
    {
        "category": "Money",
        "category_slug": "money",
        "subcategory": "Markets & Economy",
        "location": "Global Markets",
        "feeds": [
            "https://feeds.bbci.co.uk/news/business/rss.xml",
            "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100003114",
        ],
    },
    {
        "category": "Science & Technology",
        "category_slug": "science-technology",
        "subcategory": "Innovation & AI",
        "location": "Global",
        "feeds": [
            "https://techcrunch.com/feed/",
            "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
        ],
    },
    {
        "category": "Sports",
        "category_slug": "sports",
        "subcategory": "International Sports",
        "location": "Global",
        "feeds": [
            "https://feeds.bbci.co.uk/sport/rss.xml",
            "https://www.espn.com/espn/rss/news",
        ],
    },
    {
        "category": "Health",
        "category_slug": "health",
        "subcategory": "Public Health",
        "location": "Global",
        "feeds": [
            "https://feeds.bbci.co.uk/news/health/rss.xml",
        ],
    },
    {
        "category": "Climate & Environment",
        "category_slug": "climate-environment",
        "subcategory": "Earth & Sustainability",
        "location": "Global",
        "feeds": [
            "https://www.theguardian.com/environment/climate-crisis/rss",
        ],
    },
    {
        "category": "Culture & Lifestyle",
        "category_slug": "art-culture",
        "subcategory": "Arts & Society",
        "location": "Global",
        "feeds": [
            "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml",
            "https://www.theguardian.com/culture/rss",
        ],
    },
    {
        "category": "Travel",
        "category_slug": "travel",
        "subcategory": "Destinations",
        "location": "Global",
        "feeds": [
            "https://www.theguardian.com/travel/rss",
        ],
    },
    {
        "category": "Opinion",
        "category_slug": "opinion",
        "subcategory": "Analysis",
        "location": "Editorial Desk",
        "is_opinion": True,
        "feeds": [
            "https://www.theguardian.com/commentisfree/rss",
        ],
    },
    {
        "category": "Investigations",
        "category_slug": "investigations",
        "subcategory": "Special Reports",
        "location": "Global",
        "feeds": [
            "https://www.icij.org/feed/",
        ],
    },
]


def slugify(text: str) -> str:
    s = text.lower().strip()
    s = re.sub(r"[\s_]+", "-", s)
    s = re.sub(r"[^\w-]+", "", s)
    s = re.sub(r"--+", "-", s).strip("-")
    return s[:180] or "news-story"


def strip_html_to_paragraphs(raw_html: str) -> list[str]:
    if not raw_html:
        return []
    soup = BeautifulSoup(raw_html, "html.parser")
    for tag in soup(["script", "style", "iframe"]):
        tag.decompose()
    paragraphs = [
        p.get_text(" ", strip=True)
        for p in soup.find_all(["p", "li", "blockquote"])
        if len(p.get_text(strip=True)) > 25
    ]
    if not paragraphs:
        text = soup.get_text(" ", strip=True)
        if text:
            paragraphs = [text]
    return paragraphs[:12]


def count_words(paragraphs: list[str]) -> int:
    return sum(len(p.split()) for p in paragraphs)


def extract_og_image(soup: BeautifulSoup) -> str | None:
    for attrs in (
        {"property": "og:image"},
        {"name": "twitter:image"},
        {"property": "twitter:image"},
    ):
        tag = soup.find("meta", attrs=attrs)
        if tag and tag.get("content"):
            url = tag["content"].strip()
            if url.startswith("http"):
                return upgrade_image_url(url)
    return None


def fetch_full_article(url: str) -> tuple[list[str], str | None]:
    try:
        resp = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=15)
        resp.raise_for_status()
    except Exception:
        return [], None

    soup = BeautifulSoup(resp.content, "html.parser")
    og_image = extract_og_image(soup)

    for tag in soup(["script", "style", "iframe", "nav", "footer", "header", "aside", "form", "noscript"]):
        tag.decompose()

    skip_phrases = (
        "cookie",
        "subscribe",
        "sign up",
        "all rights reserved",
        "javascript",
        "privacy policy",
        "terms of use",
        "skip to content",
    )

    def extract_from(root) -> list[str]:
        if root is None:
            return []
        seen: set[str] = set()
        result: list[str] = []
        for p in root.find_all("p"):
            text = p.get_text(" ", strip=True)
            if len(text) < 35:
                continue
            low = text.lower()
            if any(phrase in low for phrase in skip_phrases):
                continue
            if text in seen:
                continue
            seen.add(text)
            result.append(text)
        return result

    main_root = soup.find("article") or soup.find("main") or soup.find(attrs={"role": "main"})
    paragraphs = extract_from(main_root)
    if count_words(paragraphs) < MIN_WORD_COUNT:
        all_p = extract_from(soup.body or soup)
        if count_words(all_p) > count_words(paragraphs):
            paragraphs = all_p

    return paragraphs[:30], og_image


def upgrade_image_url(url: str) -> str:
    if not url:
        return url
    # BBC iChef URLs support higher resolution paths (e.g. /240/ -> /1024/)
    if "ichef.bbci.co.uk/" in url:
        url = re.sub(
            r"(ichef\.bbci\.co\.uk/(?:ace/standard|news))/\d+/",
            r"\1/1024/",
            url,
        )
    return url


def extract_image(entry) -> str:
    candidates: list[tuple[int, str]] = []
    for key in ("media_content", "media_thumbnail"):
        items = entry.get(key)
        if isinstance(items, list):
            for item in items:
                url = item.get("url")
                if not url:
                    continue
                try:
                    width = int(item.get("width") or 0)
                except (TypeError, ValueError):
                    width = 0
                candidates.append((width, url))

    if candidates:
        candidates.sort(key=lambda pair: pair[0], reverse=True)
        return upgrade_image_url(candidates[0][1])

    for enc in entry.get("enclosures", []):
        if enc.get("href") and "image" in enc.get("type", "image"):
            return upgrade_image_url(enc["href"])

    summary_html = entry.get("summary", "") or entry.get("description", "")
    if summary_html:
        soup = BeautifulSoup(summary_html, "html.parser")
        img = soup.find("img")
        if img and img.get("src"):
            return upgrade_image_url(img["src"])

    return DEFAULT_IMAGE


def get_mysql_connection():
    db_url = os.getenv("DATABASE_URL")
    if not db_url:
        raise RuntimeError("DATABASE_URL is not set in .env.local")
    parsed = urlparse(db_url)
    return pymysql.connect(
        host=parsed.hostname or "127.0.0.1",
        port=parsed.port or 3306,
        user=unquote(parsed.username or "root"),
        password=unquote(parsed.password or ""),
        database=(parsed.path or "/kathmandu_post_cms").lstrip("/"),
        charset="utf8mb4",
        autocommit=False,
    )


def sync_news():
    auto_publish = os.getenv("AUTO_PUBLISH", "true").lower() == "true"
    target_status = "published" if auto_publish else "pending_review"
    now = datetime.now(timezone.utc)
    published_at_str = now.strftime("%B %d, %Y").replace(" 0", " ")
    updated_at_str = now.strftime("%B %d, %Y %H:%M")

    conn = get_mysql_connection()
    inserted = 0
    skipped = 0
    errors = 0

    try:
        with conn.cursor() as cur:
            # Ensure category rows exist
            for idx, group in enumerate(CATEGORY_FEEDS, start=1):
                cur.execute(
                    "INSERT IGNORE INTO categories (name, slug, description, subcategories, display_order, is_active) VALUES (%s, %s, '', %s, %s, 1)",
                    (
                        group["category"],
                        group["category_slug"],
                        json.dumps([group["subcategory"]]),
                        idx,
                    ),
                )

            for group in CATEGORY_FEEDS:
                for feed_url in group["feeds"]:
                    try:
                        resp = requests.get(
                            feed_url,
                            headers={"User-Agent": USER_AGENT},
                            timeout=15,
                        )
                        resp.raise_for_status()
                        parsed = feedparser.parse(resp.content)
                        source_name = parsed.feed.get("title", "International Wire")[:120]

                        for entry in parsed.entries[:MAX_PER_FEED]:
                            title = (entry.get("title") or "").strip()
                            link = (entry.get("link") or "").strip()
                            if not title or not link:
                                continue

                            legacy_id = hashlib.sha256(link.encode("utf-8")).hexdigest()[:40]
                            slug = slugify(title)

                            cur.execute(
                                "SELECT id FROM articles WHERE legacy_id = %s OR slug = %s LIMIT 1",
                                (legacy_id, slug),
                            )
                            if cur.fetchone():
                                skipped += 1
                                continue

                            raw_content = ""
                            if entry.get("content"):
                                raw_content = entry["content"][0].get("value", "")
                            if not raw_content:
                                raw_content = entry.get("summary") or entry.get("description") or ""

                            paragraphs = strip_html_to_paragraphs(raw_content)
                            image_url = extract_image(entry)

                            if count_words(paragraphs) < MIN_WORD_COUNT or image_url == DEFAULT_IMAGE:
                                full_paragraphs, og_image = fetch_full_article(link)
                                if count_words(full_paragraphs) > count_words(paragraphs):
                                    paragraphs = full_paragraphs
                                if image_url == DEFAULT_IMAGE and og_image:
                                    image_url = og_image

                            if count_words(paragraphs) < MIN_WORD_COUNT or image_url == DEFAULT_IMAGE:
                                skipped += 1
                                continue

                            excerpt = paragraphs[0][:280]
                            paragraphs.append(f"Source: {source_name} ({link})")
                            content_html = "\n".join(
                                f"<p>{p}</p>" for p in paragraphs
                            )
                            author = (entry.get("author") or source_name)[:140]
                            tags = [group["category"], group["subcategory"], "World News"]

                            cur.execute(
                                """
                                INSERT INTO articles (
                                    legacy_id, slug, category, category_slug, subcategory,
                                    title, excerpt, author, author_role, published_at,
                                    published_date, updated_at_display, location, image,
                                    image_caption, image_credit, body, content_html,
                                    tags, status, is_opinion, is_featured, views, seo
                                ) VALUES (
                                    %s, %s, %s, %s, %s,
                                    %s, %s, %s, %s, %s,
                                    %s, %s, %s, %s,
                                    %s, %s, %s, %s,
                                    %s, %s, %s, %s, 0, %s
                                )
                                """,
                                (
                                    legacy_id,
                                    slug,
                                    group["category"],
                                    group["category_slug"],
                                    group["subcategory"],
                                    title[:490],
                                    excerpt,
                                    author,
                                    f"Wire Desk • {source_name}"[:140],
                                    published_at_str,
                                    now.strftime("%Y-%m-%d %H:%M:%S"),
                                    updated_at_str,
                                    group["location"],
                                    image_url[:490],
                                    title[:250],
                                    source_name,
                                    json.dumps(paragraphs),
                                    content_html,
                                    json.dumps(tags),
                                    target_status,
                                    1 if group.get("is_opinion") else 0,
                                    0,
                                    json.dumps(
                                        {
                                            "metaTitle": title[:160],
                                            "metaDescription": excerpt[:160],
                                            "ogImage": image_url[:490],
                                        }
                                    ),
                                ),
                            )
                            inserted += 1
                    except Exception as feed_err:
                        errors += 1
                        logger.warning(f"Feed failed ({feed_url}): {feed_err}")

        conn.commit()
    finally:
        conn.close()

    logger.info(
        f"Sync complete — inserted={inserted}, skipped_duplicates={skipped}, feed_errors={errors}"
    )

    # Trigger Next.js cache revalidation if site URL and secret are configured
    cron_secret = os.getenv("CRON_SECRET", "")
    if inserted > 0 and SITE_URL and cron_secret:
        try:
            r = requests.post(
                f"{SITE_URL}/api/admin/revalidate",
                headers={"x-cron-secret": cron_secret},
                timeout=10,
            )
            logger.info(f"Revalidation webhook status: {r.status_code}")
        except Exception as rev_err:
            logger.warning(f"Revalidation skipped (server offline?): {rev_err}")


if __name__ == "__main__":
    sync_news()
