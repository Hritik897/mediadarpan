import React from "react";
import Link from "next/link";
import { Article, PollData } from "@/types/news";
import { getArticleUrl } from "@/data/articles";
import { PublicPulsePoll } from "@/components/widgets/PublicPulsePoll";
import {
  EPaperWidget,
  SidebarArticleList,
  SubscribeQrWidget,
} from "@/components/widgets/SidebarWidgets";

interface LatestAndSidebarSectionProps {
  latestArticles: Article[];
  poll: PollData;
  mostReadArticles: Article[];
  editorsPicksArticles: Article[];
}

export function LatestAndSidebarSection({
  latestArticles,
  poll,
  mostReadArticles,
  editorsPicksArticles,
}: LatestAndSidebarSectionProps) {
  return (
    <section className="kp-container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[32px] items-start">
        {/* LEFT: LATEST UPDATES (8 cols) */}
        <div className="lg:col-span-8">
          <h4 className="title--line__red">LATEST UPDATES</h4>

          <div className="divide-y divide-[#ebebeb]">
            {latestArticles.map((article, idx) => (
              <article
                key={`${article.id}-${idx}`}
                className={`flow-root ${
                  idx === 0 ? "pb-[20px]" : "py-[20px]"
                }`}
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

                <h3 className="font-serif font-bold text-[18px] sm:text-[19px] leading-[1.3] mb-[5px]">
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
                <p className="kp-excerpt">{article.excerpt}</p>
              </article>
            ))}
          </div>
        </div>

        {/* RIGHT: STICKY SIDEBAR (4 cols) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-[74px] space-y-[26px]">
          <PublicPulsePoll poll={poll} />
          <SidebarArticleList title="MOST READ" articles={mostReadArticles} />
          <EPaperWidget />
          <SidebarArticleList
            title="EDITOR'S PICKS"
            articles={editorsPicksArticles}
          />
          <SubscribeQrWidget />
        </aside>
      </div>

      <div className="border--double__default" />
    </section>
  );
}
