import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapArticleRow } from "@/lib/mysql-mappers";
import { escapeHtml, paragraphsToHtml } from "@/lib/slugify";

export const runtime = "nodejs";

function resolveImageToDataUri(imagePath?: string): string {
  if (!imagePath) return "";
  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:")
  ) {
    return imagePath;
  }

  const normalized = imagePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", normalized);
  if (!fs.existsSync(fullPath)) {
    return "";
  }

  const ext = path.extname(fullPath).toLowerCase();
  const mimeMap: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
  };
  const mime = mimeMap[ext] || "image/jpeg";
  const base64 = fs.readFileSync(fullPath).toString("base64");
  return `data:${mime};base64,${base64}`;
}

function findBrowserExecutable(): string | undefined {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter(Boolean) as string[];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  let browser: Awaited<ReturnType<typeof puppeteer.launch>> | null = null;

  try {
    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const isNumeric = /^\d+$/.test(id);

    const [rows] = await pool.query<RowDataPacket[]>(
      isNumeric
        ? "SELECT * FROM articles WHERE id = ? LIMIT 1"
        : "SELECT * FROM articles WHERE slug = ? LIMIT 1",
      [isNumeric ? Number(id) : id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    const article = mapArticleRow(rows[0]);
    const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "THE INTERNATIONAL POST";
    const imageSrc = resolveImageToDataUri(article.image);
    const bodyHtml =
      article.contentHtml && article.contentHtml.trim().length > 0
        ? article.contentHtml
        : paragraphsToHtml(article.body || []);

    const tagsHtml =
      article.tags && article.tags.length > 0
        ? `<div class="tags">${article.tags
            .map((t) => `<span class="tag">#${escapeHtml(t)}</span>`)
            .join("")}</div>`
        : "";

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(article.title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      color: #1a1a1a;
      font-family: Georgia, "Times New Roman", Times, serif;
      font-size: 11.5pt;
      line-height: 1.65;
      background: #ffffff;
    }
    .masthead {
      border-bottom: 3px double #111111;
      padding-bottom: 10px;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .masthead-title {
      font-size: 20pt;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #111111;
      margin: 0;
    }
    .masthead-meta {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 8.5pt;
      color: #555555;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .category-bar {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #b91c1c;
      margin-bottom: 8px;
    }
    .category-bar span.sub {
      color: #555555;
      font-weight: 500;
    }
    h1.headline {
      font-size: 23pt;
      line-height: 1.2;
      font-weight: 700;
      color: #111111;
      margin: 0 0 10px 0;
    }
    p.excerpt {
      font-size: 12.5pt;
      line-height: 1.5;
      color: #374151;
      margin: 0 0 14px 0;
      font-style: italic;
    }
    .byline-box {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 9pt;
      color: #4b5563;
      border-top: 1px solid #e5e7eb;
      border-bottom: 1px solid #e5e7eb;
      padding: 8px 0;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    .byline-author strong { color: #111111; }
    .hero-figure { margin: 0 0 18px 0; page-break-inside: avoid; }
    .hero-figure img {
      width: 100%;
      max-height: 320px;
      object-fit: cover;
      border-radius: 2px;
      display: block;
    }
    .hero-caption {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 8.5pt;
      color: #555555;
      margin-top: 6px;
      line-height: 1.4;
    }
    .article-body { text-align: justify; }
    .article-body p { margin: 0 0 12px 0; }
    .article-body h2, .article-body h3 {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #111111;
      margin: 18px 0 8px 0;
      page-break-after: avoid;
    }
    .article-body blockquote {
      border-left: 3px solid #b91c1c;
      margin: 14px 0;
      padding: 6px 14px;
      color: #374151;
      font-style: italic;
      background: #f9fafb;
    }
    .article-body img { max-width: 100%; height: auto; margin: 12px 0; }
    .tags {
      margin-top: 20px;
      padding-top: 12px;
      border-top: 1px solid #e5e7eb;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .tag {
      font-size: 8pt;
      background: #f3f4f6;
      color: #374151;
      padding: 3px 8px;
      border-radius: 3px;
    }
  </style>
</head>
<body>
  <div class="masthead">
    <div class="masthead-title">${escapeHtml(siteName)}</div>
    <div class="masthead-meta">Editorial Print Edition • ${escapeHtml(article.status.toUpperCase())}</div>
  </div>

  <div class="category-bar">
    ${escapeHtml(article.category)}
    ${article.subcategory ? `<span class="sub"> / ${escapeHtml(article.subcategory)}</span>` : ""}
  </div>

  <h1 class="headline">${escapeHtml(article.title)}</h1>
  <p class="excerpt">${escapeHtml(article.excerpt)}</p>

  <div class="byline-box">
    <div class="byline-author">
      By <strong>${escapeHtml(article.author)}</strong>
      ${article.authorRole ? ` (${escapeHtml(article.authorRole)})` : ""}
      ${article.location ? ` • ${escapeHtml(article.location)}` : ""}
    </div>
    <div>Published: ${escapeHtml(article.publishedAt)}</div>
  </div>

  ${
    imageSrc
      ? `<figure class="hero-figure">
          <img src="${imageSrc}" alt="${escapeHtml(article.title)}" />
          ${
            article.imageCaption || article.imageCredit
              ? `<figcaption class="hero-caption">
                  ${escapeHtml(article.imageCaption || "")}
                  ${article.imageCredit ? ` <em>(${escapeHtml(article.imageCredit)})</em>` : ""}
                </figcaption>`
              : ""
          }
        </figure>`
      : ""
  }

  <div class="article-body">
    ${bodyHtml}
  </div>

  ${tagsHtml}
</body>
</html>`;

    try {
      browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });
    } catch {
      const execPath = findBrowserExecutable();
      if (!execPath) {
        throw new Error(
          "No Chromium/Chrome/Edge executable found for PDF rendering."
        );
      }
      browser = await puppeteer.launch({
        headless: true,
        executablePath: execPath,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });
    }

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "load" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      margin: {
        top: "18mm",
        bottom: "18mm",
        left: "16mm",
        right: "16mm",
      },
      headerTemplate: `<div style="font-size:8px;color:#888;width:100%;padding:0 16mm;display:flex;justify-content:space-between;font-family:sans-serif;">
        <span>${escapeHtml(siteName)}</span>
        <span>${escapeHtml(article.category)}</span>
      </div>`,
      footerTemplate: `<div style="font-size:8px;color:#888;width:100%;padding:0 16mm;display:flex;justify-content:space-between;font-family:sans-serif;">
        <span>Generated ${new Date().toISOString().slice(0, 10)}</span>
        <span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
      </div>`,
    });

    const filename = `${article.slug || "article"}.pdf`;
    return new NextResponse(Buffer.from(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("PDF generation error:", err);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
