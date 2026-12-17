import React from "react";
import Link from "next/link";
import { Article } from "@/types/news";
import { getArticleUrl } from "@/data/articles";

interface FeatureTripleSectionProps {
  title: string;
  href: string;
  mainArticle: Article;
  middleArticles: Article[];
  rightArticles: Article[];
  showBottomDivider?: boolean;
}

export function FeatureTripleSection({
  title,
  href,
  mainArticle,
  middleArticles,
  rightArticles,
  showBottomDivider = true,
}: FeatureTripleSectionProps) {
  const renderSideColumn = (items: Article[], extraClass = "") => (
    <div className={`lg:col-span-3 ${extraClass}`}>
      <div className="divide-y divide-[#ebebeb]">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className={`${idx === 0 ? "pb-[18px]" : "pt-[18px]"}`}
          >
            <Link
              href={getArticleUrl(item)}
              className="block aspect-[5/3] w-full overflow-hidden bg-[#efefef] mb-[10px]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>
            <h3 className="font-serif font-bold text-[17.5px] leading-[1.3] mb-[6px]">
              <Link href={getArticleUrl(item)} className="kp-headline-link">
                {item.title}
              </Link>
            </h3>
            <p className="kp-excerpt text-[14px] line-clamp-3">{item.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section className="kp-container">
      <Link href={href}>
        <h4 className="title--line__red">{title}</h4>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-0">
        {/* MAIN CENTERED LEAD (6 cols) */}
        <article className="lg:col-span-6 lg:pr-[24px] divider-right text-center">
          <Link
            href={getArticleUrl(mainArticle)}
            className="block aspect-[3/2] w-full overflow-hidden bg-[#efefef] mb-[18px]"
          >
            <img
              src={mainArticle.image}
              alt={mainArticle.title}
              className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
            />
          </Link>
          <h2 className="font-serif font-bold text-[26px] md:text-[31px] leading-[1.2] text-black mb-[12px] px-2">
            <Link href={getArticleUrl(mainArticle)} className="kp-headline-link">
              {mainArticle.title}
            </Link>
          </h2>
          <p className="kp-excerpt max-w-[520px] mx-auto">
            {mainArticle.excerpt}
          </p>
        </article>

        {/* MIDDLE (3 cols) */}
        {renderSideColumn(middleArticles, "lg:px-[22px] divider-right")}

        {/* RIGHT (3 cols) */}
        {renderSideColumn(rightArticles, "lg:pl-[22px]")}
      </div>

      {showBottomDivider && <div className="border--double__default" />}
    </section>
  );
}
