"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  FileDown,
  Pencil,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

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

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
}

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<ArticleRow[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "15",
        status,
        category,
      });
      if (search.trim()) params.set("search", search.trim());
      const res = await fetch(`/api/admin/articles?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Failed to load articles (${res.status})`);
      }
      const data = await res.json();
      setArticles(data.articles || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load articles");
    } finally {
      setLoading(false);
    }
  }, [page, search, status, category]);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  useEffect(() => {
    fetch("/api/admin/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []))
      .catch(() => {});
  }, []);

  async function handleBulk(action: "publish" | "draft" | "archive" | "delete") {
    if (selectedIds.length === 0) return;
    if (action === "delete" && !confirm(`Delete ${selectedIds.length} article(s)?`)) {
      return;
    }
    await fetch("/api/admin/articles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selectedIds, action }),
    });
    setSelectedIds([]);
    loadArticles();
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this article?")) return;
    await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    loadArticles();
  }

  async function handleDownloadPdf(art: ArticleRow) {
    setDownloadingId(art._id);
    try {
      const res = await fetch(`/api/admin/articles/${art._id}/pdf`);
      if (!res.ok) {
        alert("Failed to generate PDF.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${art.slug || "article"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingId(null);
    }
  }

  function toggleAll(checked: boolean) {
    setSelectedIds(checked ? articles.map((a) => a._id) : []);
  }

  return (
    <AdminShell
      title="Articles"
      subtitle="Manage, filter, publish, and export articles as print-ready PDFs"
      actions={
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition"
        >
          <Plus className="w-3.5 h-3.5" />
          New Article
        </Link>
      }
    >
      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search title, author, slug..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="pending_review">Pending Review</option>
          <option value="archived">Archived</option>
        </select>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Bulk action bar */}
      {error && (
        <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadArticles}
            className="text-xs font-semibold underline ml-3"
          >
            Retry
          </button>
        </div>
      )}
      {selectedIds.length > 0 && (
        <div className="mb-4 px-4 py-2.5 bg-slate-900 text-white rounded-xl flex items-center justify-between text-sm">
          <span>{selectedIds.length} selected</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleBulk("publish")}
              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 rounded text-xs font-medium"
            >
              Publish
            </button>
            <button
              type="button"
              onClick={() => handleBulk("draft")}
              className="px-2.5 py-1 bg-slate-700 hover:bg-slate-600 rounded text-xs font-medium"
            >
              Move to Draft
            </button>
            <button
              type="button"
              onClick={() => handleBulk("archive")}
              className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 rounded text-xs font-medium"
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() => handleBulk("delete")}
              className="px-2.5 py-1 bg-red-600 hover:bg-red-700 rounded text-xs font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
              <th className="p-3.5 w-10">
                <input
                  type="checkbox"
                  checked={
                    articles.length > 0 && selectedIds.length === articles.length
                  }
                  onChange={(e) => toggleAll(e.target.checked)}
                />
              </th>
              <th className="p-3.5">Title</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Author</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Date &amp; Time</th>
              <th className="p-3.5">Views</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loading && (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-500">
                  Loading articles...
                </td>
              </tr>
            )}
            {!loading && articles.length === 0 && (
              <tr>
                <td colSpan={8} className="p-8 text-center text-slate-500">
                  No articles found.
                </td>
              </tr>
            )}
            {!loading &&
              articles.map((art) => (
                <tr key={art._id} className="hover:bg-slate-50">
                  <td className="p-3.5">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(art._id)}
                      onChange={(e) =>
                        setSelectedIds((prev) =>
                          e.target.checked
                            ? [...prev, art._id]
                            : prev.filter((x) => x !== art._id)
                        )
                      }
                    />
                  </td>
                  <td className="p-3.5 max-w-md">
                    <Link
                      href={`/admin/articles/${art._id}`}
                      className="font-medium text-slate-900 hover:text-red-600 line-clamp-1"
                    >
                      {art.title}
                    </Link>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                      /{art.categorySlug}/{art.slug}
                    </p>
                  </td>
                  <td className="p-3.5 text-slate-600">{art.category}</td>
                  <td className="p-3.5 text-slate-600">{art.author}</td>
                  <td className="p-3.5">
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
                      const d = art.publishedDate ? new Date(art.publishedDate) : null;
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
                      <button
                        type="button"
                        onClick={() => handleDownloadPdf(art)}
                        disabled={downloadingId === art._id}
                        title="Download Article as PDF"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition disabled:opacity-50"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        {downloadingId === art._id ? "..." : "PDF"}
                      </button>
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
                        title="Edit"
                        className="p-1.5 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-blue-50"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(art._id)}
                        title="Delete"
                        className="p-1.5 text-slate-500 hover:text-red-600 rounded-lg hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
