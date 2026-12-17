"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";

const SISTER_PUBLICATIONS = [
  { label: "क", title: "eKantipur", bg: "#2563EB", text: "#FFFFFF", href: "/about/sister-publications" },
  { label: "सा", title: "Saptahik", bg: "#E11D48", text: "#FFFFFF", href: "/about/sister-publications" },
  { label: "ने", title: "Nepal", bg: "#DC2626", text: "#FFFFFF", href: "/about/sister-publications" },
  { label: "ना", title: "Nari", bg: "#FCE7F3", text: "#DB2777", href: "/about/sister-publications" },
  { label: "RK", title: "Radio Kantipur", bg: "#BE185D", text: "#FFFFFF", href: "/about/sister-publications" },
  { label: "KTV", title: "Kantipur TV", bg: "#EFF6FF", text: "#1D4ED8", href: "/about/sister-publications" },
];

export function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#F7F7F7] pt-[38px] pb-[28px] mt-[34px] border-t border-[#eeeeee]">
        <div className="kp-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* ABOUT US */}
            <div>
              <h4 className="font-serif text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#222222] mb-3.5">
                ABOUT US
              </h4>
              <ul className="space-y-[7px] font-serif text-[13px] text-[#555555]">
                <li>
                  <Link href="/about/about-the-post" className="hover:text-[#D42620]">
                    About the Post
                  </Link>
                </li>
                <li>
                  <Link href="/about/masthead" className="hover:text-[#D42620]">
                    Masthead
                  </Link>
                </li>
                <li>
                  <Link href="/about/editorial-standards" className="hover:text-[#D42620]">
                    Editorial Standards &amp; Integrity
                  </Link>
                </li>
                <li>
                  <Link href="/about/workplace-harassment-policy" className="hover:text-[#D42620]">
                    Workplace Harassment Policy
                  </Link>
                </li>
                <li>
                  <Link href="/about/privacy-policy" className="hover:text-[#D42620]">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* READ US */}
            <div>
              <h4 className="font-serif text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#222222] mb-3.5">
                READ US
              </h4>
              <ul className="space-y-[7px] font-serif text-[13px] text-[#555555]">
                <li>
                  <Link href="/about/home-delivery" className="hover:text-[#D42620]">
                    Home Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/epaper" className="hover:text-[#D42620]">
                    ePaper
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONTACT US */}
            <div>
              <h4 className="font-serif text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#222222] mb-3.5">
                CONTACT US
              </h4>
              <ul className="space-y-[7px] font-serif text-[13px] text-[#555555]">
                <li>
                  <Link href="/about/write-for-the-post" className="hover:text-[#D42620]">
                    Write for the Post
                  </Link>
                </li>
                <li>
                  <Link href="/about/letters-to-the-editor" className="hover:text-[#D42620]">
                    Letters to the Editor
                  </Link>
                </li>
                <li>
                  <Link href="/about/advertise" className="hover:text-[#D42620]">
                    Advertise in the Post
                  </Link>
                </li>
                <li>
                  <Link href="/about/work-for-the-post" className="hover:text-[#D42620]">
                    Work for the Post
                  </Link>
                </li>
                <li>
                  <Link href="/about/send-us-a-tip" className="hover:text-[#D42620]">
                    Send us a tip
                  </Link>
                </li>
              </ul>
            </div>

            {/* INTERACT WITH US + OUR SISTER PUBLICATIONS */}
            <div>
              <h4 className="font-serif text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#222222] mb-3.5">
                INTERACT WITH US
              </h4>
              <ul className="space-y-[7px] font-serif text-[13px] text-[#555555] mb-5">
                <li>
                  <a
                    href="https://twitter.com/kathmandupost"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D42620]"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com/kathmandupost"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D42620]"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/kathmandupost"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D42620]"
                  >
                    Instagram
                  </a>
                </li>
              </ul>

              <h4 className="font-serif text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#222222] mb-2.5">
                OUR SISTER PUBLICATIONS
              </h4>
              <div className="flex items-center gap-[8px]">
                {SISTER_PUBLICATIONS.map((pub) => (
                  <Link
                    key={pub.title}
                    href={pub.href}
                    title={pub.title}
                    style={{ backgroundColor: pub.bg, color: pub.text }}
                    className="w-[26px] h-[26px] rounded-[2px] flex items-center justify-center font-sans text-[10px] font-bold shadow-sm border border-black/10 hover:opacity-85 transition-opacity"
                  >
                    {pub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="mt-8 pt-4 border-t border-[#dfdfdf] flex flex-wrap items-center gap-4 font-serif text-[12.5px] text-[#666666]">
            <span>© 2026 www.kathmandupost.com</span>
            <Link href="/about/privacy-policy" className="hover:text-[#D42620]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-40 w-[40px] h-[40px] rounded-full bg-black text-white flex items-center justify-center shadow-lg hover:bg-[#D42620] transition-all duration-200 ${
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5" strokeWidth={2.5} />
      </button>
    </>
  );
}
