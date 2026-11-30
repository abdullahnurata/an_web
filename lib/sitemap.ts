import "server-only";
import { getAllPosts } from "./posts";
import { SITE_URL, encodePath } from "./site";

/*
 * The original site exposes a Wix sitemap index (/sitemap.xml) with three sub-sitemaps.
 * The same URLs are reproduced so search engines keep finding them.
 */

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const day = (iso: string) => iso.slice(0, 10);

export function xml(body: string) {
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}

function urlset(entries: { loc: string; lastmod?: string; image?: { loc: string; title?: string } }[]) {
  const items = entries
    .map(
      (e) =>
        `<url><loc>${esc(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}${
          e.image
            ? `<image:image><image:loc>${esc(e.image.loc)}</image:loc>${e.image.title ? `<image:title><![CDATA[${e.image.title}]]></image:title>` : ""}</image:image>`
            : ""
        }</url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${items}\n</urlset>\n`;
}

export function sitemapIndex() {
  const latest = day(getAllPosts()[0]?.modified ?? new Date(0).toISOString());
  const maps = ["blog-posts-sitemap.xml", "blog-categories-sitemap.xml", "pages-sitemap.xml"];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${maps
    .map((m) => `<sitemap><loc>${SITE_URL}/${m}</loc><lastmod>${latest}</lastmod></sitemap>`)
    .join("\n")}\n</sitemapindex>\n`;
}

export function postsSitemap() {
  return urlset(
    getAllPosts().map((p) => ({
      loc: SITE_URL + encodePath(`/post/${p.slug}`),
      lastmod: day(p.modified),
      image: p.cover ? { loc: SITE_URL + p.cover.src, title: p.title } : undefined,
    })),
  );
}

export function categoriesSitemap() {
  return urlset([{ loc: `${SITE_URL}/blog`, lastmod: day(getAllPosts()[0]?.modified ?? "") }]);
}

export function pagesSitemap() {
  const pages = ["/blog", "/contact", "/hizmetler", "", "/resume"];
  return urlset(pages.map((p) => ({ loc: SITE_URL + p })));
}
