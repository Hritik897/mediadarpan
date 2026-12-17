import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Article } from "@/types/news";
import { getArticleUrl } from "@/data/articles";

export function SidebarArticleList({
  title,
  articles,
}: {
  title: string;
  articles: Article[];
}) {
  return (
    <div>
      <h4 className="title--line__red">{title}</h4>
      <div className="border border-[#e9e9e9] bg-white px-[16px] divide-y divide-[#eeeeee]">
        {articles.map((article) => (
          <article
            key={article.id}
            className="py-[14px] flex items-start justify-between gap-3.5"
          >
            <h5 className="font-serif font-bold text-[14.5px] leading-[1.35] flex-1">
              <Link href={getArticleUrl(article)} className="kp-headline-link">
                {article.title}
              </Link>
            </h5>
            <Link
              href={getArticleUrl(article)}
              className="w-[116px] shrink-0 aspect-[3/2] overflow-hidden bg-[#efefef] block"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
              />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export function EPaperWidget() {
  return (
    <div>
      <Link href="/epaper">
        <h4 className="title--line__red">E-PAPER | DECEMBER 17, 2026</h4>
      </Link>
      <div className="border border-[#e9e9e9] bg-white">
        <Link href="/epaper" className="block p-4 flex justify-center">
          <img
            src="/images/epaper-devices.svg"
            alt="Read THE INTERNATIONAL POST ePaper on laptop and mobile"
            className="w-full max-w-[300px] h-auto"
          />
        </Link>
        <Link
          href="/epaper"
          className="bg-[#f2f2f2] border-t border-[#e9e9e9] px-4 py-2.5 flex items-center justify-between font-serif text-[13px] text-[#333333] hover:text-[#D42620] transition-colors"
        >
          <span>Read ePaper Online</span>
          <ChevronRight className="w-4 h-4 text-[#888888]" />
        </Link>
      </div>
    </div>
  );
}

export function SubscribeQrWidget() {
  return (
    <div className="text-center pt-2">
      <p className="font-serif text-[14.5px] text-[#333333] mb-3">
        Subscribe to THE INTERNATIONAL POST via
      </p>
      <div className="inline-block border border-[#eeeeee] p-2 bg-white">
        <img
          src="/images/tkp-qr.svg"
          alt="Subscribe to THE INTERNATIONAL POST QR code"
          className="w-[158px] h-[158px]"
        />
      </div>
    </div>
  );
}
