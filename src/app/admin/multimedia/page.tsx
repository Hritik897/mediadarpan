"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface PollRow {
  _id: string;
  question: string;
  isActive: boolean;
  options: { id: string; label: string; votes: number }[];
}

interface VideoRow {
  _id: string;
  title: string;
  duration: string;
  publishedAt: string;
}

interface StoryRow {
  _id: string;
  title: string;
  photoCount: number;
  photographer: string;
  date: string;
}

export default function AdminMultimediaPage() {
  const [tab, setTab] = useState<"polls" | "videos" | "stories">("polls");
  const [polls, setPolls] = useState<PollRow[]>([]);
  const [videos, setVideos] = useState<VideoRow[]>([]);
  const [stories, setStories] = useState<StoryRow[]>([]);

  const [pollQ, setPollQ] = useState("");
  const [pollOpts, setPollOpts] = useState("Yes, No, Not sure");

  const [vidTitle, setVidTitle] = useState("");
  const [vidDuration, setVidDuration] = useState("04:15");
  const [vidUrl, setVidUrl] = useState("");

  const [storyTitle, setStoryTitle] = useState("");
  const [storyCount, setStoryCount] = useState(8);
  const [storyPhotog, setStoryPhotog] = useState("Post Photo");

  async function loadAll() {
    const [p, v, s] = await Promise.all([
      fetch("/api/admin/polls").then((r) => r.json()),
      fetch("/api/admin/videos").then((r) => r.json()),
      fetch("/api/admin/visual-stories").then((r) => r.json()),
    ]);
    setPolls(p.polls || []);
    setVideos(v.videos || []);
    setStories(s.stories || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function createPoll(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/polls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: pollQ,
        options: pollOpts
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      }),
    });
    setPollQ("");
    loadAll();
  }

  async function createVideo(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: vidTitle,
        duration: vidDuration,
        videoUrl: vidUrl,
      }),
    });
    setVidTitle("");
    setVidUrl("");
    loadAll();
  }

  async function createStory(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/visual-stories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: storyTitle,
        photoCount: storyCount,
        photographer: storyPhotog,
      }),
    });
    setStoryTitle("");
    loadAll();
  }

  return (
    <AdminShell title="Polls, Videos & Visual Stories">
      <div className="flex gap-2 mb-6">
        {(["polls", "videos", "stories"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
              tab === t
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t === "stories" ? "Visual Stories" : t}
          </button>
        ))}
      </div>

      {tab === "polls" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={createPoll}
            className="bg-white p-5 rounded-xl border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="font-semibold">Create Public Pulse Poll</h2>
            <input
              type="text"
              required
              placeholder="Poll question..."
              value={pollQ}
              onChange={(e) => setPollQ(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Options (comma separated)"
              value={pollOpts}
              onChange={(e) => setPollOpts(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-red-600 text-white py-2 rounded-lg text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Publish Poll
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {polls.map((poll) => (
              <div
                key={poll._id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{poll.question}</p>
                  <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-600">
                    {poll.options.map((o) => (
                      <span key={o.id} className="bg-slate-100 px-2 py-1 rounded">
                        {o.label}: <strong>{o.votes}</strong>
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/polls/${poll._id}`, {
                      method: "DELETE",
                    });
                    loadAll();
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "videos" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={createVideo}
            className="bg-white p-5 rounded-xl border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="font-semibold">Add Video</h2>
            <input
              type="text"
              required
              placeholder="Video title..."
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Duration (e.g. 04:15)"
              value={vidDuration}
              onChange={(e) => setVidDuration(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Video / Embed URL"
              value={vidUrl}
              onChange={(e) => setVidUrl(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-red-600 text-white py-2 rounded-lg text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Video
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {videos.map((v) => (
              <div
                key={v._id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-slate-900">{v.title}</p>
                  <p className="text-xs text-slate-500">
                    {v.duration} • {v.publishedAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/videos/${v._id}`, {
                      method: "DELETE",
                    });
                    loadAll();
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "stories" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={createStory}
            className="bg-white p-5 rounded-xl border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="font-semibold">Add Visual Story</h2>
            <input
              type="text"
              required
              placeholder="Story title..."
              value={storyTitle}
              onChange={(e) => setStoryTitle(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Photo count"
              value={storyCount}
              onChange={(e) => setStoryCount(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Photographer"
              value={storyPhotog}
              onChange={(e) => setStoryPhotog(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-red-600 text-white py-2 rounded-lg text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Visual Story
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {stories.map((s) => (
              <div
                key={s._id}
                className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium text-slate-900">{s.title}</p>
                  <p className="text-xs text-slate-500">
                    {s.photoCount} photos • {s.photographer} • {s.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/visual-stories/${s._id}`, {
                      method: "DELETE",
                    });
                    loadAll();
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
