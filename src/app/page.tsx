import React from "react";
import { PageShell } from "@/components/PageShell";
import { HeroSection } from "@/components/home/HeroSection";
import { LeaderboardAdBand } from "@/components/home/LeaderboardAdBand";
import { AdSlot } from "@/components/AdSlot";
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
  HERO_CAROUSEL_ARTICLES,
  HERO_LEFT_ARTICLES,
  HERO_SECONDARY_ARTICLE,
  LATEST_UPDATES_ARTICLES,
  OPINION_ARTICLES,
} from "@/data/articles";
import {
  getActiveAdsByPlacement,
  getActivePoll,
  getEditorsPicks,
  getMostReadArticles,
  getPublishedArticles,
  getPublishedArticlesByCategory,
  getPublishedVideos,
  getPublishedVisualStories,
} from "@/lib/queries/cms";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    publishedArticles,
    poll,
    mostReadArticles,
    editorsPicksArticles,
    videos,
    visualStories,
    culturePool,
    diasporaPool,
    opinionPool,
    leaderboardAds,
    midAds,
  ] = await Promise.all([
    getPublishedArticles(30),
    getActivePoll(),
    getMostReadArticles(5),
    getEditorsPicks(5),
    getPublishedVideos(4),
    getPublishedVisualStories(4),
    getPublishedArticlesByCategory("art-culture"),
    getPublishedArticlesByCategory("nepali-diaspora"),
    getPublishedArticlesByCategory("opinion"),
    getActiveAdsByPlacement("homepage_leaderboard"),
    getActiveAdsByPlacement("homepage_mid"),
  ]);

  const nonOpinion = publishedArticles.filter(
    (a) => !a.isOpinion && a.categorySlug !== "opinion"
  );

  const heroLeft =
    nonOpinion.length >= 3 ? nonOpinion.slice(0, 3) : HERO_LEFT_ARTICLES;
  const featured = nonOpinion.filter((a) => a.isFeatured);
  const heroCarousel =
    featured.length >= 2
      ? featured.slice(0, 4)
      : nonOpinion.length >= 6
      ? nonOpinion.slice(3, 6)
      : HERO_CAROUSEL_ARTICLES;
  const heroSecondary = nonOpinion[6] || HERO_SECONDARY_ARTICLE;
  const opinionArticles =
    opinionPool.length >= 3
      ? opinionPool.slice(0, 5)
      : OPINION_ARTICLES;
  const latestArticles =
    publishedArticles.length > 0
      ? publishedArticles.slice(0, 8)
      : LATEST_UPDATES_ARTICLES;

  const cultureMain = culturePool[0] || CULTURE_MAIN_ARTICLE;
  const cultureMid =
    culturePool.length >= 3 ? culturePool.slice(1, 3) : CULTURE_MID_ARTICLES;
  const cultureRight =
    culturePool.length >= 5 ? culturePool.slice(3, 5) : CULTURE_RIGHT_ARTICLES;

  const diasporaMain = diasporaPool[0] || DIASPORA_MAIN_ARTICLE;
  const diasporaMid =
    diasporaPool.length >= 3 ? diasporaPool.slice(1, 3) : DIASPORA_MID_ARTICLES;
  const diasporaRight =
    diasporaPool.length >= 5
      ? diasporaPool.slice(3, 5)
      : DIASPORA_RIGHT_ARTICLES;

  return (
    <PageShell>
      {/* 1. Hero 3-Column Grid (4 / 5 / 3) */}
      <HeroSection
        leftArticles={heroLeft}
        carouselArticles={heroCarousel}
        secondaryCenterArticle={heroSecondary}
        opinionArticles={opinionArticles}
      />

      {/* 2. Full-Width Leaderboard Ad Band */}
      <LeaderboardAdBand ad={leaderboardAds[0] || null} />

      {/* 3. Visual Stories (4-col grid) */}
      <VisualStoriesSection stories={visualStories} />

      {/* 4. Latest Updates (8 cols) + Sticky Sidebar (4 cols) */}
      <LatestAndSidebarSection
        latestArticles={latestArticles}
        poll={poll}
        mostReadArticles={mostReadArticles}
        editorsPicksArticles={editorsPicksArticles}
      />

      {midAds[0] && (
        <div className="kp-container">
          <AdSlot ad={midAds[0]} variant="banner" />
        </div>
      )}

      {/* 5. Videos (4-col grid) */}
      <VideosSection videos={videos} />

      {/* 6. Culture & Arts (6 / 3 / 3 Feature Block) */}
      <FeatureTripleSection
        title="CULTURE & ARTS"
        href="/art-culture"
        mainArticle={cultureMain}
        middleArticles={cultureMid}
        rightArticles={cultureRight}
        showBottomDivider
      />

      {/* 7. 4x4 Category Grid (16 categories) */}
      <CategoryGridSection categories={CATEGORY_GRID_4X4} />

      {/* 8. Nepali Diaspora (6 / 3 / 3 Feature Block) */}
      <FeatureTripleSection
        title="NEPALI DIASPORA"
        href="/nepali-diaspora"
        mainArticle={diasporaMain}
        middleArticles={diasporaMid}
        rightArticles={diasporaRight}
        showBottomDivider={false}
      />
    </PageShell>
  );
}
