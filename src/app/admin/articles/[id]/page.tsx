"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ArticleEditorForm,
  ArticleFormData,
} from "@/components/admin/ArticleEditorForm";
import { paragraphsToHtml } from "@/lib/slugify";

export default function EditArticlePage() {
  const params = useParams<{ id: string }>();
  const [initialData, setInitialData] = useState<Partial<ArticleFormData> | null>(
    null
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (!params?.id) return;
    fetch(`/api/admin/articles/${params.id}`)
      .then((r) => {
        if (!r.ok) throw new Error("Article not found");
        return r.json();
      })
      .then(({ article }) => {
        setInitialData({
          _id: article._id,
          title: article.title,
          slug: article.slug,
          categorySlug: article.categorySlug,
          subcategory: article.subcategory || "",
          excerpt: article.excerpt,
          author: article.author,
          authorRole: article.authorRole || "",
          location: article.location || "",
          image: article.image || "",
          imageCaption: article.imageCaption || "",
          imageCredit: article.imageCredit || "",
          contentHtml:
            article.contentHtml || paragraphsToHtml(article.body || []),
          tags: Array.isArray(article.tags) ? article.tags.join(", ") : "",
          status: article.status,
          isOpinion: Boolean(article.isOpinion),
          isFeatured: Boolean(article.isFeatured),
          metaTitle: article.seo?.metaTitle || "",
          metaDescription: article.seo?.metaDescription || "",
          metaKeywords: article.seo?.keywords || "",
        });
      })
      .catch((e) => setError(e.message));
  }, [params?.id]);

  return (
    <AdminShell title="Edit Article">
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}
      {!error && !initialData && (
        <div className="p-8 text-center text-slate-500 text-sm">
          Loading article...
        </div>
      )}
      {initialData && <ArticleEditorForm initialData={initialData} />}
    </AdminShell>
  );
}
