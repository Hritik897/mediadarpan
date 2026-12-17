import React from "react";
import { PageShell } from "@/components/PageShell";
import { VideosSection } from "@/components/home/VideosSection";
import { VIDEOS_LIST } from "@/data/articles";

export default function VideosPage() {
  return (
    <PageShell>
      <div className="pt-[24px]">
        <VideosSection videos={VIDEOS_LIST} />
      </div>
    </PageShell>
  );
}
