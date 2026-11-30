import "server-only";
import postsJson from "@/data/posts.json";
import type { Post, PostBlock, PostSummary, Run } from "@/types/post";

const posts = postsJson as unknown as Post[];

/** Posts sorted newest first (same order as the original blog feed). */
export function getAllPosts(): Post[] {
  return posts;
}

export function toSummary(p: Post): PostSummary {
  return {
    slug: p.slug,
    title: p.title,
    published: p.published,
    author: p.author,
    timeToRead: p.timeToRead,
    excerpt: p.excerpt,
    cover: p.cover,
    coverAlt: p.coverAlt,
  };
}

function variants(s: string): string[] {
  const out = new Set<string>([s]);
  try {
    out.add(decodeURIComponent(s));
  } catch {}
  for (const v of [...out]) {
    out.add(v.normalize("NFC"));
    out.add(v.normalize("NFD"));
  }
  return [...out];
}

const bySlug = new Map<string, Post>();
for (const p of posts) {
  for (const v of variants(p.slug)) bySlug.set(v, p);
}

export function getPost(slug: string): Post | undefined {
  for (const v of variants(slug)) {
    const p = bySlug.get(v);
    if (p) return p;
  }
  return undefined;
}

export function postPath(slug: string) {
  return `/post/${slug}`;
}

/** "Son Yazılar": the three most recent posts other than the current one. */
export function getRecentPosts(excludeSlug: string, n = 3): Post[] {
  return posts.filter((p) => p.slug !== excludeSlug).slice(0, n);
}

export type TagInfo = { slug: string; label: string; count: number };

export function getAllTags(): TagInfo[] {
  const m = new Map<string, TagInfo>();
  for (const p of posts) {
    for (const t of p.tags) {
      const cur = m.get(t.slug) ?? { slug: t.slug, label: t.label, count: 0 };
      cur.count++;
      m.set(t.slug, cur);
    }
  }
  return [...m.values()];
}

export function findTag(slug: string): TagInfo | undefined {
  const all = getAllTags();
  for (const v of variants(slug)) {
    const t = all.find((x) => x.slug === v);
    if (t) return t;
  }
  return undefined;
}

export function getPostsByTag(slug: string): Post[] {
  const t = findTag(slug);
  if (!t) return [];
  return posts.filter((p) => p.tags.some((x) => x.slug === t.slug));
}

function blockRuns(b: PostBlock): Run[] {
  if (b.type === "p" || b.type === "h" || b.type === "quote") return b.runs;
  if (b.type === "list") return b.items.flatMap((i) => i.runs);
  return [];
}

/** Hashtags are the in-text "#tag" links that point to /blog/hashtags/<tag>. */
export function getHashtags(p: Post): string[] {
  const out = new Set<string>();
  for (const b of p.blocks) {
    for (const r of blockRuns(b)) {
      const m = r.href?.match(/^\/blog\/hashtags\/(.+)$/);
      if (m) out.add(m[1].toLocaleLowerCase("tr"));
    }
  }
  return [...out];
}

export function getAllHashtags(): string[] {
  const s = new Set<string>();
  for (const p of posts) for (const h of getHashtags(p)) s.add(h);
  return [...s];
}

export function getPostsByHashtag(tag: string): Post[] {
  const wanted = new Set(variants(tag).map((v) => v.toLocaleLowerCase("tr")));
  return posts.filter((p) => getHashtags(p).some((h) => wanted.has(h)));
}

/** Plain text of a post (used by search and the RSS feed). */
export function postPlainText(p: Post): string {
  const parts: string[] = [];
  for (const b of p.blocks) {
    if (b.type === "p" || b.type === "h" || b.type === "quote") parts.push(b.runs.map((r) => r.t).join(""));
    else if (b.type === "list") parts.push(b.items.map((i) => i.runs.map((r) => r.t).join("")).join("\n"));
    else if (b.type === "code") parts.push(b.text);
    else if (b.type === "image" && b.caption) parts.push(b.caption);
    else if (b.type === "video" && b.caption) parts.push(b.caption);
  }
  return parts.join("\n");
}
