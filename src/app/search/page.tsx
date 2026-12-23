import React from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import {
  getArticleUrl,
} from "@/data/articles";
import {
  getEditorsPicks,
  getMostReadArticles,
  searchPublishedArticles,
} from "@/lib/queries/cms";

export const dynamic = "force-dynamic";
import { SidebarArticleList } from "@/components/widgets/SidebarWidgets";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const [results, mostRead, editorsPicks] = await Promise.all([
    searchPublishedArticles(q),
    getMostReadArticles(5),
    getEditorsPicks(5),
  ]);

  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[24px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[32px] items-start">
          <div className="lg:col-span-8">
            <h1 className="title--line__red">
              {q ? `SEARCH RESULTS FOR "${q.toUpperCase()}"` : "SEARCH ARCHIVE"}
            </h1>

            <form action="/search" method="GET" className="flex gap-2 mb-7">
              <input
                type="text"
                name="q"
                defaultValue={q}
                placeholder="Search stories, authors, topics..."
                className="flex-1 border border-[#cccccc] px-3.5 py-2.5 text-[14.5px] font-sans focus:outline-none focus:border-black"
              />
              <button
                type="submit"
                className="bg-[#141414] hover:bg-[#D42620] text-white px-6 py-2.5 text-[13px] font-sans font-bold uppercase tracking-wider transition-colors"
              >
                Search
              </button>
            </form>

            {results.length === 0 ? (
              <p className="font-serif text-[16px] text-[#555555] py-8 border-t border-[#ebebeb]">
                No stories matched your search query. Try searching for keywords like{" "}
                <strong>diplomacy</strong>, <strong>cricket</strong>, <strong>Kathmandu</strong>, or <strong>momo</strong>.
              </p>
            ) : (
              <div className="divide-y divide-[#ebebeb]">
                {results.map((article) => (
                  <article key={article.id} className="py-[18px] flow-root">
                    <Link
                      href={getArticleUrl(article)}
                      className="float-right ml-4 sm:ml-6 mb-2 w-[132px] sm:w-[200px] aspect-[3/2] overflow-hidden bg-[#efefef] block"
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <span className="font-sans text-[11px] font-bold uppercase text-[#D42620] block mb-1">
                      {article.category}
                    </span>
                    <h2 className="font-serif font-bold text-[18.5px] leading-[1.3] mb-1">
                      <Link
                        href={getArticleUrl(article)}
                        className="kp-headline-link"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="kp-byline mb-2">
                      By {article.author} • {article.publishedAt}
                    </p>
                    <p className="kp-excerpt">{article.excerpt}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-[26px]">
            <SidebarArticleList title="MOST READ" articles={mostRead} />
            <SidebarArticleList
              title="EDITOR'S PICKS"
              articles={editorsPicks}
            />
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
