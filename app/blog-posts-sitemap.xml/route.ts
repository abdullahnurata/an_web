import { postsSitemap, xml } from "@/lib/sitemap";

export function GET() {
  return xml(postsSitemap());
}
