import React from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { HERO_CAROUSEL_ARTICLES, HERO_LEFT_ARTICLES, OPINION_ARTICLES, getArticleUrl } from "@/data/articles";

export default function EPaperPage() {
  const lead = HERO_CAROUSEL_ARTICLES[0];

  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="title--line__red">E-PAPER EDITION</h1>
            <p className="font-serif text-[15px] text-[#555555]">
              Vol. XXXIV • Thursday, December 17, 2026 • Kathmandu Edition
            </p>
          </div>
          <span className="border border-[#111111] px-4 py-1.5 font-sans text-[12px] font-bold uppercase tracking-wider">
            Page 1 — Front Page
          </span>
        </div>

        {/* Broadsheet Front Page Replica */}
        <div className="border-2 border-[#222222] bg-[#fcfbf8] p-6 sm:p-10 shadow-md">
          <div className="border-b-4 border-double border-[#111111] pb-4 mb-6 text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#555555] mb-1">
              NEPAL&apos;S LARGEST SELLING ENGLISH DAILY
            </p>
            <h2 className="font-display text-[32px] sm:text-[48px] font-bold tracking-tight leading-none text-black">
              THE INTERNATIONAL POST
            </h2>
            <div className="flex flex-wrap justify-between items-center text-[12px] font-serif text-[#444444] mt-3 pt-2 border-t border-[#cccccc]">
              <span>Thursday, December 17, 2026</span>
              <span className="font-bold italic">Without Fear or Favour</span>
              <span>Rs 10 | 12 Pages</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 lg:border-r border-[#cccccc] lg:pr-6 space-y-5">
              {HERO_LEFT_ARTICLES.map((a) => (
                <article key={a.id} className="border-b border-[#e5e5e5] pb-4 last:border-b-0">
                  <h3 className="font-serif font-bold text-[18px] leading-snug mb-1.5">
                    <Link href={getArticleUrl(a)} className="kp-headline-link">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="kp-byline mb-1.5">By {a.author}</p>
                  <p className="font-serif text-[13.5px] text-[#333333] leading-relaxed">
                    {a.excerpt}
                  </p>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5 lg:border-r border-[#cccccc] lg:pr-6">
              <div className="aspect-[3/2] overflow-hidden mb-3">
                <img
                  src={lead.image}
                  alt={lead.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif font-bold text-[26px] leading-tight mb-2">
                <Link href={getArticleUrl(lead)} className="kp-headline-link">
                  {lead.title}
                </Link>
              </h3>
              <p className="kp-byline mb-2">By {lead.author}</p>
              <p className="font-serif text-[14.5px] leading-relaxed text-[#222222]">
                {lead.excerpt}
              </p>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-sans text-[12px] font-bold uppercase tracking-wider text-[#D42620] border-b border-[#D42620] pb-1">
                Today&apos;s Edit Page
              </h4>
              {OPINION_ARTICLES.map((op) => (
                <article key={op.id} className="border-b border-[#e5e5e5] pb-3 last:border-b-0">
                  <h5 className="font-serif font-bold text-[15px] leading-snug mb-1">
                    <Link href={getArticleUrl(op)} className="kp-headline-link">
                      {op.title}
                    </Link>
                  </h5>
                  <p className="font-serif text-[13px] text-[#444444]">
                    {op.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
