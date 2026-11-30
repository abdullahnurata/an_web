import type { Metadata } from "next";
import pages from "@/data/pages.json";
import { DEFAULT_OG_IMAGE, SITE_NAME, encodePath } from "./site";

export type PageKey = keyof typeof pages;

/** Metadata for a static page, copied from the original site's <head>. */
export function pageMetadata(key: PageKey): Metadata {
  const p = pages[key];
  const canonical = p.path === "/" ? "/" : encodePath(p.path);
  return {
    title: { absolute: p.title },
    description: p.description ?? undefined,
    alternates: { canonical },
    openGraph: {
      title: p.ogTitle ?? p.title,
      description: p.ogDescription ?? undefined,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: p.twitterTitle ?? p.title,
      description: p.twitterDescription ?? undefined,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function pageInfo(key: PageKey) {
  return pages[key];
}

export const allPageKeys = Object.keys(pages) as PageKey[];
