import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureSchema, getPool, RowDataPacket } from "@/lib/mysql";
import { mapArticleRow } from "@/lib/mysql-mappers";
import { getServerSession, hasRole } from "@/lib/auth";
import {
  countWordsFromHtml,
  formatDisplayDate,
  formatDisplayDateTime,
  htmlToParagraphs,
  paragraphsToHtml,
  slugify,
} from "@/lib/slugify";

async function findArticleRow(idOrSlug: string): Promise<RowDataPacket | null> {
  const pool = getPool();
  const isNumeric = /^\d+$/.test(idOrSlug);
  const [rows] = await pool.query<RowDataPacket[]>(
    isNumeric
      ? "SELECT * FROM articles WHERE id = ? LIMIT 1"
      : "SELECT * FROM articles WHERE slug = ? LIMIT 1",
    [isNumeric ? Number(idOrSlug) : idOrSlug]
  );
  return rows[0] || null;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureSchema();
    const { id } = await context.params;
    const row = await findArticleRow(id);
    if (!row) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    return NextResponse.json({ article: mapArticleRow(row) });
  } catch (err) {
    console.error("GET article error:", err);
    return NextResponse.json(
      { error: "Failed to load article" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const existingRow = await findArticleRow(id);
    if (!existingRow) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    const existing = mapArticleRow(existingRow);
    const body = await req.json();

    const title = body.title !== undefined ? String(body.title) : existing.title;
    const excerpt = body.excerpt !== undefined ? String(body.excerpt) : existing.excerpt;
    let nextSlug = existing.slug;
    if (body.slug !== undefined && body.slug !== existing.slug) {
      const candidate = slugify(body.slug);
      const [conflicts] = await pool.query<RowDataPacket[]>(
        "SELECT id FROM articles WHERE slug = ? AND id != ? LIMIT 1",
        [candidate, existing.id]
      );
      nextSlug =
        conflicts.length > 0
          ? `${candidate}-${Date.now().toString().slice(-4)}`
          : candidate;
    }

    let categorySlug = existing.categorySlug;
    let category = existing.category;
    if (body.categorySlug !== undefined) {
      categorySlug = String(body.categorySlug);
      const [catRows] = await pool.query<RowDataPacket[]>(
        "SELECT name FROM categories WHERE slug = ? LIMIT 1",
        [categorySlug]
      );
      category = catRows[0]?.name ? String(catRows[0].name) : categorySlug;
    }

    let contentHtml = existing.contentHtml;
    let bodyArr = existing.body;
    if (body.contentHtml !== undefined) {
      contentHtml = String(body.contentHtml);
      bodyArr = htmlToParagraphs(contentHtml);
    } else if (Array.isArray(body.body)) {
      bodyArr = body.body.map(String);
      contentHtml = paragraphsToHtml(bodyArr);
    }

    let status = existing.status;
    let publishedAt = existing.publishedAt;
    let publishedDate = existing.publishedDate;

    if (body.status !== undefined) {
      let nextStatus = String(body.status);
      if (nextStatus === "published" && !hasRole(session, ["admin", "editor"])) {
        nextStatus = "pending_review";
      }
      if (nextStatus === "published") {
        const wordCount = countWordsFromHtml(contentHtml);
        if (wordCount <= 300) {
          return NextResponse.json(
            {
              error: `Published article content must be more than 300 words (currently ${wordCount} words).`,
            },
            { status: 400 }
          );
        }
      }
      if (nextStatus === "published" && existing.status !== "published") {
        const now = new Date();
        publishedAt = formatDisplayDate(now);
        publishedDate = now;
      }
      status = nextStatus;
    }

    const updatedAtDisplay = formatDisplayDateTime(new Date());

    await pool.query(
      `UPDATE articles SET
        slug = ?, title = ?, excerpt = ?, category = ?, category_slug = ?,
        subcategory = ?, author = ?, author_role = ?, location = ?,
        image = ?, image_caption = ?, image_credit = ?,
        body = ?, content_html = ?, tags = ?, status = ?,
        is_opinion = ?, is_featured = ?, published_at = ?, published_date = ?,
        updated_at_display = ?, seo = ?, updated_by = ?
      WHERE id = ?`,
      [
        nextSlug,
        title,
        excerpt,
        category,
        categorySlug,
        body.subcategory !== undefined ? body.subcategory : existing.subcategory,
        body.author !== undefined ? body.author : existing.author,
        body.authorRole !== undefined ? body.authorRole : existing.authorRole,
        body.location !== undefined ? body.location : existing.location,
        body.image !== undefined ? body.image : existing.image,
        body.imageCaption !== undefined ? body.imageCaption : existing.imageCaption,
        body.imageCredit !== undefined ? body.imageCredit : existing.imageCredit,
        JSON.stringify(bodyArr),
        contentHtml,
        JSON.stringify(body.tags !== undefined ? body.tags : existing.tags),
        status,
        body.isOpinion !== undefined ? (body.isOpinion ? 1 : 0) : existing.isOpinion ? 1 : 0,
        body.isFeatured !== undefined ? (body.isFeatured ? 1 : 0) : existing.isFeatured ? 1 : 0,
        publishedAt,
        publishedDate,
        updatedAtDisplay,
        JSON.stringify(body.seo !== undefined ? { ...existing.seo, ...body.seo } : existing.seo),
        Number(session.userId) || null,
        existing.id,
      ]
    );

    const updatedRow = await findArticleRow(String(existing.id));
    const article = updatedRow ? mapArticleRow(updatedRow) : existing;

    revalidatePath("/");
    revalidatePath(`/${article.categorySlug}`);
    revalidatePath(`/${article.categorySlug}/${article.slug}`);

    return NextResponse.json({ article });
  } catch (err) {
    console.error("PATCH article error:", err);
    return NextResponse.json(
      { error: "Failed to update article" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await ensureSchema();
    const pool = getPool();
    const { id } = await context.params;
    const row = await findArticleRow(id);
    if (!row) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    await pool.query("DELETE FROM articles WHERE id = ?", [row.id]);
    revalidatePath("/");
    revalidatePath(`/${row.category_slug}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE article error:", err);
    return NextResponse.json(
      { error: "Failed to delete article" },
      { status: 500 }
    );
  }
}
