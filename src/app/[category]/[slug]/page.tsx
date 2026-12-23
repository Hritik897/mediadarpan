import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import {
  ArticleShareRail,
  BookmarkButton,
} from "@/components/ArticleActionsClient";
import {
  EPaperWidget,
  SidebarArticleList,
} from "@/components/widgets/SidebarWidgets";
import {
  ALL_ARTICLES,
  getArticleUrl,
} from "@/data/articles";
import { AdSlot } from "@/components/AdSlot";
import {
  getActiveAdsByPlacement,
  getEditorsPicks,
  getMostReadArticles,
  getPublishedArticleBySlug,
  getPublishedArticlesByCategory,
} from "@/lib/queries/cms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found | THE INTERNATIONAL POST" };
  }

  const title = article.seo?.metaTitle || article.title;
  const description = article.seo?.metaDescription || article.excerpt;
  const keywords = article.seo?.keywords
    ? article.seo.keywords.split(",").map((k) => k.trim()).filter(Boolean)
    : article.tags?.length
    ? article.tags
    : [article.category, article.author, "THE INTERNATIONAL POST"];
  const ogImage = article.seo?.ogImage || article.image;

  return {
    title: `${title} | THE INTERNATIONAL POST`,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: "article",
      images: ogImage ? [{ url: ogImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const article = (await getPublishedArticleBySlug(slug)) || ALL_ARTICLES[0];

  if (!article) {
    notFound();
  }

  const [rawCategoryPool, mostReadFallback, editorsPicks, inlineAds] = await Promise.all([
    getPublishedArticlesByCategory(category),
    getMostReadArticles(5),
    getEditorsPicks(5),
    getActiveAdsByPlacement("article_inline"),
  ]);
  const categoryPool = rawCategoryPool.filter((a) => a.slug !== article.slug);
  const related =
    categoryPool.length >= 2
      ? categoryPool.slice(0, 4)
      : ALL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 4);

  const sidebarMostRead = (
    categoryPool.length >= 5 ? categoryPool : mostReadFallback
  ).slice(0, 5);

  return (
    <PageShell>
      <ArticleShareRail title={article.title} />

      <article className="kp-container pt-[22px] pb-[20px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[32px] items-start">
          {/* MAIN ARTICLE COLUMN (8 cols) */}
          <div className="lg:col-span-8">
            <Link href={`/${article.categorySlug}`}>
              <span className="title--line__red">{article.category}</span>
            </Link>

            <h1 className="font-serif font-bold text-[28px] sm:text-[34px] md:text-[38px] leading-[1.18] text-black mb-[14px]">
              {article.title}
            </h1>

            <p className="font-serif text-[17px] sm:text-[18.5px] leading-[1.45] text-[#666666] mb-[20px]">
              {article.excerpt}
            </p>

            {/* Lead Photo */}
            <figure className="mb-[14px]">
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#efefef]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-serif text-[12px] text-[#767676]">
                {article.imageCaption || article.title}{" "}
                <span className="text-[#999999] ml-1">
                  {article.imageCredit || "Post File Photo"}
                </span>
              </figcaption>
            </figure>

            {/* Author & Bookmark row */}
            <div className="flex items-center justify-between pt-1 pb-2">
              <Link
                href={`/search?q=${encodeURIComponent(article.author)}`}
                className="font-serif font-bold text-[15px] text-[#111111] hover:text-[#D42620]"
              >
                {article.author}
              </Link>
              <BookmarkButton />
            </div>

            {/* 3 Metadata Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-[22px]">
              <span className="inline-flex items-center gap-1.5 border border-[#e5e5e5] px-2.5 py-1 font-serif text-[11.5px] text-[#767676]">
                <Clock className="w-3.5 h-3.5 text-[#999999]" />
                Published at : {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#e5e5e5] px-2.5 py-1 font-serif text-[11.5px] text-[#767676]">
                <Clock className="w-3.5 h-3.5 text-[#999999]" />
                Updated at : {article.updatedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#e5e5e5] px-2.5 py-1 font-serif text-[11.5px] text-[#767676]">
                <MapPin className="w-3.5 h-3.5 text-[#999999]" />
                {article.location}
              </span>
            </div>

            {/* Article Body */}
            <div className="font-serif text-[17px] leading-[1.75] text-[#222222] space-y-5">
              {article.body[0] && <p>{article.body[0]}</p>}

              {/* Google Preferred Source Callout Box */}
              <div className="bg-[#F2F2F2] px-5 py-4 my-5 font-sans">
                <p className="text-[14px] font-bold text-[#111111] mb-1">
                  See more of our coverage in your search results.
                </p>
                <a
                  href="https://news.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-[#333333] underline hover:text-[#D42620]"
                >
                  Add THE INTERNATIONAL POST as a preferred source on Google &rsaquo;
                </a>
              </div>

              {article.body.slice(1).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <AdSlot ad={inlineAds[0] || null} variant="inline" />

            {/* Bottom Author Bio Box */}
            <div className="border-t border-b border-[#e5e5e5] py-5 my-8 flex items-center gap-4">
              <div className="w-[52px] h-[52px] rounded-full bg-[#efefef] overflow-hidden shrink-0 flex items-center justify-center font-serif font-bold text-[18px] text-[#555555]">
                {article.authorAvatar ? (
                  <img
                    src={article.authorAvatar}
                    alt={article.author}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  article.author.charAt(0)
                )}
              </div>
              <div>
                <Link
                  href={`/search?q=${encodeURIComponent(article.author)}`}
                  className="font-serif font-bold text-[16px] text-[#111111] hover:text-[#D42620]"
                >
                  {article.author}
                </Link>
                <p className="font-sans text-[12.5px] text-[#666666] mt-0.5">
                  {article.authorRole || "Staff Correspondent, THE INTERNATIONAL POST"}
                </p>
              </div>
            </div>

            {/* Related News 2-col Grid */}
            <section className="pt-2">
              <h4 className="title--line__red">RELATED NEWS</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((rel) => (
                  <article key={rel.id} className="group">
                    <Link href={getArticleUrl(rel)} className="block">
                      <div className="aspect-[3/2] w-full overflow-hidden bg-[#efefef] mb-2.5">
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                      <h5 className="font-serif font-bold text-[16px] leading-[1.35] text-black group-hover:text-[#D42620] transition-colors">
                        {rel.title}
                      </h5>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* SIDEBAR (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[74px] space-y-[26px]">
            <SidebarArticleList
              title={`MOST READ FROM ${article.category.toUpperCase()}`}
              articles={sidebarMostRead}
            />
            <SidebarArticleList
              title="EDITOR'S PICKS"
              articles={editorsPicks}
            />
            <EPaperWidget />
          </aside>
        </div>
      </article>
    </PageShell>
  );
}
