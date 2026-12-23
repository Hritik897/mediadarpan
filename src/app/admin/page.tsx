"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  Image as ImageIcon,
  Eye,
  FileDown,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Upload,
  BarChart3,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface StatsResponse {
  counts: {
    totalArticles: number;
    publishedArticles: number;
    draftArticles: number;
    pendingArticles: number;
    archivedArticles: number;
    totalCategories: number;
    totalMedia: number;
    totalUsers: number;
    totalPolls: number;
    totalVideos: number;
    totalVisualStories: number;
    totalViews: number;
  };
  recentArticles: Array<{
    _id: string;
    title: string;
    slug: string;
    category: string;
    categorySlug: string;
    status: string;
    author: string;
    updatedAtDisplay: string;
    views: number;
  }>;
  topArticles: Array<{
    _id: string;
    title: string;
    slug: string;
    category: string;
    views: number;
    publishedAt: string;
  }>;
}

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

export default function AdminDashboardPage() {
  const [data, setData] = useState<StatsResponse | null>(null);
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("Editor");
  const [calMonth, setCalMonth] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState(() => new Date().getDate());

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch stats");
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message));

    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.user?.name) setUserName(d.user.name.split(" ")[0]);
      })
      .catch(() => {});
  }, []);

  const counts = data?.counts;
  const publishRate = counts?.totalArticles
    ? Math.round((counts.publishedArticles / counts.totalArticles) * 100)
    : 0;

  const calendarCells = useMemo(() => {
    const year = calMonth.getFullYear();
    const month = calMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
    const offset = firstDay === 0 ? 6 : firstDay - 1; // Monday start
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const cells: { day: number; current: boolean }[] = [];
    for (let i = offset - 1; i >= 0; i--) {
      cells.push({ day: prevMonthDays - i, current: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, current: true });
    }
    while (cells.length % 7 !== 0) {
      cells.push({
        day: cells.length - (offset + daysInMonth) + 1,
        current: false,
      });
    }
    return cells;
  }, [calMonth]);

  const monthLabel = calMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <AdminShell
      title="Editorial Dashboard"
      subtitle={`Welcome back, ${userName}. Here's what's happening in your newsroom today.`}
      actions={
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <p className="text-[11px] font-medium text-slate-500">
                Publish Rate
              </p>
              <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${publishRate}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-bold text-slate-800">
              {publishRate}%
            </span>
          </div>

          <Link
            href="/admin/articles"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition"
          >
            <FileDown className="w-3.5 h-3.5 text-slate-500" />
            Export PDF
          </Link>
        </div>
      }
    >
      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Section Micro-label */}
      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 mb-3">
        Key Performance Metrics
      </p>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {/* Card 1 */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Total Articles
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {counts?.totalArticles ?? "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4 text-[11px] font-medium">
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700">
              {counts?.publishedArticles ?? 0} published
            </span>
            <span className="text-slate-500">
              {counts?.draftArticles ?? 0} drafts
            </span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Editorial Queue
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {counts !== undefined
                  ? counts.pendingArticles + counts.draftArticles
                  : "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4 text-[11px] font-medium">
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700">
              {counts?.pendingArticles ?? 0} pending
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
              {counts?.archivedArticles ?? 0} archived
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Media &amp; Sections
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {counts?.totalMedia ?? "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <ImageIcon className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4 text-[11px] font-medium">
            <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700">
              {counts?.totalCategories ?? 0} categories
            </span>
            <span className="text-slate-500">
              {counts?.totalVideos ?? 0} videos
            </span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Total Readership
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {counts?.totalViews !== undefined
                  ? counts.totalViews.toLocaleString()
                  : "—"}
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Eye className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-center gap-2 mt-4 text-[11px] font-medium">
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
              Active
            </span>
            <span className="text-slate-500">
              {counts?.totalPolls ?? 0} polls live
            </span>
          </div>
        </div>
      </div>

      {/* Main 12-Col Grid: 8 Left + 4 Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 space-y-6">
          {/* Editorial Pipeline Table */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-900">
                  Editorial Pipeline
                </h2>
                <p className="text-xs text-slate-500">
                  Track article status, categories, and export print-ready PDFs
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/admin/articles"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition"
                >
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  Filter
                </Link>
                <Link
                  href="/admin/articles/new"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Article
                </Link>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-5">Article</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Views</th>
                    <th className="py-3 px-5 text-right">PDF</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[13px]">
                  {data?.recentArticles?.map((art) => (
                    <tr
                      key={art._id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 px-5 max-w-xs">
                        <Link
                          href={`/admin/articles/${art._id}`}
                          className="font-semibold text-slate-900 hover:text-blue-600 line-clamp-1"
                        >
                          {art.title}
                        </Link>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {art.author} • {art.updatedAtDisplay}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 capitalize">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              art.status === "published"
                                ? "bg-emerald-500"
                                : art.status === "pending_review"
                                ? "bg-amber-500"
                                : "bg-slate-400"
                            }`}
                          />
                          {art.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700">
                          {art.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                        {(art.views || 0).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <a
                          href={`/api/admin/articles/${art._id}/pdf`}
                          title="Download Article PDF"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                  {data && data.recentArticles.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 text-center text-sm text-slate-500"
                      >
                        No articles yet. Click &ldquo;Add Article&rdquo; or run{" "}
                        <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                          npm run seed
                        </code>
                        .
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Activity / Top Performing */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-semibold text-slate-900">
                Top Performing Stories
              </h2>
              <Link
                href="/admin/articles"
                className="text-xs font-medium text-blue-600 hover:underline"
              >
                See all
              </Link>
            </div>

            <div className="space-y-3">
              {data?.topArticles?.slice(0, 3).map((art, idx) => (
                <div
                  key={art._id}
                  className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        idx === 0
                          ? "bg-blue-50 text-blue-600"
                          : idx === 1
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/admin/articles/${art._id}`}
                        className="text-sm font-semibold text-slate-900 hover:text-blue-600 line-clamp-1"
                      >
                        {art.title}
                      </Link>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {art.views.toLocaleString()} total views • Published{" "}
                        {art.publishedAt}
                      </p>
                      <span className="inline-block mt-2 px-2 py-0.5 rounded bg-slate-100 text-[11px] font-medium text-slate-600">
                        {art.category}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`/api/admin/articles/${art._id}/pdf`}
                    className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition shrink-0"
                    title="Download PDF"
                  >
                    <FileDown className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Calendar & Quick Actions */}
        <div className="lg:col-span-4 space-y-6">
          {/* Calendar Card */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Calendar
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const now = new Date();
                      setCalMonth(now);
                      setSelectedDay(now.getDate());
                    }}
                    className="text-xs font-medium text-blue-600 hover:underline"
                  >
                    Today
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{monthLabel}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setCalMonth(
                      new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1)
                    )
                  }
                  className="p-1 rounded-md text-slate-500 hover:bg-slate-100"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCalMonth(
                      new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1)
                    )
                  }
                  className="p-1 rounded-md text-slate-500 hover:bg-slate-100"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 text-center text-[11px] font-medium text-slate-400 mb-2">
              {WEEKDAYS.map((d, i) => (
                <div key={i} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
              {calendarCells.map((cell, idx) => {
                const isSelected = cell.current && cell.day === selectedDay;
                const isToday =
                  cell.current &&
                  cell.day === new Date().getDate() &&
                  calMonth.getMonth() === new Date().getMonth() &&
                  calMonth.getFullYear() === new Date().getFullYear();
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => cell.current && setSelectedDay(cell.day)}
                    className={`relative h-8 w-8 mx-auto rounded-lg flex items-center justify-center font-medium transition ${
                      !cell.current
                        ? "text-slate-300 cursor-default"
                        : isSelected
                        ? "bg-blue-600 text-white font-semibold shadow-sm"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {cell.day}
                    {isToday && !isSelected && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Upcoming / Editorial Desk */}
            <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
              <p className="text-xs font-semibold text-slate-800">
                Editorial Desk
              </p>

              <Link
                href="/admin/articles/new"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition"
              >
                <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800">
                    Compose Breaking Story
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Rich text editor &amp; SEO
                  </p>
                </div>
              </Link>

              <Link
                href="/admin/media"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition"
              >
                <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Upload className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800">
                    Upload Press Photos
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Manage media library
                  </p>
                </div>
              </Link>

              <Link
                href="/admin/multimedia"
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition"
              >
                <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800">
                    Manage Public Pulse Polls
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Polls, videos &amp; visual stories
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
