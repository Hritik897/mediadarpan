"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ArticleEditorForm } from "@/components/admin/ArticleEditorForm";

export default function NewArticlePage() {
  return (
    <AdminShell title="Create New Article">
      <ArticleEditorForm />
    </AdminShell>
  );
}
