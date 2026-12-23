import React from "react";
import { PageShell } from "@/components/PageShell";
import { getPublishedVisualStories } from "@/lib/queries/cms";
import { Camera } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function VisualStoriesPage() {
  const stories = await getPublishedVisualStories(24);
  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <h1 className="title--line__red">VISUAL STORIES</h1>
        <p className="kp-excerpt mb-6 max-w-[700px]">
          Photojournalism and visual dispatches from across Nepal and South Asia.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map((story) => (
            <article
              key={story.id}
              className="border border-[#e9e9e9] bg-white overflow-hidden"
            >
              <div className="aspect-[3/2] w-full overflow-hidden relative bg-[#efefef]">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute right-3 bottom-3 bg-black/80 text-white px-2.5 py-1 text-[11.5px] font-sans inline-flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  {story.photoCount} Photos
                </span>
              </div>
              <div className="p-5">
                <p className="font-sans text-[11.5px] text-[#767676] mb-1.5">
                  {story.date} • Photo by {story.photographer}
                </p>
                <h2 className="font-serif font-bold text-[20px] leading-[1.3] text-black mb-2">
                  {story.title}
                </h2>
                <p className="kp-excerpt">{story.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
