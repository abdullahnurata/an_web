import { connection } from "next/server";
import statsSeed from "@/data/post-stats.json";
import commentsSeed from "@/data/comments-seed.json";
import { getPost } from "@/lib/posts";
import { getSupabase } from "@/lib/supabase";

type Stats = { views: number; comments: number; likes: number };
const seed = statsSeed as Record<string, Stats>;
const seededComments = commentsSeed as Record<string, unknown[]>;

/**
 * View / comment / like counters. The counts captured from the original site are the
 * baseline (data/post-stats.json, also loaded into Supabase by supabase/seed.sql);
 * when Supabase is configured its values are used.
 */
export async function GET() {
  await connection();
  const db = getSupabase();
  const out: Record<string, Stats> = structuredClone(seed);
  if (db) {
    const [{ data: rows, error }, { data: comments }] = await Promise.all([
      db.from("post_stats").select("slug, views, likes"),
      db.from("comments").select("post_slug").eq("status", "approved"),
    ]);
    if (error) console.error("[stats] select failed", error.message);
    for (const r of rows ?? []) {
      const cur = (out[r.slug] ??= { views: 0, comments: 0, likes: 0 });
      cur.views = Math.max(cur.views, r.views);
      cur.likes = r.likes;
    }
    const counts = new Map<string, number>();
    for (const c of comments ?? []) counts.set(c.post_slug, (counts.get(c.post_slug) ?? 0) + 1);
    for (const [slug, n] of counts) {
      const cur = (out[slug] ??= { views: 0, comments: 0, likes: 0 });
      cur.comments = (seededComments[slug]?.length ?? 0) + n;
    }
  }
  return Response.json(out, { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=300" } });
}

export async function POST(request: Request) {
  let body: { slug?: string; action?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const post = getPost(String(body.slug ?? ""));
  if (!post || !["view", "like", "unlike"].includes(String(body.action))) {
    return Response.json({ ok: false }, { status: 400 });
  }
  const db = getSupabase();
  // Counters are best-effort: without a database the request is accepted but not stored.
  if (!db) return Response.json({ ok: false, stored: false }, { status: 202 });
  const { error } =
    body.action === "view"
      ? await db.rpc("increment_post_view", { p_slug: post.slug })
      : await db.rpc("change_post_likes", { p_slug: post.slug, p_delta: body.action === "like" ? 1 : -1 });
  if (error) {
    console.error("[stats] update failed", error.message);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true });
}
