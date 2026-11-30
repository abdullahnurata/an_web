// Builds data/route-index.json (valid post slugs, tags and hashtags) for proxy.ts,
// so unknown /post, /blog/tags and /blog/hashtags URLs can return a real 404.
import fs from "node:fs";

const posts = JSON.parse(fs.readFileSync(new URL("../data/posts.json", import.meta.url), "utf8"));
const nfc = (s) => s.normalize("NFC");
const tags = new Set();
const hashtags = new Set();
for (const p of posts) {
  for (const t of p.tags) tags.add(nfc(t.slug));
  for (const b of p.blocks) {
    const runs = b.runs ?? (b.items ? b.items.flatMap((i) => i.runs) : []);
    for (const r of runs) {
      const m = r.href?.match(/^\/blog\/hashtags\/(.+)$/);
      if (m) hashtags.add(nfc(m[1].toLocaleLowerCase("tr")));
    }
  }
}
const out = { posts: posts.map((p) => nfc(p.slug)), tags: [...tags], hashtags: [...hashtags] };
fs.writeFileSync(new URL("../data/route-index.json", import.meta.url), JSON.stringify(out));
console.log(`route index: ${out.posts.length} posts, ${out.tags.length} tags, ${out.hashtags.length} hashtags`);
