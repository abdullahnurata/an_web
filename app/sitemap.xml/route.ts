import { sitemapIndex, xml } from "@/lib/sitemap";

export function GET() {
  return xml(sitemapIndex());
}
