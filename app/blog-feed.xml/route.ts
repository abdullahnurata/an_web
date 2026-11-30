import { getAllPosts } from "@/lib/posts";
import { SITE_URL, encodePath } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

/** RSS feed at the same URL as the original (/blog-feed.xml): 20 latest posts. */
export function GET() {
  const posts = getAllPosts().slice(0, 20);
  const items = posts
    .map((p) => {
      const url = SITE_URL + encodePath(`/post/${p.slug}`);
      const desc = (p.excerpt ?? p.ogDescription ?? "").slice(0, 400);
      const enclosure = p.cover ? `<enclosure url="${esc(SITE_URL + p.cover.src)}" length="0" type="image/${p.cover.src.split(".").pop() === "png" ? "png" : "webp"}"/>` : "";
      return `<item><title>${cdata(p.title)}</title><description>${cdata(desc)}</description><link>${esc(url)}</link><guid isPermaLink="false">${esc(url)}</guid><pubDate>${new Date(p.published).toUTCString()}</pubDate>${enclosure}<dc:creator>${cdata(p.author)}</dc:creator></item>`;
    })
    .join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom" version="2.0"><channel><title>${cdata("Abdullah Nurata")}</title><description>${cdata("Abdullah Nurata")}</description><link>${SITE_URL}/blog</link><generator>Next.js</generator><lastBuildDate>${new Date(posts[0]?.modified ?? 0).toUTCString()}</lastBuildDate><atom:link href="${SITE_URL}/blog-feed.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
