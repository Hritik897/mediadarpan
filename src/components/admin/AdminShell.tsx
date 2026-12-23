"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Image as ImageIcon,
  Film,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Plus,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  Calendar,
  BarChart2,
  Activity,
  Megaphone,
} from "lucide-react";

interface SessionUser {
  userId: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "author";
}

interface SidebarCounts {
  totalArticles?: number;
  publishedArticles?: number;
  draftArticles?: number;
  pendingArticles?: number;
  totalCategories?: number;
  totalMedia?: number;
}

export function AdminShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [counts, setCounts] = useState<SidebarCounts>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [monthYear, setMonthYear] = useState("");

  useEffect(() => {
    setMonthYear(
      new Date().toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    );
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});

    fetch("/api/admin/stats")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.counts) setCounts(data.counts);
      })
      .catch(() => {});
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function handleGlobalSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = globalSearch.trim();
    router.push(q ? `/admin/articles?search=${encodeURIComponent(q)}` : "/admin/articles");
  }

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    {
      label: "Articles",
      href: "/admin/articles",
      icon: FileText,
      badge: counts.totalArticles,
      badgeTone: "bg-slate-100 text-slate-600",
    },
    {
      label: "Article Status",
      href: "/admin/article-status",
      icon: Activity,
      badge: counts.publishedArticles,
      badgeTone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Categories",
      href: "/admin/categories",
      icon: FolderTree,
      badge: counts.totalCategories,
      badgeTone: "bg-blue-50 text-blue-600",
    },
    {
      label: "Media Library",
      href: "/admin/media",
      icon: ImageIcon,
      badge: counts.totalMedia,
      badgeTone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Polls & Media",
      href: "/admin/multimedia",
      icon: Film,
      badge: counts.pendingArticles || undefined,
      badgeTone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Ads & Sponsors",
      href: "/admin/ads",
      icon: Megaphone,
    },
    {
      label: "Analytics & SEO",
      href: "/admin/analytics",
      icon: BarChart2,
    },
    {
      label: "Users & Roles",
      href: "/admin/users",
      icon: Users,
      adminOnly: true,
    },
  ];

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "CE";

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex font-sans antialiased">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* White SaaS Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-white border-r border-slate-200/80 flex flex-col transition-all duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-[72px]" : "w-60"}`}
      >
        {/* Brand Header */}
        <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200/70">
          <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
              IP
            </span>
            {!collapsed && (
              <>
                <span className="font-semibold text-[15px] text-slate-900 tracking-tight truncate">
                  PostCMS
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-100">
                  PRO
                </span>
              </>
            )}
          </Link>
          <button
            type="button"
            className="lg:hidden text-slate-400 hover:text-slate-700"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            if (item.adminOnly && user && user.role !== "admin") return null;
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                title={collapsed ? item.label : undefined}
                className={`flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-[13px] transition ${
                  isActive
                    ? "bg-blue-50/90 text-blue-600 font-semibold"
                    : "text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-blue-600" : "text-slate-400"
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>
                {!collapsed && item.badge !== undefined && (
                  <span
                    className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-full leading-none ${item.badgeTone}`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Utility Links */}
        <div className="p-3 border-t border-slate-200/70 space-y-1">
          <Link
            href="/"
            target="_blank"
            title={collapsed ? "View Public Site" : undefined}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
          >
            <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
            {!collapsed && <span>View Live Site</span>}
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? "Sign Out" : undefined}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition"
          >
            <LogOut className="w-4 h-4 text-slate-400 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="hidden lg:flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? "lg:pl-[72px]" : "lg:pl-60"
        }`}
      >
        {/* Top Utility Bar */}
        <header className="h-14 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50/70 font-medium text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                THE INTERNATIONAL POST
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {monthYear || "—"}
              </span>
            </div>
          </div>

          {/* Center Global Search */}
          <form
            onSubmit={handleGlobalSearch}
            className="flex-1 max-w-md hidden sm:block"
          >
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search articles, authors, or categories..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
            </div>
          </form>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/admin/articles"
              title="Notifications & Pending Reviews"
              className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
            >
              <Bell className="w-4 h-4" />
              {(counts.pendingArticles ?? 0) > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
              )}
            </Link>

            <Link
              href="/admin/articles/new"
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm transition"
            >
              <Plus className="w-3.5 h-3.5" />
              New Article
            </Link>

            <div
              title={user ? `${user.name} (${user.role})` : "Admin"}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-xs font-semibold flex items-center justify-center shadow-sm select-none"
            >
              {initials}
            </div>
          </div>
        </header>

        {/* Page Header + Body */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1400px] w-full mx-auto">
          {(title || actions) && (
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                {title && (
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {title}
                  </h1>
                )}
                {subtitle && (
                  <p className="text-[13px] text-slate-500 mt-0.5">{subtitle}</p>
                )}
              </div>
              {actions && <div className="flex items-center gap-2.5">{actions}</div>}
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
}
