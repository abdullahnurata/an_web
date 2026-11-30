"use client";

import { useEffect } from "react";

/**
 * Registers a view of a post once per browser session. Counts are kept in the background only;
 * the view, comment and like counters are not shown on the site.
 */
export function ViewBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `an-viewed:${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {}
    fetch("/api/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, action: "view" }),
      keepalive: true,
    }).catch(() => {});
  }, [slug]);
  return null;
}
