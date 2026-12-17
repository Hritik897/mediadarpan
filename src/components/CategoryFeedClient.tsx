"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Article } from "@/types/news";
import { getArticleUrl } from "@/data/articles";

interface CategoryFeedClientProps {
  categoryTitle: string;
  subcategories: string[];
  articles: Article[];
  initialSub?: string;
}

export function CategoryFeedClient({
  categoryTitle,
  subcategories,
  articles,
  initialSub = "",
}: CategoryFeedClientProps) {
  const [activeSub, setActiveSub] = useState(initialSub);

  const filtered = activeSub
    ? articles.filter(
        (a) => a.subcategory?.toLowerCase() === activeSub.toLowerCase()
      )
    : articles;

  const displayArticles = filtered.length > 0 ? filtered : articles;

  return (
    <div>
      {/* Pill Subcategory Filter Bar */}
      {subcategories.length > 0 && (
        <div className="flex flex-wrap items-center gap-[10px] mb-[26px]">
          {subcategories.map((sub) => {
            const isSelected = activeSub.toLowerCase() === sub.toLowerCase();
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setActiveSub(isSelected ? "" : sub)}
                className={`rounded-full border px-[16px] py-[5px] font-serif text-[13.5px] transition-colors ${
                  isSelected
                    ? "bg-[#111111] border-[#111111] text-white"
                    : "bg-white border-[#333333] text-[#111111] hover:bg-[#111111] hover:text-white"
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      )}

      {/* Category Heading */}
      <h1 className="title--line__red">{categoryTitle}</h1>

      {/* 8-col Article Feed */}
      <div className="divide-y divide-[#ebebeb]">
        {displayArticles.map((article, idx) => (
          <article
            key={`${article.id}-${idx}`}
            className={`flow-root ${idx === 0 ? "pb-[20px]" : "py-[20px]"}`}
          >
            <Link
              href={getArticleUrl(article)}
              className="float-right ml-4 sm:ml-6 mb-2 w-[132px] sm:w-[220px] aspect-[3/2] overflow-hidden bg-[#efefef] block"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>
            <h2 className="font-serif font-bold text-[19px] leading-[1.3] mb-[5px]">
              <Link href={getArticleUrl(article)} className="kp-headline-link">
                {article.title}
              </Link>
            </h2>
            <p className="kp-byline mb-[9px]">
              By{" "}
              <Link href={`/search?q=${encodeURIComponent(article.author)}`}>
                {article.author}
              </Link>
            </p>
            <p className="kp-excerpt">{article.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
