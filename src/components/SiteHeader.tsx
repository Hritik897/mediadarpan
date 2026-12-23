"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Search,
  User,
  X,
  CloudSun,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import {
  DRAWER_GROUPS,
  TOP_NAV_LINKS,
  TRENDING_TOPICS,
} from "@/data/navigation";
import { getArticleUrl, searchArticles } from "@/data/articles";

export function SiteHeader() {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [readerUser, setReaderUser] = useState<{
    userId: string;
    name: string;
    email: string;
    role: string;
  } | null>(null);
  const [currentDate, setCurrentDate] = useState("");
  const [locationName, setLocationName] = useState("Kathmandu");
  const [temperature, setTemperature] = useState<string>("15.1°C");
  const [aqi, setAqi] = useState<number | null>(123);

  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );

    const tzCity = Intl.DateTimeFormat()
      .resolvedOptions()
      .timeZone?.split("/")
      .pop()
      ?.replace(/_/g, " ");
    if (tzCity) {
      setLocationName(tzCity);
    }

    async function fetchWeatherAndLocation() {
      try {
        let lat = 27.7172;
        let lon = 85.324;

        if (navigator.geolocation) {
          const pos = await new Promise<GeolocationPosition | null>((resolve) => {
            navigator.geolocation.getCurrentPosition(resolve, () => resolve(null), {
              timeout: 4000,
            });
          });
          if (pos) {
            lat = pos.coords.latitude;
            lon = pos.coords.longitude;
            try {
              const rev = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
              );
              if (rev.ok) {
                const revData = await rev.json();
                const city =
                  revData.address?.city ||
                  revData.address?.town ||
                  revData.address?.village ||
                  revData.address?.state;
                if (city) setLocationName(city);
              }
            } catch {
              // ignore reverse geocode error
            }
          }
        }

        const [wRes, aRes] = await Promise.all([
          fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
          ),
          fetch(
            `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`
          ),
        ]);
        if (wRes.ok) {
          const wData = await wRes.json();
          if (wData.current_weather?.temperature !== undefined) {
            setTemperature(`${wData.current_weather.temperature}°C`);
          }
        }
        if (aRes.ok) {
          const aData = await aRes.json();
          if (aData.current?.us_aqi !== undefined) {
            setAqi(Math.round(aData.current.us_aqi));
          }
        }
      } catch {
        // keep defaults
      }
    }

    fetchWeatherAndLocation();

    fetch("/api/reader/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) setReaderUser(data.user);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 95);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSubmenu = (label: string) => {
    setExpandedGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const instantMatches =
    searchQuery.trim().length > 1
      ? searchArticles(searchQuery).slice(0, 5)
      : [];

  return (
    <>
      {/* Sticky Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-[56px] bg-[#141414] text-white">
        <div className="kp-container h-full flex items-center justify-between relative">
          {/* Left: Hamburger + Primary Nav */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className="w-8 h-8 flex items-center justify-center text-white hover:text-[#d4d4d4] focus:outline-none -ml-1.5"
            >
              {drawerOpen ? (
                <X className="w-[22px] h-[22px]" strokeWidth={1.75} />
              ) : (
                <span className="flex flex-col justify-between w-[20px] h-[14px]">
                  <span className="block w-full h-[1.5px] bg-white" />
                  <span className="block w-full h-[1.5px] bg-white" />
                  <span className="block w-full h-[1.5px] bg-white" />
                </span>
              )}
            </button>

            <nav
              aria-label="Main navigation"
              className={`hidden lg:block ml-5 transition-opacity duration-200 ${scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
            >
              <ul className="flex items-center gap-[20px] xl:gap-[24px]">
                {TOP_NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-serif text-[14.5px] text-[#e5e5e5] hover:text-white transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Center: Fade-in Mini Logo on Scroll */}
          <Link
            href="/"
            aria-label="THE INTERNATIONAL POST Home"
            className={`absolute left-1/2 -translate-x-1/2 transition-opacity duration-200 ${scrolled
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
              }`}
          >
            <BrandLogo variant="light" size="navbar" />
          </Link>

          {/* Right: Account + Search Icons */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setAuthError("");
                setLoginOpen(true);
              }}
              aria-label="Account login"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#d4d4d4] transition-colors p-1"
            >
              <User className="w-[18px] h-[18px] fill-current" />
              {readerUser && (
                <span className="hidden sm:inline text-[12px] font-sans font-medium max-w-[110px] truncate">
                  {readerUser.name.split(" ")[0]}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              className="text-white hover:text-[#d4d4d4] transition-colors p-1"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Red Scroll Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-[3px] bg-[#D42620] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />

        {/* Slide-down Inline Search Bar */}
        {searchOpen && (
          <div className="bg-white border-b border-[#e2e2e2] shadow-md text-[#111111]">
            <div className="kp-container py-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2 max-w-[680px] mx-auto"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search THE INTERNATIONAL POST..."
                  autoFocus
                  className="flex-1 border border-[#cccccc] px-3 py-2 text-[14px] font-sans focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  className="bg-[#D42620] text-white px-5 py-2 text-[13px] font-sans font-semibold uppercase tracking-wide hover:bg-[#b51e19] transition-colors"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 text-[#666666] hover:text-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              {instantMatches.length > 0 && (
                <div className="max-w-[680px] mx-auto mt-2 border-t border-[#eeeeee] pt-2">
                  <p className="text-[11px] font-sans uppercase text-[#767676] mb-1">
                    Quick Results
                  </p>
                  <ul className="divide-y divide-[#f2f2f2]">
                    {instantMatches.map((a) => (
                      <li key={a.id} className="py-1.5">
                        <Link
                          href={getArticleUrl(a)}
                          onClick={() => setSearchOpen(false)}
                          className="text-[14px] font-serif text-[#111111] hover:text-[#D42620] flex items-center justify-between gap-3"
                        >
                          <span className="truncate">{a.title}</span>
                          <span className="text-[11px] font-sans uppercase text-[#D42620] shrink-0">
                            {a.category}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Slide-out Left Drawer Menu */}
      {drawerOpen && (
        <div
          className="fixed inset-0 top-[56px] z-40 bg-black/25"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-[262px] h-full bg-white border-r-[2px] border-black overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="py-2">
              {DRAWER_GROUPS.map((group, gIdx) => (
                <div
                  key={gIdx}
                  className={
                    gIdx > 0 ? "border-t border-[#e5e5e5] mt-2 pt-2" : ""
                  }
                >
                  <ul>
                    {group.map((item) => {
                      const hasChildren = Boolean(item.children?.length);
                      const isExpanded = Boolean(expandedGroups[item.label]);
                      return (
                        <li key={item.label}>
                          <div className="flex items-center justify-between px-5 py-[9px] hover:bg-[#f7f7f7]">
                            <Link
                              href={item.href}
                              onClick={() => setDrawerOpen(false)}
                              className="font-serif text-[14.5px] text-[#111111] hover:text-[#D42620] flex-1"
                            >
                              {item.label}
                            </Link>
                            {hasChildren && (
                              <button
                                type="button"
                                onClick={() => toggleSubmenu(item.label)}
                                aria-label={`Expand ${item.label}`}
                                className="p-1 text-[#111111] hover:text-[#D42620]"
                              >
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""
                                    }`}
                                />
                              </button>
                            )}
                          </div>
                          {hasChildren && isExpanded && (
                            <ul className="bg-[#fafafa] border-t border-b border-[#efefef] py-1">
                              {item.children!.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setDrawerOpen(false)}
                                    className="block pl-8 pr-5 py-[6px] font-serif text-[13.5px] text-[#444444] hover:text-[#D42620]"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Masthead Section */}
      <div className="pt-[56px] bg-white">
        <div className="kp-container pt-[18px] pb-[14px]">
          <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-3">
            {/* Date (Left) */}
            <div className="md:col-span-3 order-2 md:order-1 text-center md:text-left">
              <p className="font-serif text-[13px] text-[#666666] min-h-[18px]">
                {currentDate}
              </p>
            </div>

            {/* Masthead Logo + Tagline (Center) */}
            <div className="md:col-span-6 order-1 md:order-2 flex flex-col items-center justify-center text-center">
              <Link href="/" aria-label="THE INTERNATIONAL POST Home">
                <BrandLogo variant="dark" size="masthead" />
              </Link>
              <p className="mt-1 font-serif text-[13.5px] font-bold text-[#111111] tracking-[0.01em]">
                Without Fear or Favour
              </p>
            </div>

            {/* Weather & AQI (Right) */}
            <div className="md:col-span-3 order-3 flex flex-row md:flex-col items-center md:items-end justify-center md:justify-end gap-4 md:gap-1 text-right">
              <Link
                href="/weather"
                className="inline-flex items-center gap-1.5 font-serif text-[12.5px] text-[#555555] hover:text-[#D42620]"
              >
                <CloudSun className="w-[17px] h-[17px] text-[#d97706]" />
                <span>{temperature} {locationName}</span>
              </Link>
              <Link
                href="/airquality"
                className="font-serif text-[12.5px] text-[#555555] hover:text-[#D42620]"
              >
                Air Quality in {locationName}:{" "}
                <span className="font-bold text-[#FF9933]">{aqi ?? "—"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Trending Topics Bar */}
        <div className="kp-container">
          <div className="border-t border-b border-[#e2e2e2] py-[9px] flex items-center gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
            <span className="font-sans text-[12px] font-bold uppercase tracking-[0.03em] text-[#D42620] shrink-0">
              WHAT&apos;S NEWS :
            </span>
            {TRENDING_TOPICS.map((topic) => (
              <Link
                key={topic.label}
                href={topic.href}
                className="font-serif text-[14.5px] text-[#111111] hover:text-[#D42620] transition-colors shrink-0"
              >
                {topic.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Sign In Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="bg-white w-full max-w-[420px] border border-[#e2e2e2] p-6 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLoginOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-[#666666] hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-5">
              <p className="font-sans text-[11px] uppercase tracking-widest text-[#D42620] font-bold mb-1">
                Reader Account
              </p>
              <h3 className="font-serif text-[22px] font-bold text-black">
                {readerUser
                  ? `Welcome, ${readerUser.name}`
                  : authMode === "login"
                  ? "Sign in to THE INTERNATIONAL POST"
                  : "Create your Reader Account"}
              </h3>
            </div>
            {readerUser ? (
              <div className="text-center py-2 space-y-4">
                <div className="bg-[#f8f8f8] border border-[#e5e5e5] p-4 text-left space-y-1">
                  <p className="font-sans text-[13px] font-semibold text-black">
                    {readerUser.name}
                  </p>
                  <p className="font-sans text-[12px] text-[#555555]">
                    {readerUser.email}
                  </p>
                  <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-sans uppercase tracking-wider font-bold bg-[#141414] text-white">
                    {readerUser.role}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLoginOpen(false)}
                    className="flex-1 bg-black text-white px-4 py-2 text-[13px] font-sans uppercase tracking-wider hover:bg-[#333333] transition-colors"
                  >
                    Continue Reading
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/reader/auth/logout", { method: "POST" });
                      setReaderUser(null);
                      setLoginEmail("");
                      setLoginPassword("");
                      setLoginOpen(false);
                    }}
                    className="px-4 py-2 text-[13px] font-sans uppercase tracking-wider border border-[#cccccc] text-[#333333] hover:border-[#D42620] hover:text-[#D42620] transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex border-b border-[#e5e5e5] mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthError("");
                    }}
                    className={`flex-1 pb-2 text-[13px] font-sans font-semibold border-b-2 transition-colors ${
                      authMode === "login"
                        ? "border-[#D42620] text-black"
                        : "border-transparent text-[#777777] hover:text-black"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register");
                      setAuthError("");
                    }}
                    className={`flex-1 pb-2 text-[13px] font-sans font-semibold border-b-2 transition-colors ${
                      authMode === "register"
                        ? "border-[#D42620] text-black"
                        : "border-transparent text-[#777777] hover:text-black"
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                {authError && (
                  <div className="mb-3 p-2.5 bg-red-50 border border-red-200 text-red-700 text-[12px] font-sans">
                    {authError}
                  </div>
                )}

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setAuthError("");
                    setAuthLoading(true);
                    try {
                      const endpoint =
                        authMode === "login"
                          ? "/api/reader/auth/login"
                          : "/api/reader/auth/register";
                      const payload =
                        authMode === "login"
                          ? { email: loginEmail, password: loginPassword }
                          : {
                              name: registerName,
                              email: loginEmail,
                              password: loginPassword,
                            };
                      const res = await fetch(endpoint, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload),
                      });
                      const data = await res.json();
                      if (!res.ok) {
                        setAuthError(data.error || "Authentication failed.");
                        return;
                      }
                      setReaderUser(data.user);
                      setLoginPassword("");
                      setRegisterName("");
                      setLoginOpen(false);
                    } catch {
                      setAuthError("Network error. Please try again.");
                    } finally {
                      setAuthLoading(false);
                    }
                  }}
                  className="space-y-4"
                >
                  {authMode === "register" && (
                    <div>
                      <label className="block font-sans text-[12px] font-semibold text-[#333333] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full border border-[#cccccc] px-3 py-2 text-[14px] font-sans focus:outline-none focus:border-black"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block font-sans text-[12px] font-semibold text-[#333333] mb-1">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="reader@example.com"
                      className="w-full border border-[#cccccc] px-3 py-2 text-[14px] font-sans focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[12px] font-semibold text-[#333333] mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-[#cccccc] px-3 py-2 text-[14px] font-sans focus:outline-none focus:border-black"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full bg-[#141414] hover:bg-[#D42620] text-white py-2.5 text-[14px] font-serif font-semibold transition-colors disabled:opacity-50"
                  >
                    {authLoading
                      ? "Please wait..."
                      : authMode === "login"
                      ? "Sign In"
                      : "Create Account"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
