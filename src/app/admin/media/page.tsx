"use client";

import React, { useEffect, useState } from "react";
import { Upload, Copy, Trash2, Check } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface MediaRow {
  _id: string;
  originalName: string;
  url: string;
  size: number;
  caption?: string;
}

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/admin/media");
    const data = await res.json();
    setMedia(data.media || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        await fetch("/api/admin/media", { method: "POST", body: fd });
      }
      await load();
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this media file?")) return;
    await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    load();
  }

  function copyUrl(item: MediaRow) {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item._id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <AdminShell
      title="Media Library"
      actions={
        <label className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3.5 py-2 rounded-lg cursor-pointer transition">
          <Upload className="w-4 h-4" />
          {uploading ? "Uploading..." : "Upload Images"}
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      }
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {media.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
          >
            <img
              src={item.url}
              alt={item.originalName}
              className="w-full h-36 object-cover bg-slate-100"
            />
            <div className="p-3 flex-1 flex flex-col justify-between gap-2">
              <p className="text-xs font-medium text-slate-800 truncate">
                {item.originalName}
              </p>
              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  onClick={() => copyUrl(item)}
                  className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  {copiedId === item._id ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      URL
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {media.length === 0 && (
          <div className="col-span-full p-12 text-center bg-white rounded-xl border border-slate-200 text-slate-500 text-sm">
            No uploaded media yet. Click &ldquo;Upload Images&rdquo; to add photos.
          </div>
        )}
      </div>
    </AdminShell>
  );
}
