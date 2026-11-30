import type { NextRequest } from "next/server";
import { search } from "@/lib/search";

/** Suggestions for the header / homepage search box (max 3 posts + 3 pages, like the original). */
export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").slice(0, 100);
  const map = (h: ReturnType<typeof search>[number]) => ({
    title: h.title,
    href: h.href,
    description: h.description.replace(/\s+/g, " ").slice(0, 200),
    image: h.image?.src ?? null,
  });
  const posts = search(q, "post").slice(0, 3).map(map);
  const pages = search(q, "page").slice(0, 3).map(map);
  return Response.json({ q, posts, pages }, { headers: { "Cache-Control": "public, max-age=60" } });
}
