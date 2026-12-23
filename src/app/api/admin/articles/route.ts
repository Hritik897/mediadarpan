import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ensureSchema, getPool, ResultSetHeader, RowDataPacket } from "@/lib/mysql";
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

const createArticleSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().optional(),
  categorySlug: z.string().min(1, "Category is required"),
  subcategory: z.string().optional(),
  excerpt: z.string().min(5, "Excerpt is required"),
  author: z.string().min(1, "Author name is required"),
  authorRole: z.string().optional(),
  location: z.string().optional(),
  image: z.string().optional(),
  imageCaption: z.string().optional(),
  imageCredit: z.string().optional(),
  contentHtml: z.string().optional(),
  body: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  status: z
    .enum(["draft", "pending_review", "published", "archived"])
    .optional(),
  isOpinion: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  scheduledAt: z.string().optional().nullable(),
  seo: z
    .object({
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
      keywords: z.string().optional(),
      ogImage: z.string().optional(),
    })
    .optional(),
});

export async function GET(req: NextRequest) {
  try {
    await ensureSchema();
    const pool = getPool();

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status") || "";
    const category = searchParams.get("category") || "";
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 15)));
    const offset = (page - 1) * limit;

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (status && status !== "all") {
      conditions.push("status = ?");
      params.push(status);
    }
    if (category && category !== "all") {
      conditions.push("category_slug = ?");
      params.push(category);
    }
    if (search) {
      conditions.push("(title LIKE ? OR author LIKE ? OR slug LIKE ?)");
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM articles ${where} ORDER BY updated_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );
    const [countRows] = await pool.query<RowDataPacket[]>(
      `SELECT COUNT(*) AS total FROM articles ${where}`,
      params
    );

    const total = Number(countRows[0]?.total || 0);
    return NextResponse.json({
      articles: rows.map(mapArticleRow),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("GET articles error:", err);
    return NextResponse.json(
      { error: "Failed to load articles" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const raw = await req.json();
    const parsed = createArticleSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const data = parsed.data;

    let status = data.status || "draft";
    if (status === "published" && !hasRole(session, ["admin", "editor"])) {
      status = "pending_review";
    }

    const [catRows] = await pool.query<RowDataPacket[]>(
      "SELECT name FROM categories WHERE slug = ? LIMIT 1",
      [data.categorySlug]
    );
    const categoryName = catRows[0]?.name ? String(catRows[0].name) : data.categorySlug;

    let finalSlug = slugify(data.slug || data.title);
    const [existingSlug] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM articles WHERE slug = ? LIMIT 1",
      [finalSlug]
    );
    if (existingSlug.length > 0) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-5)}`;
    }

    const now = new Date();
    const contentHtml =
      data.contentHtml ||
      (data.body?.length ? paragraphsToHtml(data.body) : "<p></p>");
    const bodyParagraphs =
      data.body?.length ? data.body : htmlToParagraphs(contentHtml);

    const wordCount = countWordsFromHtml(contentHtml);
    if (status === "published" && wordCount <= 300) {
      return NextResponse.json(
        {
          error: `Published article content must be more than 300 words (currently ${wordCount} words).`,
        },
        { status: 400 }
      );
    }

    const seoObj = {
      metaTitle: data.seo?.metaTitle || data.title,
      metaDescription: data.seo?.metaDescription || data.excerpt,
      keywords: data.seo?.keywords || (data.tags || []).join(", "),
      ogImage: data.seo?.ogImage || data.image || "",
    };

    const userId = Number(session.userId) || null;

    const [res] = await pool.query<ResultSetHeader>(
      `INSERT INTO articles (
        slug, category, category_slug, subcategory, title, excerpt,
        author, author_role, author_id, published_at, published_date,
        updated_at_display, scheduled_at, location, image, image_caption,
        image_credit, body, content_html, tags, status, is_opinion,
        is_featured, views, seo, created_by, updated_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`,
      [
        finalSlug,
        categoryName,
        data.categorySlug,
        data.subcategory || "",
        data.title,
        data.excerpt,
        data.author,
        data.authorRole || "Staff Correspondent",
        userId,
        formatDisplayDate(now),
        now,
        formatDisplayDateTime(now),
        data.scheduledAt ? new Date(data.scheduledAt) : null,
        data.location || "Kathmandu",
        data.image || "/images/articles/dummyimg.jpg",
        data.imageCaption || "",
        data.imageCredit || "",
        JSON.stringify(bodyParagraphs),
        contentHtml,
        JSON.stringify(data.tags || []),
        status,
        data.isOpinion ? 1 : 0,
        data.isFeatured ? 1 : 0,
        JSON.stringify(seoObj),
        userId,
        userId,
      ]
    );

    const [inserted] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM articles WHERE id = ?",
      [res.insertId]
    );
    const article = mapArticleRow(inserted[0]);

    revalidatePath("/");
    revalidatePath(`/${article.categorySlug}`);
    revalidatePath(`/${article.categorySlug}/${article.slug}`);

    return NextResponse.json({ article }, { status: 201 });
  } catch (err) {
    console.error("POST article error:", err);
    return NextResponse.json(
      { error: "Failed to create article" },
      { status: 500 }
    );
  }
}

const bulkSchema = z.object({
  ids: z.array(z.union([z.string(), z.number()])).min(1),
  action: z.enum(["publish", "draft", "archive", "delete"]),
});

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession();
    if (!hasRole(session, ["admin", "editor"])) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = bulkSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid bulk request" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    const numericIds = parsed.data.ids.map(Number).filter((n) => !Number.isNaN(n));
    if (numericIds.length === 0) {
      return NextResponse.json({ error: "No valid IDs" }, { status: 400 });
    }

    const placeholders = numericIds.map(() => "?").join(",");

    if (parsed.data.action === "delete") {
      await pool.query(
        `DELETE FROM articles WHERE id IN (${placeholders})`,
        numericIds
      );
    } else {
      const statusMap = {
        publish: "published",
        draft: "draft",
        archive: "archived",
      } as const;
      await pool.query(
        `UPDATE articles SET status = ?, updated_by = ? WHERE id IN (${placeholders})`,
        [statusMap[parsed.data.action], Number(session?.userId) || null, ...numericIds]
      );
    }

    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Bulk article update error:", err);
    return NextResponse.json(
      { error: "Bulk action failed" },
      { status: 500 }
    );
  }
}
