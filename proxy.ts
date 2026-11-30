import { NextResponse, type NextRequest } from "next/server";
import index from "@/data/route-index.json";

/*
 * Blog routes are prerendered for every known slug. With Cache Components a request-time
 * notFound() can only stream a "soft" 404 (status 200 + noindex), so unknown slugs are
 * detected here, before rendering, and rewritten to an unmatched path -> real 404 status.
 */
const posts = new Set(index.posts);
const tags = new Set(index.tags);
const hashtags = new Set(index.hashtags);

function segment(pathname: string, prefix: string) {
  const raw = pathname.slice(prefix.length).replace(/\/$/, "");
  if (!raw || raw.includes("/")) return null;
  try {
    return decodeURIComponent(raw).normalize("NFC");
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let known = true;
  if (pathname.startsWith("/post/")) {
    const s = segment(pathname, "/post/");
    known = !!s && posts.has(s);
  } else if (pathname.startsWith("/blog/tags/")) {
    const s = segment(pathname, "/blog/tags/");
    known = !!s && tags.has(s);
  } else if (pathname.startsWith("/blog/hashtags/")) {
    const s = segment(pathname, "/blog/hashtags/");
    known = !!s && hashtags.has(s.toLocaleLowerCase("tr"));
  }
  if (!known) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/post/:path*", "/blog/tags/:path*", "/blog/hashtags/:path*"],
};
