import React from "react";
import Link from "next/link";
import type { AdItem } from "@/lib/mysql-mappers";
import { AdSlot } from "@/components/AdSlot";

export function LeaderboardAdBand({ ad }: { ad?: AdItem | null }) {
  if (ad) {
    return (
      <div className="kp-container">
        <AdSlot ad={ad} variant="banner" />
      </div>
    );
  }
  return (
    <section
      aria-label="Advertisement"
      className="w-full bg-[#FFFFFF] border-t border-b border-[#FFFFFF] py-[14px] my-[24px]"
    >
      <div className="kp-container flex justify-center">
        <Link
          href="/about/advertise"
          className="w-full max-w-[1060px] h-[120px] sm:h-[155px] md:h-[172px] rounded-[2px] overflow-hidden relative flex items-center justify-between px-6 sm:px-12 text-white shadow-sm"
          style={{
            background:
              "linear-gradient(105deg, #7f0d13 0%, #c61a22 38%, #d92626 68%, #911118 100%)",
          }}
        >
          {/* Left Emblem Badge */}
          <div className="flex items-center gap-5 sm:gap-8">
            <div className="bg-white text-[#1d3557] px-3.5 py-2.5 rounded-sm shadow-md shrink-0 text-center">
              <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#D42620]">
                THE INTERNATIONAL POST
              </div>
              <div className="font-display text-[18px] sm:text-[22px] font-bold leading-tight">
                Print &amp; Digital
              </div>
            </div>

            <div>
              <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/85 mb-0.5">
                WITHOUT FEAR OR FAVOUR • SINCE 1993
              </p>
              <h3 className="font-sans font-extrabold text-[18px] sm:text-[28px] md:text-[34px] tracking-tight leading-none">
                LONG-FORM JOURNALISM 2026
              </h3>
              <p className="font-sans text-[10px] sm:text-[12px] tracking-[0.08em] uppercase text-amber-200 mt-1">
                DAILY EDITION • EPAPER • INVESTIGATIONS
              </p>
            </div>
          </div>

          {/* Right Highlight Seal */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <div className="w-[74px] h-[74px] rounded-full border-2 border-amber-300 bg-amber-400/20 flex flex-col items-center justify-center text-center">
              <span className="font-sans text-[9px] uppercase tracking-wider text-amber-200">
                Daily
              </span>
              <span className="font-sans text-[22px] font-extrabold leading-none text-white">
                33
              </span>
              <span className="font-sans text-[8px] uppercase tracking-wider text-amber-200">
                Years
              </span>
            </div>
            <div className="border-l border-white/25 pl-5 text-right">
              <div className="font-serif text-[16px] font-semibold">
                Advertise With Nepal&apos;s
              </div>
              <div className="font-serif text-[15px] text-amber-200">
                Leading English Daily
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
