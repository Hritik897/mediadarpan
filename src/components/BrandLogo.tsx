import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "masthead" | "navbar";
}

export function BrandLogo({
  variant = "dark",
  size = "masthead",
}: BrandLogoProps) {
  const fill = variant === "light" ? "#FFFFFF" : "#000000";
  const isMasthead = size === "masthead";

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${isMasthead ? "w-[290px] sm:w-[390px] md:w-[440px]" : "w-[180px] sm:w-[220px]"
        }`}
    >
      {/* Classic Nepali Pagoda / Temple Crest */}
      <svg
        viewBox="0 0 120 34"
        className={isMasthead ? "w-[56px] h-[18px] mb-[1px]" : "w-[32px] h-[11px] mb-[1px]"}
        aria-hidden="true"
      >
        {/* Spire */}
        <path d="M60 1 L62 7 L58 7 Z" fill={fill} />
        {/* Top roof tier */}
        <path d="M46 13 Q60 6 74 13 L70 15 Q60 10 50 15 Z" fill={fill} />
        {/* Second roof tier */}
        <path d="M35 20 Q60 11 85 20 L80 23 Q60 16 40 23 Z" fill={fill} />
        {/* Base roof tier */}
        <path d="M22 28 Q60 17 98 28 L94 31 Q60 22 26 31 Z" fill={fill} />
        {/* Temple core & plinth */}
        <rect x="44" y="29" width="32" height="4" fill={fill} />
      </svg>

      {/* Wordmark */}
      <span
        style={{ color: fill }}
        className={`font-display uppercase tracking-[-0.015em] leading-[0.95] whitespace-nowrap ${isMasthead
            ? "text-[26px] sm:text-[34px] md:text-[40px] font-bold"
            : "text-[15px] sm:text-[18px] font-bold"
          }`}
      >
        THE INTERNATIONAL POST
      </span>
    </div>
  );
}
