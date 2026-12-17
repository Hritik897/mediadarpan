"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Article } from "@/types/news";
import { getArticleUrl } from "@/data/articles";

interface HeroSectionProps {
  leftArticles: Article[];
  carouselArticles: Article[];
  secondaryCenterArticle: Article;
  opinionArticles: Article[];
}

export function HeroSection({
  leftArticles,
  carouselArticles,
  secondaryCenterArticle,
  opinionArticles,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (carouselArticles.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % carouselArticles.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [carouselArticles.length]);

  const activeLead = carouselArticles[slideIdx] || carouselArticles[0];

  return (
    <section className="kp-container pt-[22px] pb-[6px]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-0">
        {/* LEFT COLUMN (4 cols on desktop, 2nd on mobile) */}
        <div className="lg:col-span-4 order-2 lg:order-1 lg:pr-[24px] divider-right">
          <div className="divide-y divide-[#ebebeb]">
            {leftArticles.map((article, idx) => (
              <article
                key={article.id}
                className={`flow-root ${idx === 0 ? "pb-[18px]" : idx === leftArticles.length - 1 ? "pt-[18px]" : "py-[18px]"
                  }`}
              >
                <h3 className="font-serif font-bold text-[18px] leading-[1.3] mb-[5px]">
                  <Link href={getArticleUrl(article)} className="kp-headline-link">
                    {article.title}
                  </Link>
                </h3>
                <p className="kp-byline mb-[9px]">
                  By{" "}
                  <Link href={`/search?q=${encodeURIComponent(article.author)}`}>
                    {article.author}
                  </Link>
                </p>
                <div className="flow-root">
                  <Link
                    href={getArticleUrl(article)}
                    className="float-right ml-3.5 mb-1.5 w-[140px] sm:w-[158px] aspect-[3/2] overflow-hidden bg-[#efefef] block"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  </Link>
                  <p className="kp-excerpt">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CENTER COLUMN (5 cols on desktop, 1st on mobile) */}
        <div className="lg:col-span-5 order-1 lg:order-2 lg:px-[24px] divider-right">
          {/* Lead Carousel */}
          <article className="pb-[20px] border-b border-[#ebebeb]">
            <div className="relative group aspect-[3/2] w-full overflow-hidden bg-[#efefef]">
              <Link href={getArticleUrl(activeLead)} className="block w-full h-full">
                <img
                  src={activeLead.image}
                  alt={activeLead.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              </Link>
              <span className="absolute left-0 bottom-0 bg-black/55 text-white font-sans text-[9px] tracking-wider uppercase px-2 py-0.5">
                THE INTERNATIONAL POST
              </span>

              {carouselArticles.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous featured story"
                    onClick={() =>
                      setSlideIdx(
                        (prev) =>
                          (prev - 1 + carouselArticles.length) %
                          carouselArticles.length
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next featured story"
                    onClick={() =>
                      setSlideIdx((prev) => (prev + 1) % carouselArticles.length)
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-2 right-2.5 flex items-center gap-1.5">
                    {carouselArticles.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Slide ${i + 1}`}
                        onClick={() => setSlideIdx(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${i === slideIdx ? "bg-[#D42620]" : "bg-white/75"
                          }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <h2 className="font-serif font-bold text-[24px] md:text-[26px] leading-[1.24] mt-[14px] mb-[7px]">
              <Link href={getArticleUrl(activeLead)} className="kp-headline-link">
                {activeLead.title}
              </Link>
            </h2>
            <p className="kp-byline mb-[9px]">
              By{" "}
              <Link href={`/search?q=${encodeURIComponent(activeLead.author)}`}>
                {activeLead.author}
              </Link>
            </p>
            <p className="kp-excerpt">{activeLead.excerpt}</p>
          </article>

          {/* Secondary Center Story */}
          <article className="pt-[18px] flow-root">
            <h3 className="font-serif font-bold text-[18.5px] leading-[1.3] mb-[5px]">
              <Link
                href={getArticleUrl(secondaryCenterArticle)}
                className="kp-headline-link"
              >
                {secondaryCenterArticle.title}
              </Link>
            </h3>
            <p className="kp-byline mb-[9px]">
              By{" "}
              <Link
                href={`/search?q=${encodeURIComponent(secondaryCenterArticle.author)}`}
              >
                {secondaryCenterArticle.author}
              </Link>
            </p>
            <div className="flow-root">
              <Link
                href={getArticleUrl(secondaryCenterArticle)}
                className="float-right ml-3.5 mb-1.5 w-[150px] sm:w-[168px] aspect-[3/2] overflow-hidden bg-[#efefef] block"
              >
                <img
                  src={secondaryCenterArticle.image}
                  alt={secondaryCenterArticle.title}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
              <p className="kp-excerpt">{secondaryCenterArticle.excerpt}</p>
            </div>
          </article>
        </div>

        {/* RIGHT COLUMN: OPINION (3 cols on desktop, 3rd on mobile) */}
        <div className="lg:col-span-3 order-3 lg:pl-[24px]">
          <Link href="/opinion">
            <h4 className="title--line__red">OPINION</h4>
          </Link>

          <div className="divide-y divide-[#ebebeb]">
            {opinionArticles.map((op, idx) => (
              <article
                key={op.id}
                className={`flow-root ${idx === 0
                    ? "pb-[16px]"
                    : idx === opinionArticles.length - 1
                      ? "pt-[16px]"
                      : "py-[16px]"
                  }`}
              >
                <h3 className="font-serif font-bold text-[17.5px] leading-[1.3] mb-[5px]">
                  <Link href={getArticleUrl(op)} className="kp-headline-link">
                    {op.title}
                  </Link>
                </h3>
                {op.authorAvatar && (
                  <p className="kp-byline mb-[7px]">
                    By{" "}
                    <Link href={`/search?q=${encodeURIComponent(op.author)}`}>
                      {op.author}
                    </Link>
                  </p>
                )}
                <div className="flow-root">
                  {op.authorAvatar && (
                    <Link
                      href={getArticleUrl(op)}
                      className="float-right ml-3 mb-1 w-[42px] h-[42px] rounded-full overflow-hidden bg-[#e5e7eb] block border border-[#e5e5e5]"
                    >
                      <img
                        src={op.authorAvatar}
                        alt={op.author}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                  )}
                  <p className="kp-excerpt text-[14px]">{op.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
