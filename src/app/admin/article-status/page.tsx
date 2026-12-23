"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  Search,
  ExternalLink,
  Pencil,
  CheckCircle2,
  Clock,
  FileText,
  Archive,
  Terminal,
  Play,
  CalendarClock,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface SyncStatusResponse {
  counts: {
    totalArticles: number;
    publishedArticles: number;
    draftArticles: number;
    pendingArticles: number;
    archivedArticles: number;
    todayArticles: number;
  };
  lastSyncLine: string | null;
  recentLogs: string[];
}

interface ArticleRow {
  _id: string;
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  author: string;
  status: string;
  publishedAt: string;
  publishedDate?: string;
  updatedAtDisplay?: string;
  views: number;
}

const STATUS_TABS = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "pending_review", label: "Pending Review" },
  { key: "draft", label: "Draft" },
  { key: "archived", label: "Archived" },
];

export default function AdminArticleStatusPage() {
  const [syncData, setSyncData] = useState<SyncStatusResponse | null>(null);
  const [articles, setArticles] = useState<ArticleRow[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalMatching, setTotalMatching] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [runningJob, setRunningJob] = useState(false);
  const [jobMessage, setJobMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "15",
        status: statusFilter,
      });
      if (search.trim()) params.set("search", search.trim());

      const [statusRes, articlesRes] = await Promise.all([
        fetch("/api/admin/sync-status"),
        fetch(`/api/admin/articles?${params.toString()}`),
      ]);

      if (statusRes.ok) {
        setSyncData(await statusRes.json());
      }
      if (articlesRes.ok) {
        const data = await articlesRes.json();
        setArticles(data.articles || []);
        setTotalPages(data.pagination?.totalPages || 1);
        setTotalMatching(data.pagination?.total || 0);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  function handleRefresh() {
    setRefreshing(true);
    loadAll();
  }

  async function handleRunJobNow() {
    setRunningJob(true);
    setJobMessage(null);
    try {
      const res = await fetch("/api/admin/sync-run", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Failed (${res.status})`);
      }
      setJobMessage({
        type: "success",
        text: data.summary || "News sync job completed.",
      });
      await loadAll();
    } catch (err) {
      setJobMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to run sync job.",
      });
    } finally {
      setRunningJob(false);
    }
  }

  const counts = syncData?.counts;

  return (
    <AdminShell
      title="Article Status & List"
      subtitle="Monitor article counts, nightly sync logs, and browse all articles by status"
      actions={
        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-sm transition disabled:opacity-50"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      }
    >
      {/* Status Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setStatusFilter("all");
            setPage(1);
          }}
          className={`text-left bg-white rounded-xl border p-4 transition ${
            statusFilter === "all"
              ? "border-blue-500 ring-2 ring-blue-500/15"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total</span>
            <FileText className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {counts?.totalArticles ?? "—"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter("published");
            setPage(1);
          }}
          className={`text-left bg-white rounded-xl border p-4 transition ${
            statusFilter === "published"
              ? "border-emerald-500 ring-2 ring-emerald-500/15"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Published</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {counts?.publishedArticles ?? "—"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter("pending_review");
            setPage(1);
          }}
          className={`text-left bg-white rounded-xl border p-4 transition ${
            statusFilter === "pending_review"
              ? "border-amber-500 ring-2 ring-amber-500/15"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Pending</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {counts?.pendingArticles ?? "—"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter("draft");
            setPage(1);
          }}
          className={`text-left bg-white rounded-xl border p-4 transition ${
            statusFilter === "draft"
              ? "border-slate-500 ring-2 ring-slate-500/15"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Drafts</span>
            <Pencil className="w-4 h-4 text-slate-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {counts?.draftArticles ?? "—"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setStatusFilter("archived");
            setPage(1);
          }}
          className={`text-left bg-white rounded-xl border p-4 transition ${
            statusFilter === "archived"
              ? "border-rose-500 ring-2 ring-rose-500/15"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Archived</span>
            <Archive className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {counts?.archivedArticles ?? "—"}
          </p>
        </button>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Added Today</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            {counts?.todayArticles ?? "—"}
          </p>
        </div>
      </div>

      {/* Nightly Sync Job Options & Log */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-900">
              News Sync Job
            </h2>
          </div>
          {syncData?.lastSyncLine && (
            <span className="text-xs font-mono bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md border border-emerald-200">
              {syncData.lastSyncLine}
            </span>
          )}
        </div>

        {/* Two Job Run Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <CalendarClock className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Option 1: Fixed Daily Schedule
                </p>
                <p className="text-[11px] text-slate-500">
                  Runs automatically every day at 2:00 AM
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
              2:00 AM Daily
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Play className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Option 2: Run On Demand
                </p>
                <p className="text-[11px] text-slate-500">
                  Fetch &amp; publish RSS news whenever you want
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRunJobNow}
              disabled={runningJob}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50 shrink-0"
            >
              <Play className="w-3.5 h-3.5" />
              {runningJob ? "Running..." : "Run Now"}
            </button>
          </div>
        </div>

        {jobMessage && (
          <div
            className={`mb-3 px-3 py-2 rounded-lg text-xs font-medium border ${
              jobMessage.type === "success"
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}
          >
            {jobMessage.text}
          </div>
        )}

        {syncData?.recentLogs && syncData.recentLogs.length > 0 ? (
          <div className="bg-slate-950 text-slate-200 rounded-lg p-3 font-mono text-xs max-h-36 overflow-y-auto space-y-1">
            {syncData.recentLogs.map((line, i) => (
              <div key={i} className="truncate">
                {line}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500">No nightly sync logs found yet.</p>
        )}
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setStatusFilter(tab.key);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                statusFilter === tab.key
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px] flex-1 sm:flex-initial">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search title, author, slug..."
            className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Articles List Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <div className="px-4 py-2.5 border-b border-slate-100 text-xs text-slate-500 flex items-center justify-between">
          <span>
            Showing <strong className="text-slate-700">{articles.length}</strong>{" "}
            of <strong className="text-slate-700">{totalMatching}</strong>{" "}
            article(s)
          </span>
          <Link
            href="/admin/articles"
            className="text-blue-600 font-medium hover:underline"
          >
            Manage in Articles &rarr;
          </Link>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
              <th className="p-3.5">Title</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Author</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Date &amp; Time</th>
              <th className="p-3.5">Views</th>
              <th className="p-3.5 text-right">Links</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loading && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-500">
                  Loading articles...
                </td>
              </tr>
            )}
            {!loading && articles.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-500">
                  No articles match the selected filter.
                </td>
              </tr>
            )}
            {!loading &&
              articles.map((art) => (
                <tr key={art._id} className="hover:bg-slate-50">
                  <td className="p-3.5 max-w-md">
                    <Link
                      href={`/admin/articles/${art._id}`}
                      className="font-medium text-slate-900 hover:text-blue-600 line-clamp-1"
                    >
                      {art.title}
                    </Link>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                      /{art.categorySlug}/{art.slug}
                    </p>
                  </td>
                  <td className="p-3.5 text-slate-600">{art.category}</td>
                  <td className="p-3.5 text-slate-600">{art.author}</td>
                  <td className="p-3.5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 capitalize">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          art.status === "published"
                            ? "bg-emerald-500"
                            : art.status === "draft"
                            ? "bg-slate-400"
                            : art.status === "pending_review"
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                      />
                      {art.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-600 whitespace-nowrap">
                    {(() => {
                      const d = art.publishedDate
                        ? new Date(art.publishedDate)
                        : null;
                      if (d && !Number.isNaN(d.getTime())) {
                        return (
                          <div>
                            <div className="text-xs font-medium text-slate-700">
                              {d.toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {d.toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        );
                      }
                      return (
                        <span className="text-xs text-slate-600">
                          {art.updatedAtDisplay || art.publishedAt || "—"}
                        </span>
                      );
                    })()}
                  </td>
                  <td className="p-3.5 text-slate-600">
                    {(art.views || 0).toLocaleString()}
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/${art.categorySlug}/${art.slug}`}
                        target="_blank"
                        title="View on public site"
                        className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/admin/articles/${art._id}`}
                        title="Edit article"
                        className="p-1.5 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-blue-50"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg bg-white disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 border border-slate-300 rounded-lg bg-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
