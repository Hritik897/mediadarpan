import React from "react";
import Link from "next/link";
import { CategoryBlockData } from "@/types/news";

export function CategoryGridSection({
  categories,
}: {
  categories: CategoryBlockData[];
}) {
  return (
    <section className="kp-container">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[24px] gap-y-[32px]">
        {categories.map((cat) => (
          <div key={cat.slug} className="flex flex-col">
            <Link href={`/${cat.slug}`}>
              <h4 className="title--line__red">{cat.title}</h4>
            </Link>

            <div className="border border-[#e9e9e9] bg-white flex-1 flex flex-col">
              {/* Lead photo + headline */}
              <Link
                href={`/${cat.lead.categorySlug}/${cat.lead.slug}`}
                className="group block"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#efefef]">
                  <img
                    src={cat.lead.image}
                    alt={cat.lead.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <h5 className="font-serif font-bold text-[15.5px] leading-[1.35] text-black group-hover:text-[#D42620] p-[14px] transition-colors">
                  {cat.lead.title}
                </h5>
              </Link>

              {/* 4 plain headline links */}
              <ul className="divide-y divide-[#efefef] border-t border-[#efefef]">
                {cat.links.map((item, idx) => (
                  <li key={`${cat.slug}-${idx}`}>
                    <Link
                      href={`/${item.categorySlug}/${item.slug}`}
                      className="block px-[14px] py-[11px] font-serif text-[14.5px] leading-[1.38] text-[#222222] hover:text-[#D42620] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="border--double__default" />
    </section>
  );
}
