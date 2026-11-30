import "server-only";
import type { Post } from "@/types/post";
import { toSummary } from "@/lib/posts";
import PostCard from "./PostCard";

/** The blog feed list (/blog, tag and hashtag pages). */
export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="wrap">
      <div className="post-list">
        {posts.map((p, i) => (
          <PostCard key={p.slug} post={toSummary(p)} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}
