import { pagesSitemap, xml } from "@/lib/sitemap";

export function GET() {
  return xml(pagesSitemap());
}
