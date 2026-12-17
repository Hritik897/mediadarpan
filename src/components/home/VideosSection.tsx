"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, X } from "lucide-react";
import { VideoItem } from "@/types/news";

export function VideosSection({ videos }: { videos: VideoItem[] }) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <section className="kp-container">
      <Link href="/videos">
        <h4 className="title--line__red">VIDEOS</h4>
      </Link>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {videos.map((video) => (
          <article key={video.id} className="group">
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              className="w-full text-left focus:outline-none"
            >
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#1a1a1a] relative mb-[10px]">
                <img
                  src={video.image}
                  alt={video.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-300"
                />
                {/* Centered dark rounded play button */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-[50px] h-[36px] rounded-[7px] bg-black/85 group-hover:bg-[#D42620] transition-colors flex items-center justify-center shadow-md">
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </span>
                </span>
                <span className="absolute right-2 bottom-2 bg-black/80 text-white font-sans text-[11px] px-1.5 py-0.5 rounded-[2px]">
                  {video.duration}
                </span>
              </div>
              <h5 className="font-serif font-bold text-[16px] leading-[1.34] text-black group-hover:text-[#D42620] transition-colors">
                {video.title}
              </h5>
            </button>
          </article>
        ))}
      </div>

      <div className="border--double__default" />

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white w-full max-w-[760px] overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video modal"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-[#D42620]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-video w-full bg-black relative flex items-center justify-center overflow-hidden">
              <img
                src={activeVideo.image}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
                <div className="w-16 h-16 rounded-full bg-[#D42620] flex items-center justify-center mb-3 shadow-lg">
                  <Play className="w-7 h-7 fill-white ml-1" />
                </div>
                <span className="font-sans text-[11px] uppercase tracking-widest text-white/80 mb-1">
                  THE INTERNATIONAL POST Video • {activeVideo.duration}
                </span>
                <p className="font-serif text-[18px] font-bold max-w-[540px]">
                  {activeVideo.title}
                </p>
              </div>
            </div>
            <div className="p-5">
              <p className="font-sans text-[12px] text-[#767676] mb-2">
                Published: {activeVideo.publishedAt}
              </p>
              <p className="font-serif text-[15px] text-[#333333] leading-relaxed">
                {activeVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
