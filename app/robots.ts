import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Mirrors the original robots.txt rules (minus Wix-internal paths). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["*?lightbox=", "/api/"] },
      { userAgent: "PetalBot", disallow: "/" },
      { userAgent: ["dotbot", "AhrefsBot"], crawlDelay: 10 },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
