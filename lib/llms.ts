import "server-only";
import { ABOUT, CONTACT, LINKS, PARTNERS, PROFILE, SERVICES, TRAININGS, segText } from "@/data/content";
import type { Post, Run } from "@/types/post";
import { getAllPosts } from "./posts";
import { SITE_URL, encodePath } from "./site";

/*
 * /llms.txt (https://llmstxt.org) and /llms-full.txt: a Markdown guide to the site for language
 * models, built from the same data as the pages, so every sentence is the site's own text and new
 * posts appear automatically.
 */

const postUrl = (p: Post) => SITE_URL + encodePath(`/post/${p.slug}`);
const day = (iso: string) => iso.slice(0, 10);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** Cuts text at a word boundary. */
function clip(s: string, max: number) {
  const t = oneLine(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–-]$/, "") + "…";
}

function header(): string[] {
  return [
    `# ${PROFILE.name}`,
    "",
    `> ${PROFILE.title}. ${segText(PARTNERS)}`,
    "",
    ...ABOUT.paragraphs.map(segText),
    "",
    `E-posta: ${LINKS.email} · LinkedIn: ${LINKS.linkedin} · Instagram: ${LINKS.instagram}`,
  ];
}

export function llmsTxt(): string {
  const posts = getAllPosts();
  const lines = [
    ...header(),
    "",
    "## Sayfalar",
    "",
    `- [Ana Sayfa](${SITE_URL}): ${PROFILE.name} — ${PROFILE.title}`,
    `- [Hizmetler](${SITE_URL}/hizmetler): ${SERVICES.map((s) => s.heading).join(", ")}, ${TRAININGS.heading}`,
    `- [Hakkımda](${SITE_URL}/resume): ${segText(ABOUT.paragraphs[0])}`,
    `- [İletişim](${SITE_URL}/contact): ${CONTACT.intro} ${LINKS.email}`,
    `- [Blog](${SITE_URL}/blog): ${posts.length} yazı`,
    "",
    "## Hizmetler",
    "",
    ...SERVICES.map((s) => `- [${s.heading}](${SITE_URL}/hizmetler#${s.id}): ${s.lead}`),
    ...TRAININGS.items.map((t) => `- ${TRAININGS.heading} — ${t.title}: ${t.text}`),
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.title}](${postUrl(p)}) (${day(p.published)}): ${clip(p.excerpt ?? p.ogDescription ?? "", 220)}`),
    "",
    "## Optional",
    "",
    `- [Tüm yazıların tam metni](${SITE_URL}/llms-full.txt)`,
    `- [RSS](${SITE_URL}/blog-feed.xml)`,
    `- [Site haritası](${SITE_URL}/sitemap.xml)`,
    "",
  ];
  return lines.join("\n");
}

const runsText = (runs: Run[]) => runs.map((r) => r.t).join("").replace(/ /g, " ");

/** A post as Markdown: headings, paragraphs, lists, quotes, code and media captions. */
function postMarkdown(p: Post): string {
  const out: string[] = [];
  for (const b of p.blocks) {
    if (b.type === "p") {
      const t = runsText(b.runs).trim();
      if (t) out.push(t);
    } else if (b.type === "h") out.push(`### ${runsText(b.runs).trim()}`);
    else if (b.type === "quote") out.push(`> ${runsText(b.runs).trim()}`);
    else if (b.type === "list") out.push(b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : "-"} ${runsText(it.runs).trim()}`).join("\n"));
    else if (b.type === "code") out.push(b.text);
    else if ((b.type === "image" || b.type === "video") && b.caption) out.push(`_${oneLine(b.caption)}_`);
  }
  return out.join("\n\n");
}

export function llmsFullTxt(): string {
  const parts = [...header(), ""];
  for (const p of getAllPosts()) {
    parts.push(
      "---",
      "",
      `## ${p.title}`,
      "",
      `URL: ${postUrl(p)}`,
      `Tarih: ${day(p.published)}`,
      `Yazar: ${p.author}`,
      p.tags.length ? `Etiketler: ${p.tags.map((t) => t.label).join(", ")}` : "",
      "",
      postMarkdown(p),
      "",
    );
  }
  return parts.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
}

export function markdown(body: string) {
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
