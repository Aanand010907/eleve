"use client";

import type { AnalyticsEventType } from "@/lib/cms/types";

/**
 * Privacy-conscious event tracker (no PII, no cookies).
 */
export function trackSiteEvent(
  eventType: AnalyticsEventType,
  pagePath?: string
): void {
  if (typeof window === "undefined") return;
  const path = pagePath || window.location.pathname || "/";
  const payload = JSON.stringify({ eventType, pagePath: path });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
      return;
    }
    void fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    });
  } catch {
    // Non-blocking analytics
  }
}
