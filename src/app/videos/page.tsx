import React from "react";
import { PageShell } from "@/components/PageShell";
import { VideosSection } from "@/components/home/VideosSection";
import { getPublishedVideos } from "@/lib/queries/cms";

export const dynamic = "force-dynamic";

export default async function VideosPage() {
  const videos = await getPublishedVideos(24);
  return (
    <PageShell>
      <div className="pt-[24px]">
        <VideosSection videos={videos} />
      </div>
    </PageShell>
  );
}
