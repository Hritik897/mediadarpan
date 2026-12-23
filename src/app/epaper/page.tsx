import React from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { EpaperDownloadButton } from "@/components/EpaperDownloadButton";
import { AdSlot } from "@/components/AdSlot";
import { getActiveAdsByPlacement, getTodayPublishedArticles } from "@/lib/queries/cms";
import { getArticleUrl } from "@/data/articles";

export const dynamic = "force-dynamic";

export default async function EPaperPage() {
  const [{ articles, isTodayOnly }, bannerAds, sidebarAds] = await Promise.all([
    getTodayPublishedArticles(30),
    getActiveAdsByPlacement("epaper_banner"),
    getActiveAdsByPlacement("epaper_sidebar"),
  ]);
  const hasRealImage = (img?: string) =>
    Boolean(img && !img.includes("dummyimg"));

  const lead = articles.find((a) => hasRealImage(a.image)) || articles[0];
  const remaining = articles.filter((a) => a.id !== lead?.id);

  const opinionCandidates = remaining.filter(
    (a) => a.isOpinion || a.categorySlug === "opinion"
  );
  const nonOpinion = remaining.filter(
    (a) => !a.isOpinion && a.categorySlug !== "opinion"
  );

  // Fill Right Column ("Today's Edit Page") with up to 4 items (opinions first, then analysis/briefs)
  const opinions = [...opinionCandidates, ...nonOpinion].slice(0, 4);
  const opinionIds = new Set(opinions.map((o) => o.id));

  // Left Column: 4 Front Page stories
  const frontLeft = remaining
    .filter((a) => !opinionIds.has(a.id))
    .slice(0, 4);
  const frontLeftIds = new Set(frontLeft.map((a) => a.id));

  // Center Column Secondary Briefs below Lead Story (2 stories to balance column height)
  const centerSub = remaining
    .filter((a) => !opinionIds.has(a.id) && !frontLeftIds.has(a.id))
    .slice(0, 2);

  const frontIds = new Set([
    ...(lead ? [lead.id] : []),
    ...opinions.map((o) => o.id),
    ...frontLeft.map((a) => a.id),
    ...centerSub.map((a) => a.id),
  ]);

  const insideArticles = articles.filter((a) => !frontIds.has(a.id));

  const now = new Date();
  const dateLabel = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const fileDate = now.toISOString().slice(0, 10);
  const siteName =
    process.env.NEXT_PUBLIC_SITE_NAME || "THE INTERNATIONAL POST";

  return (
    <PageShell>
      <section className="kp-container pt-3 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 print:hidden">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="font-sans text-[13px] font-bold uppercase tracking-wider text-[#D42620]">
              DAILY E-PAPER EDITION
            </h1>
            <p className="font-serif text-[13px] text-[#555555]">
              {dateLabel} • {articles.length}{" "}
              {isTodayOnly ? "Stories Added Today" : "Latest Stories"}
            </p>
          </div>
          <EpaperDownloadButton fileDate={fileDate} />
        </div>

        {/* Broadsheet Newspaper */}
        <div className="border-2 border-[#1a1a1a] bg-[#fcfbf8] p-3 sm:p-5 lg:p-6 shadow-sm">
          {/* Masthead */}
          <div className="border-b-4 border-double border-[#111111] pb-2.5 mb-4 text-center">
            <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#555555] mb-0.5">
              DAILY DIGITAL BROADSHEET EDITION
            </p>
            <h2 className="font-display text-[26px] sm:text-[42px] lg:text-[46px] font-bold tracking-tight leading-none text-black">
              {siteName}
            </h2>
            <div className="flex flex-col sm:flex-row print:flex-row justify-between items-center gap-0.5 text-[11px] font-serif text-[#333333] mt-2 pt-1.5 border-t border-[#999999]">
              <span>{dateLabel}</span>
              <span className="font-bold italic">Without Fear or Favour</span>
              <span>{articles.length} Stories • Daily Edition</span>
            </div>
          </div>

          {/* Front Page Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-4">
            {/* Lead Story: First on mobile, Center on desktop & print */}
            {lead && (
              <div className="order-1 lg:order-2 print:order-2 lg:col-span-5 print:col-span-5 lg:border-r print:border-r border-[#cccccc] lg:pr-4 print:pr-4">
                {hasRealImage(lead.image) && (
                  <div className="aspect-[16/10] overflow-hidden mb-2 bg-[#eceae4]">
                    <img
                      src={lead.image}
                      alt={lead.title}
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <span className="inline-block font-sans text-[10px] font-bold uppercase tracking-wider text-[#D42620]">
                  {lead.category}
                </span>
                <h3 className="font-serif font-bold text-[21px] sm:text-[24px] leading-[1.15] mt-0.5 mb-1.5">
                  <Link href={getArticleUrl(lead)} className="kp-headline-link">
                    {lead.title}
                  </Link>
                </h3>
                <p className="kp-byline mb-1.5">
                  By {lead.author} • {lead.publishedAt}
                </p>
                <p className="font-serif text-[13.5px] leading-[1.45] text-[#1f1f1f] text-justify">
                  {lead.excerpt}
                </p>
                {centerSub.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 pt-3 mt-3 border-t border-[#cccccc]">
                    {centerSub.map((sub) => (
                      <article key={sub.id}>
                        <span className="inline-block font-sans text-[9.5px] font-bold uppercase tracking-wider text-[#D42620]">
                          {sub.category}
                        </span>
                        <h4 className="font-serif font-bold text-[14.5px] leading-[1.2] mt-0.5 mb-1">
                          <Link
                            href={getArticleUrl(sub)}
                            className="kp-headline-link"
                          >
                            {sub.title}
                          </Link>
                        </h4>
                        <p className="kp-byline mb-1">By {sub.author}</p>
                        <p className="font-serif text-[12px] text-[#2b2b2b] leading-[1.35] text-justify line-clamp-3">
                          {sub.excerpt}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Left Column: Front Page Stories */}
            <div className="order-2 lg:order-1 print:order-1 lg:col-span-4 print:col-span-4 lg:border-r print:border-r border-[#cccccc] lg:pr-4 print:pr-4 space-y-3 pt-3 lg:pt-0 print:pt-0 border-t lg:border-t-0 print:border-t-0 border-[#cccccc]">
              {frontLeft.map((a) => (
                <article
                  key={a.id}
                  className="border-b border-[#dcd9d0] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <span className="inline-block font-sans text-[9.5px] font-bold uppercase tracking-wider text-[#D42620]">
                    {a.category}
                  </span>
                  <h3 className="font-serif font-bold text-[16px] leading-[1.2] mt-0.5 mb-1">
                    <Link href={getArticleUrl(a)} className="kp-headline-link">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="kp-byline mb-1">By {a.author}</p>
                  <p className="font-serif text-[12.5px] text-[#2b2b2b] leading-[1.4] text-justify line-clamp-3">
                    {a.excerpt}
                  </p>
                </article>
              ))}
            </div>

            {/* Right Column: Today's Edit Page */}
            <div className="order-3 print:order-3 lg:col-span-3 print:col-span-3 space-y-2.5 pt-3 lg:pt-0 print:pt-0 border-t lg:border-t-0 print:border-t-0 border-[#cccccc]">
              <h4 className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#D42620] border-b border-[#D42620] pb-1">
                Today&apos;s Edit Page
              </h4>
              {opinions.map((op) => (
                <article
                  key={op.id}
                  className="border-b border-[#dcd9d0] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <h5 className="font-serif font-bold text-[14.5px] leading-[1.2] mb-0.5">
                    <Link href={getArticleUrl(op)} className="kp-headline-link">
                      {op.title}
                    </Link>
                  </h5>
                  <p className="kp-byline mb-1">By {op.author}</p>
                  <p className="font-serif text-[12.5px] text-[#333333] leading-[1.38] text-justify line-clamp-3">
                    {op.excerpt}
                  </p>
                </article>
              ))}
              <AdSlot ad={sidebarAds[0] || null} variant="sidebar" />
            </div>
          </div>

          <AdSlot ad={bannerAds[0] || null} variant="broadsheet" />

          {/* Inside Pages: Dense Multi-Column Newspaper Flow (No Extra Space) */}
          {insideArticles.length > 0 && (
            <div className="mt-5 pt-4 border-t-4 border-double border-[#111111]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#999999]">
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-[#111111]">
                  Inside Pages — All {insideArticles.length} Stories
                </h3>
                <span className="font-serif italic text-[11px] text-[#555555]">
                  {dateLabel}
                </span>
              </div>

              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 print:columns-4 gap-5 [column-rule:1px_solid_#d4d0c8]">
                {insideArticles.map((item) => (
                  <article
                    key={item.id}
                    className="break-inside-avoid mb-3.5 pb-3 border-b border-[#dcd9d0]"
                  >
                    {hasRealImage(item.image) && (
                      <Link
                        href={getArticleUrl(item)}
                        className="block aspect-[16/10] overflow-hidden bg-[#eceae4] mb-1.5"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    )}
                    <span className="inline-block font-sans text-[9.5px] font-bold uppercase tracking-wider text-[#D42620]">
                      {item.category}
                    </span>
                    <h4 className="font-serif font-bold text-[15px] leading-[1.2] mt-0.5 mb-1">
                      <Link
                        href={getArticleUrl(item)}
                        className="kp-headline-link"
                      >
                        {item.title}
                      </Link>
                    </h4>
                    <p className="kp-byline mb-1">By {item.author}</p>
                    <p className="font-serif text-[12.5px] text-[#2b2b2b] leading-[1.38] text-justify line-clamp-3">
                      {item.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
