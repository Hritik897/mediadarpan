import React from "react";
import { PageShell } from "@/components/PageShell";
import { HeroSection } from "@/components/home/HeroSection";
import { LeaderboardAdBand } from "@/components/home/LeaderboardAdBand";
import { VisualStoriesSection } from "@/components/home/VisualStoriesSection";
import { LatestAndSidebarSection } from "@/components/home/LatestAndSidebarSection";
import { VideosSection } from "@/components/home/VideosSection";
import { FeatureTripleSection } from "@/components/home/FeatureTripleSection";
import { CategoryGridSection } from "@/components/home/CategoryGridSection";
import {
  CATEGORY_GRID_4X4,
  CULTURE_MAIN_ARTICLE,
  CULTURE_MID_ARTICLES,
  CULTURE_RIGHT_ARTICLES,
  DIASPORA_MAIN_ARTICLE,
  DIASPORA_MID_ARTICLES,
  DIASPORA_RIGHT_ARTICLES,
  EDITORS_PICKS_ARTICLES,
  HERO_CAROUSEL_ARTICLES,
  HERO_LEFT_ARTICLES,
  HERO_SECONDARY_ARTICLE,
  LATEST_UPDATES_ARTICLES,
  MOST_READ_ARTICLES,
  OPINION_ARTICLES,
  PUBLIC_PULSE_POLL,
  VIDEOS_LIST,
  VISUAL_STORIES,
} from "@/data/articles";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Hero 3-Column Grid (4 / 5 / 3) */}
      <HeroSection
        leftArticles={HERO_LEFT_ARTICLES}
        carouselArticles={HERO_CAROUSEL_ARTICLES}
        secondaryCenterArticle={HERO_SECONDARY_ARTICLE}
        opinionArticles={OPINION_ARTICLES}
      />

      {/* 2. Full-Width Leaderboard Ad Band */}
      <LeaderboardAdBand />

      {/* 3. Visual Stories (4-col grid) */}
      <VisualStoriesSection stories={VISUAL_STORIES} />

      {/* 4. Latest Updates (8 cols) + Sticky Sidebar (4 cols) */}
      <LatestAndSidebarSection
        latestArticles={LATEST_UPDATES_ARTICLES}
        poll={PUBLIC_PULSE_POLL}
        mostReadArticles={MOST_READ_ARTICLES}
        editorsPicksArticles={EDITORS_PICKS_ARTICLES}
      />

      {/* 5. Videos (4-col grid) */}
      <VideosSection videos={VIDEOS_LIST} />

      {/* 6. Culture & Arts (6 / 3 / 3 Feature Block) */}
      <FeatureTripleSection
        title="CULTURE & ARTS"
        href="/art-culture"
        mainArticle={CULTURE_MAIN_ARTICLE}
        middleArticles={CULTURE_MID_ARTICLES}
        rightArticles={CULTURE_RIGHT_ARTICLES}
        showBottomDivider
      />

      {/* 7. 4x4 Category Grid (16 categories) */}
      <CategoryGridSection categories={CATEGORY_GRID_4X4} />

      {/* 8. Nepali Diaspora (6 / 3 / 3 Feature Block) */}
      <FeatureTripleSection
        title="NEPALI DIASPORA"
        href="/nepali-diaspora"
        mainArticle={DIASPORA_MAIN_ARTICLE}
        middleArticles={DIASPORA_MID_ARTICLES}
        rightArticles={DIASPORA_RIGHT_ARTICLES}
        showBottomDivider={false}
      />
    </PageShell>
  );
}
