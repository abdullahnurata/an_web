import { categoriesSitemap, xml } from "@/lib/sitemap";

export function GET() {
  return xml(categoriesSitemap());
}
