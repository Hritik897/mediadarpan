"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Eye,
  Clock,
  TrendingUp,
  FileDown,
  ExternalLink,
  Globe,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface AnalyticsData {
  summary: {
    uniqueVisitors: number;
    pageViews: number;
    trackedPageViews: number;
    avgEngagementSec: number;
    totalArticleViews: number;
  };
  dailyTrend: Array<{
    dayLabel: string;
    pageViews: number;
    visitors: number;
  }>;
  popularArticles: Array<{
    _id: string;
    title: string;
    slug: string;
    category: string;
    categorySlug: string;
    author: string;
    views: number;
    publishedAt: string;
    avgTimeSec: number;
  }>;
  categoryBreakdown: Array<{
    category: string;
    categorySlug: string;
    articleCount: number;
    totalViews: number;
  }>;
}

function formatDuration(seconds: number): string {
  if (!seconds) return "0s";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load analytics");
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  const maxDaily = Math.max(
    1,
    ...(data?.dailyTrend?.map((d) => d.pageViews) || [1])
  );
  const maxCatViews = Math.max(
    1,
    ...(data?.categoryBreakdown?.map((c) => c.totalViews) || [1])
  );

  return (
    <AdminShell
      title="Analytics & SEO"
      subtitle="Monitor visitors, page views, reader engagement, and top-performing articles"
      actions={
        <Link
          href="/sitemap.xml"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition"
        >
          <Globe className="w-3.5 h-3.5 text-blue-600" />
          View Sitemap.xml
        </Link>
      }
    >
      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Unique Visitors (30d)
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data?.summary.uniqueVisitors.toLocaleString() ?? "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Tracked via browser sessions
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Total Page Views
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data?.summary.pageViews.toLocaleString() ?? "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </span>
          </div>
          <p className="text-[11px] text-emerald-700 font-medium mt-3">
            {data?.summary.trackedPageViews.toLocaleString() ?? 0} live tracked
            hits
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Avg. Engagement Time
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {data ? formatDuration(data.summary.avgEngagementSec) : "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Active reading duration per visit
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Top Category
              </p>
              <p className="text-xl font-bold text-slate-900 mt-1 truncate">
                {data?.categoryBreakdown[0]?.category ?? "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            {data?.categoryBreakdown[0]?.totalViews.toLocaleString() ?? 0} total
            reads
          </p>
        </div>
      </div>

      {/* 7-Day Trend + Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/80 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <h2 className="text-[15px] font-semibold text-slate-900 mb-1">
            7-Day Traffic Trend
          </h2>
          <p className="text-xs text-slate-500 mb-5">
            Daily page views and unique visitors
          </p>

          {data && data.dailyTrend.length > 0 ? (
            <div className="flex items-end gap-3 h-44 pt-4">
              {data.dailyTrend.map((d) => {
                const heightPct = Math.max(8, Math.round((d.pageViews / maxDaily) * 100));
                return (
                  <div
                    key={d.dayLabel}
                    className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                  >
                    <span className="text-[11px] font-semibold text-slate-700">
                      {d.pageViews}
                    </span>
                    <div
                      className="w-full max-w-[42px] bg-blue-600 rounded-t-md transition-all"
                      style={{ height: `${heightPct}%` }}
                      title={`${d.dayLabel}: ${d.pageViews} views, ${d.visitors} visitors`}
                    />
                    <span className="text-[11px] text-slate-500 whitespace-nowrap">
                      {d.dayLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-44 flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">
              Browse the public site to record live visitor &amp; page view events.
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/80 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <h2 className="text-[15px] font-semibold text-slate-900 mb-1">
            Category Readership
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Total article views by section
          </p>

          <div className="space-y-3">
            {data?.categoryBreakdown.map((cat) => {
              const pct = Math.max(4, Math.round((cat.totalViews / maxCatViews) * 100));
              return (
                <div key={cat.categorySlug}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-slate-800">
                      {cat.category}{" "}
                      <span className="text-slate-400 font-normal">
                        ({cat.articleCount})
                      </span>
                    </span>
                    <span className="font-semibold text-slate-700">
                      {cat.totalViews.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Popular Articles Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-[15px] font-semibold text-slate-900">
            Popular Articles
          </h2>
          <p className="text-xs text-slate-500">
            Most-viewed stories ranked by readership and engagement
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-5">Rank</th>
                <th className="py-3 px-4">Article</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Views</th>
                <th className="py-3 px-4">Avg. Time</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {data?.popularArticles.map((art, idx) => (
                <tr key={art._id} className="hover:bg-slate-50/80">
                  <td className="py-3.5 px-5 font-bold text-slate-400">
                    #{idx + 1}
                  </td>
                  <td className="py-3.5 px-4 max-w-md">
                    <Link
                      href={`/admin/articles/${art._id}`}
                      className="font-semibold text-slate-900 hover:text-blue-600 line-clamp-1"
                    >
                      {art.title}
                    </Link>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {art.author} • {art.publishedAt}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                      {art.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {art.views.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {formatDuration(art.avgTimeSec)}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <a
                        href={`/api/admin/articles/${art._id}/pdf`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        PDF
                      </a>
                      <Link
                        href={`/${art.categorySlug}/${art.slug}`}
                        target="_blank"
                        className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
