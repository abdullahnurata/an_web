import "server-only";
import { getAllPosts, postPlainText } from "./posts";
import { allPageKeys, pageInfo } from "./seo";
import { pageText } from "@/data/content";
import { DEFAULT_OG_IMAGE } from "./site";

export type SearchDoc = {
  kind: "post" | "page";
  title: string;
  href: string;
  description: string;
  body: string;
  image: { src: string; w: number; h: number } | null;
  published?: string;
};

export type SearchHit = SearchDoc & { score: number };

const lower = (s: string) => s.toLocaleLowerCase("tr");

let docsCache: SearchDoc[] | null = null;

export function getSearchDocs(): SearchDoc[] {
  if (docsCache) return docsCache;
  const posts: SearchDoc[] = getAllPosts().map((p) => ({
    kind: "post",
    title: p.title,
    href: `/post/${p.slug}`,
    description: p.excerpt ?? "",
    body: postPlainText(p),
    image: p.cover ?? null,
    published: p.published,
  }));
  const pages: SearchDoc[] = allPageKeys.map((k) => {
    const info = pageInfo(k);
    return {
      kind: "page",
      title: info.title,
      href: info.path,
      description: info.description ?? "",
      body: [info.description ?? "", pageText(k)].join("\n"),
      image: { src: DEFAULT_OG_IMAGE.url, w: DEFAULT_OG_IMAGE.width, h: DEFAULT_OG_IMAGE.height },
    };
  });
  docsCache = [...posts, ...pages];
  return docsCache;
}

export function queryTerms(q: string): string[] {
  return lower(q)
    .split(/[\s,.;:!?"'“”‘’()]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

const WORD = /[\p{L}\p{N}̇]+/gu;

function countPrefixMatches(text: string, term: string): number {
  let n = 0;
  for (const m of lower(text).matchAll(WORD)) if (m[0].startsWith(term)) n++;
  return n;
}

/** Word-prefix search over titles and full text, ranked like a "best match" sort. */
export function search(q: string, kind?: "post" | "page", sort: "best" | "newest" = "best"): SearchHit[] {
  const terms = queryTerms(q);
  if (!terms.length) return [];
  const hits: SearchHit[] = [];
  for (const d of getSearchDocs()) {
    if (kind && d.kind !== kind) continue;
    let score = 0;
    let ok = true;
    for (const t of terms) {
      const inTitle = countPrefixMatches(d.title, t);
      const inBody = countPrefixMatches(d.body, t) + countPrefixMatches(d.description, t);
      if (!inTitle && !inBody) {
        ok = false;
        break;
      }
      score += inTitle * 20 + Math.min(inBody, 30);
    }
    if (ok) hits.push({ ...d, score });
  }
  if (sort === "newest") {
    hits.sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));
  } else {
    hits.sort((a, b) => b.score - a.score || (b.published ?? "").localeCompare(a.published ?? ""));
  }
  return hits;
}

/** Text fragments around the matches, similar to the original result descriptions. */
export function snippet(doc: SearchDoc, q: string, max = 320): string {
  const terms = queryTerms(q);
  const sentences = doc.body
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?…])\s+/)
    .filter(Boolean);
  const picked: string[] = [];
  let len = 0;
  for (const s of sentences) {
    const l = lower(s);
    if (terms.some((t) => [...l.matchAll(WORD)].some((m) => m[0].startsWith(t)))) {
      picked.push(s);
      len += s.length;
      if (len > max) break;
    }
  }
  const text = picked.length ? picked.join(" ") : doc.description || doc.body;
  return text.length > max + 80 ? text.slice(0, max + 80) : text;
}

/** Split text into [plain, highlighted, plain, ...] segments for words that start with a query term. */
export function highlight(text: string, q: string): { t: string; hit: boolean }[] {
  const terms = queryTerms(q);
  if (!terms.length) return [{ t: text, hit: false }];
  const out: { t: string; hit: boolean }[] = [];
  let last = 0;
  for (const m of text.matchAll(WORD)) {
    const w = lower(m[0]);
    if (terms.some((t) => w.startsWith(t))) {
      if (m.index! > last) out.push({ t: text.slice(last, m.index), hit: false });
      out.push({ t: m[0], hit: true });
      last = m.index! + m[0].length;
    }
  }
  if (last < text.length) out.push({ t: text.slice(last), hit: false });
  // merge "hit + whitespace + hit" into one highlight, as the original does ("marka marka")
  const merged: { t: string; hit: boolean }[] = [];
  for (let i = 0; i < out.length; i++) {
    const cur = out[i];
    const prev = merged[merged.length - 1];
    if (cur.hit && prev?.hit) {
      prev.t += cur.t;
    } else if (!cur.hit && /^\s+$/.test(cur.t) && prev?.hit && out[i + 1]?.hit) {
      prev.t += cur.t;
    } else {
      merged.push({ ...cur });
    }
  }
  return merged;
}
