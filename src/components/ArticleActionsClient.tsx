"use client";

import React, { useEffect, useState } from "react";
import { Bookmark, Mail, Share2 } from "lucide-react";

export function ArticleShareRail({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const copyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="hidden min-[1380px]:flex flex-col gap-1.5 fixed left-[calc(50%_-_668px)] top-[250px] z-30">
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
        className="w-[34px] h-[34px] bg-[#3B5998] text-white flex items-center justify-center text-[15px] font-sans font-bold hover:opacity-90"
      >
        f
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Twitter"
        className="w-[34px] h-[34px] bg-[#1DA1F2] text-white flex items-center justify-center text-[14px] font-sans font-bold hover:opacity-90"
      >
        𝕏
      </a>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link or share via email"
        title={copied ? "Link copied!" : "Share article link"}
        className="w-[34px] h-[34px] bg-[#4A89DC] text-white flex items-center justify-center hover:opacity-90"
      >
        {copied ? <Share2 className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
      </button>
    </div>
  );
}

export function BookmarkButton() {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSaved((prev) => !prev)}
      aria-label={saved ? "Remove bookmark" : "Bookmark article"}
      title={saved ? "Saved to reading list" : "Save article"}
      className={`p-1.5 transition-colors ${
        saved ? "text-[#D42620]" : "text-[#444444] hover:text-[#D42620]"
      }`}
    >
      <Bookmark className={`w-5 h-5 ${saved ? "fill-[#D42620]" : ""}`} />
    </button>
  );
}
