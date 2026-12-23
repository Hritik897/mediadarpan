"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function getOrCreateVisitorId(): string {
  try {
    const key = "ip_visitor_id";
    let id = localStorage.getItem(key);
    if (!id) {
      id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "anon-visitor";
  }
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const startTimeRef = useRef<number>(Date.now());
  const lastPathRef = useRef<string>("");

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const visitorId = getOrCreateVisitorId();
    startTimeRef.current = Date.now();
    lastPathRef.current = pathname;

    // Record page view
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        visitorId,
        path: pathname,
        eventType: "page_view",
        referrer: document.referrer || "",
      }),
    }).catch(() => {});

    function sendEngagement() {
      const elapsedSec = Math.round((Date.now() - startTimeRef.current) / 1000);
      if (elapsedSec < 2 || !lastPathRef.current) return;

      const payload = JSON.stringify({
        visitorId,
        path: lastPathRef.current,
        eventType: "engagement",
        durationSeconds: elapsedSec,
      });

      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          "/api/analytics/track",
          new Blob([payload], { type: "application/json" })
        );
      } else {
        fetch("/api/analytics/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
      startTimeRef.current = Date.now();
    }

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        sendEngagement();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      sendEngagement();
    };
  }, [pathname]);

  return null;
}
