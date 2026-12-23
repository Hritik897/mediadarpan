import React from "react";
import Link from "next/link";
import type { AdItem } from "@/lib/mysql-mappers";

export function AdSlot({
  ad,
  variant = "banner",
}: {
  ad?: AdItem | null;
  variant?: "banner" | "sidebar" | "inline" | "broadsheet";
}) {
  if (!ad) return null;

  const isExternal =
    ad.targetUrl.startsWith("http://") || ad.targetUrl.startsWith("https://");

  const inner = ad.imageUrl ? (
    <div
      className={`overflow-hidden border border-[#dcd9d0] bg-white ${
        variant === "sidebar" ? "aspect-[4/3]" : "max-h-[150px]"
      }`}
    >
      <img
        src={ad.imageUrl}
        alt={ad.headline || ad.title}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </div>
  ) : (
    <div
      className={`text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
        variant === "sidebar"
          ? "p-3.5"
          : variant === "broadsheet"
          ? "px-4 py-3 border border-[#1a1a1a]"
          : "px-5 py-4 rounded-[2px]"
      }`}
      style={{ backgroundColor: ad.bgColor || "#911118" }}
    >
      <div className="min-w-0">
        <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-white/80 mb-0.5">
          Sponsored
        </p>
        <h4
          className={`font-serif font-bold leading-snug ${
            variant === "sidebar" ? "text-[14px]" : "text-[17px] sm:text-[20px]"
          }`}
        >
          {ad.headline || ad.title}
        </h4>
        {ad.subtext && (
          <p className="font-sans text-[11.5px] text-white/85 mt-0.5 line-clamp-2">
            {ad.subtext}
          </p>
        )}
      </div>
      <span className="inline-block bg-white text-[#111111] px-3 py-1.5 text-[11px] font-sans font-bold uppercase tracking-wider shrink-0">
        {ad.ctaText || "Learn More"}
      </span>
    </div>
  );

  return (
    <aside
      aria-label="Advertisement"
      className={
        variant === "broadsheet"
          ? "my-4 pt-3 border-t border-b border-[#cccccc]"
          : variant === "sidebar"
          ? "pt-3 border-t border-[#cccccc]"
          : "my-5"
      }
    >
      <div className="text-[9px] font-sans uppercase tracking-[0.18em] text-[#888888] mb-1 text-center">
        Advertisement
      </div>
      {isExternal ? (
        <a
          href={ad.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block hover:opacity-95 transition-opacity"
        >
          {inner}
        </a>
      ) : (
        <Link
          href={ad.targetUrl}
          className="block hover:opacity-95 transition-opacity"
        >
          {inner}
        </Link>
      )}
    </aside>
  );
}
