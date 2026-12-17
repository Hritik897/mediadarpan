import React from "react";
import { PageShell } from "@/components/PageShell";
import { CategoryFeedClient } from "@/components/CategoryFeedClient";
import {
  EPaperWidget,
  SidebarArticleList,
} from "@/components/widgets/SidebarWidgets";
import {
  EDITORS_PICKS_ARTICLES,
  getArticlesByCategory,
  MOST_READ_ARTICLES,
} from "@/data/articles";
import { CATEGORY_SUBCATEGORIES } from "@/data/navigation";

const CATEGORY_TITLES: Record<string, string> = {
  national: "NATIONAL",
  politics: "POLITICS",
  valley: "VALLEY",
  opinion: "OPINION",
  money: "MONEY",
  sports: "SPORTS",
  "art-culture": "CULTURE & LIFESTYLE",
  health: "HEALTH",
  food: "FOOD",
  travel: "TRAVEL",
  investigations: "INVESTIGATIONS",
  "climate-environment": "CLIMATE & ENVIRONMENT",
  world: "WORLD",
  "science-technology": "SCIENCE & TECHNOLOGY",
  features: "FEATURES",
  columns: "COLUMNS",
  editorial: "EDITORIAL",
  interviews: "INTERVIEWS",
  weather: "WEATHER",
  "nepali-diaspora": "NEPALI DIASPORA",
};

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ sub?: string }>;
}) {
  const { category } = await params;
  const { sub } = await searchParams;

  const slug = category.toLowerCase();
  const title =
    CATEGORY_TITLES[slug] || slug.replace(/-/g, " ").toUpperCase();
  const subcategories = CATEGORY_SUBCATEGORIES[slug] || [];
  const articles = getArticlesByCategory(slug);

  return (
    <PageShell>
      <section className="kp-container pt-[22px] pb-[20px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[32px] items-start">
          <div className="lg:col-span-8">
            <CategoryFeedClient
              categoryTitle={title}
              subcategories={subcategories}
              articles={articles}
              initialSub={sub || ""}
            />
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-[74px] space-y-[26px]">
            <SidebarArticleList
              title="MOST READ"
              articles={MOST_READ_ARTICLES}
            />
            <EPaperWidget />
            <SidebarArticleList
              title="EDITOR'S PICKS"
              articles={EDITORS_PICKS_ARTICLES}
            />
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
