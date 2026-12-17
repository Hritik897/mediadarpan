import React from "react";
import Link from "next/link";
import { VisualStory } from "@/types/news";

export function VisualStoriesSection({ stories }: { stories: VisualStory[] }) {
  return (
    <section className="kp-container pt-[4px]">
      <Link href="/visual-stories">
        <h4 className="title--line__red">VISUAL STORIES</h4>
      </Link>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {stories.map((story) => (
          <article key={story.id} className="group">
            <Link href={`/visual-stories?story=${story.slug}`} className="block">
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#efefef] mb-[10px]">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <h5 className="font-serif font-bold text-[16px] leading-[1.34] text-black group-hover:text-[#D42620] transition-colors">
                {story.title}
              </h5>
            </Link>
          </article>
        ))}
      </div>

      <div className="border--double__default" />
    </section>
  );
}
