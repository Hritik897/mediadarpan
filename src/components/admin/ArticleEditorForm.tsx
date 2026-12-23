"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Send, FileDown, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { countWordsFromHtml } from "@/lib/slugify";
import { RichTextEditor } from "./RichTextEditor";
import { slugify } from "@/lib/slugify";

interface CategoryOption {
  _id: string;
  name: string;
  slug: string;
  subcategories: string[];
}

export interface ArticleFormData {
  _id?: string;
  title: string;
  slug: string;
  categorySlug: string;
  subcategory: string;
  excerpt: string;
  author: string;
  authorRole: string;
  location: string;
  image: string;
  imageCaption: string;
  imageCredit: string;
  contentHtml: string;
  tags: string;
  status: "draft" | "pending_review" | "published" | "archived";
  isOpinion: boolean;
  isFeatured: boolean;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export function ArticleEditorForm({
  initialData,
}: {
  initialData?: Partial<ArticleFormData>;
}) {
  const router = useRouter();
  const isEdit = Boolean(initialData?._id);

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [form, setForm] = useState<ArticleFormData>({
    _id: initialData?._id,
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    categorySlug: initialData?.categorySlug || "national",
    subcategory: initialData?.subcategory || "",
    excerpt: initialData?.excerpt || "",
    author: initialData?.author || "",
    authorRole: initialData?.authorRole || "Staff Correspondent",
    location: initialData?.location || "Kathmandu",
    image: initialData?.image || "/images/articles/dummyimg.jpg",
    imageCaption: initialData?.imageCaption || "",
    imageCredit: initialData?.imageCredit || "",
    contentHtml: initialData?.contentHtml || "<p></p>",
    tags: initialData?.tags || "",
    status: initialData?.status || "draft",
    isOpinion: initialData?.isOpinion ?? false,
    isFeatured: initialData?.isFeatured ?? false,
    metaTitle: initialData?.metaTitle || "",
    metaDescription: initialData?.metaDescription || "",
    metaKeywords: initialData?.metaKeywords || "",
  });

  useEffect(() => {
    fetch("/api/admin/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []))
      .catch(() => {});

    if (!isEdit && !initialData?.location) {
      const tzCity = Intl.DateTimeFormat()
        .resolvedOptions()
        .timeZone?.split("/")
        .pop()
        ?.replace(/_/g, " ");
      if (tzCity) {
        setForm((prev) => ({ ...prev, location: tzCity }));
      }
    }
  }, [isEdit, initialData?.location]);

  async function saveArticle(overrideStatus?: ArticleFormData["status"]) {
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const payload = {
        ...form,
        status: overrideStatus || form.status,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        seo: {
          metaTitle: form.metaTitle || form.title,
          metaDescription: form.metaDescription || form.excerpt,
          keywords: form.metaKeywords || form.tags,
          ogImage: form.image,
        },
      };

      const url = isEdit
        ? `/api/admin/articles/${form._id}`
        : "/api/admin/articles";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save article");
        return;
      }

      setNotice("Article saved successfully.");
      if (!isEdit && data.article?._id) {
        router.push(`/admin/articles/${data.article._id}`);
      } else {
        setForm((prev) => ({
          ...prev,
          status: data.article.status,
          slug: data.article.slug,
        }));
      }
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDownloadPdf() {
    if (!form._id) return;
    setDownloadingPdf(true);
    try {
      const res = await fetch(`/api/admin/articles/${form._id}/pdf`);
      if (!res.ok) {
        setError("Failed to generate PDF.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${form.slug || "article"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingPdf(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/media", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.media?.url) {
      setForm((prev) => ({ ...prev, image: data.media.url }));
    }
  }

  const selectedCat = categories.find((c) => c.slug === form.categorySlug);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <Link
          href="/admin/articles"
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {isEdit && (
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 disabled:opacity-50 transition"
            >
              <FileDown className="w-3.5 h-3.5" />
              {downloadingPdf ? "Generating PDF..." : "Download PDF"}
            </button>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => saveArticle("draft")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 transition"
          >
            <Save className="w-3.5 h-3.5" />
            Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => saveArticle("published")}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm disabled:opacity-50 transition"
          >
            <Send className="w-3.5 h-3.5" />
            {saving ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}
      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content column */}
        <div className="lg:col-span-2 space-y-5 bg-white p-5 rounded-xl border border-slate-200">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Headline
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => {
                const title = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  title,
                  slug: isEdit ? prev.slug : slugify(title),
                }));
              }}
              placeholder="Enter article headline..."
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-base font-semibold focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              URL Slug
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
              }
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm text-slate-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Excerpt / Standfirst
            </label>
            <textarea
              rows={3}
              value={form.excerpt}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, excerpt: e.target.value }))
              }
              placeholder="Brief summary shown on homepage and article header..."
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700">
                Article Body
              </label>
              {(() => {
                const words = countWordsFromHtml(form.contentHtml);
                const ok = words > 300;
                return (
                  <span
                    className={`text-xs font-medium ${
                      ok ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    {words} words {ok ? "(300+ met)" : "(min 301 words to publish)"}
                  </span>
                );
              })()}
            </div>
            <RichTextEditor
              value={form.contentHtml}
              onChange={(html) =>
                setForm((prev) => ({ ...prev, contentHtml: html }))
              }
            />
          </div>
        </div>

        {/* Sidebar metadata */}
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
            <h3 className="font-semibold text-slate-900">Publishing</h3>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    status: e.target.value as ArticleFormData["status"],
                  }))
                }
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
              >
                <option value="draft">Draft</option>
                <option value="pending_review">Pending Review</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Category
              </label>
              <select
                value={form.categorySlug}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    categorySlug: e.target.value,
                    subcategory: "",
                  }))
                }
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
                {categories.length === 0 && (
                  <option value="national">National</option>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Subcategory
              </label>
              <input
                type="text"
                list="subcategories-list"
                value={form.subcategory}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subcategory: e.target.value }))
                }
                placeholder="Optional subcategory"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
              <datalist id="subcategories-list">
                {selectedCat?.subcategories?.map((sub) => (
                  <option key={sub} value={sub} />
                ))}
              </datalist>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, isFeatured: e.target.checked }))
                  }
                />
                Featured
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.isOpinion}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, isOpinion: e.target.checked }))
                  }
                />
                Opinion
              </label>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
            <h3 className="font-semibold text-slate-900">Author & Location</h3>
            <input
              type="text"
              placeholder="Author Name"
              value={form.author}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, author: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Author Role (e.g. Senior Correspondent)"
              value={form.authorRole}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, authorRole: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Dateline / Location"
              value={form.location}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, location: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Tags (comma separated)"
              value={form.tags}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, tags: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
            <h3 className="font-semibold text-slate-900">Featured Image</h3>
            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                className="w-full h-36 object-cover rounded-lg border border-slate-200"
              />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
            />
            <input
              type="text"
              placeholder="Or paste image URL"
              value={form.image}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, image: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Image Caption"
              value={form.imageCaption}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, imageCaption: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Photo Credit (e.g. Post Photo)"
              value={form.imageCredit}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, imageCredit: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
            <h3 className="font-semibold text-slate-900">SEO Settings</h3>
            <input
              type="text"
              placeholder="Meta Title (optional)"
              value={form.metaTitle}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, metaTitle: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Meta Description (optional)"
              value={form.metaDescription}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  metaDescription: e.target.value,
                }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="SEO Keywords (comma separated)"
              value={form.metaKeywords}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, metaKeywords: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
