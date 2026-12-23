"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Megaphone, Eye, EyeOff } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface AdRow {
  _id: string;
  title: string;
  placement: string;
  imageUrl: string;
  headline: string;
  subtext: string;
  ctaText: string;
  targetUrl: string;
  bgColor: string;
  isActive: boolean;
  displayOrder: number;
}

const PLACEMENTS = [
  { value: "homepage_leaderboard", label: "Homepage — Top Leaderboard" },
  { value: "homepage_mid", label: "Homepage — Mid Page Banner" },
  { value: "epaper_banner", label: "e-Paper — Broadsheet Banner" },
  { value: "epaper_sidebar", label: "e-Paper — Edit Page Sidebar" },
  { value: "category_banner", label: "Category Page — Banner" },
  { value: "article_inline", label: "Article Page — Inline Banner" },
];

export default function AdminAdsPage() {
  const [ads, setAds] = useState<AdRow[]>([]);
  const [title, setTitle] = useState("");
  const [placement, setPlacement] = useState("homepage_leaderboard");
  const [imageUrl, setImageUrl] = useState("");
  const [headline, setHeadline] = useState("");
  const [subtext, setSubtext] = useState("");
  const [ctaText, setCtaText] = useState("Learn More");
  const [targetUrl, setTargetUrl] = useState("/about/advertise");
  const [bgColor, setBgColor] = useState("#911118");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadAds() {
    const res = await fetch("/api/admin/ads");
    if (res.ok) {
      const data = await res.json();
      setAds(data.ads || []);
    }
  }

  useEffect(() => {
    loadAds();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/admin/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          placement,
          imageUrl,
          headline: headline || title,
          subtext,
          ctaText,
          targetUrl,
          bgColor,
          isActive: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create advertisement");
        return;
      }
      setTitle("");
      setImageUrl("");
      setHeadline("");
      setSubtext("");
      await loadAds();
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(ad: AdRow) {
    await fetch(`/api/admin/ads/${ad._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !ad.isActive }),
    });
    await loadAds();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this advertisement?")) return;
    await fetch(`/api/admin/ads/${id}`, { method: "DELETE" });
    await loadAds();
  }

  return (
    <AdminShell
      title="Ads & Sponsors"
      subtitle="Control advertisement placements across the homepage, categories, articles, and daily e-Paper"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={handleCreate}
          className="bg-white p-5 rounded-xl border border-slate-200 space-y-3.5 h-fit"
        >
          <div className="flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-red-600" />
            <h2 className="font-semibold text-slate-900">Create Advertisement</h2>
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 p-2 rounded">{error}</p>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Campaign Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Spring Tech Summit 2026"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Placement Slot
            </label>
            <select
              value={placement}
              onChange={(e) => setPlacement(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {PLACEMENTS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Banner Image URL (optional)
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or /uploads/..."
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Headline (used if no image or as alt)
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Advertise with THE INTERNATIONAL POST"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Subtext
            </label>
            <input
              type="text"
              value={subtext}
              onChange={(e) => setSubtext(e.target.value)}
              placeholder="Reach global readers across print & digital"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                CTA Button
              </label>
              <input
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Accent Color
              </label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-[38px] border border-slate-300 rounded-lg p-1 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Destination URL
            </label>
            <input
              type="text"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="/about/advertise or https://..."
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            {saving ? "Saving..." : "Publish Ad"}
          </button>
        </form>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                <th className="p-3.5">Campaign</th>
                <th className="p-3.5">Placement</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ads.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">
                    No custom ads created yet. Add one on the left to control ad
                    slots across the site &amp; e-Paper.
                  </td>
                </tr>
              )}
              {ads.map((ad) => (
                <tr key={ad._id} className="hover:bg-slate-50">
                  <td className="p-3.5">
                    <p className="font-semibold text-slate-900">{ad.title}</p>
                    <p className="text-xs text-slate-500 truncate max-w-xs">
                      {ad.imageUrl ? "Banner Image" : ad.headline} &rarr;{" "}
                      {ad.targetUrl}
                    </p>
                  </td>
                  <td className="p-3.5">
                    <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                      {PLACEMENTS.find((p) => p.value === ad.placement)?.label ||
                        ad.placement}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => toggleActive(ad)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        ad.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {ad.isActive ? (
                        <>
                          <Eye className="w-3.5 h-3.5" /> Active
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" /> Paused
                        </>
                      )}
                    </button>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(ad._id)}
                      className="p-1.5 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
