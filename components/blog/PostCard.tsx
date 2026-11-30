import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/types/post";
import PostMeta from "./PostMeta";
import { absoluteUrl } from "@/lib/site";

/** Blog feed item: cover image, date, title and excerpt. */
export default function PostCard({ post, priority }: { post: PostSummary; priority?: boolean }) {
  const href = `/post/${post.slug}`;
  return (
    <article className="pc">
      <Link href={href} className="pc-image" aria-label={post.title} tabIndex={-1}>
        {post.cover && (
          <Image
            src={post.cover.src}
            alt={post.coverAlt ?? post.title}
            fill
            sizes="(max-width: 767px) 100vw, 520px"
            priority={priority}
          />
        )}
      </Link>
      <div className="pc-body">
        <PostMeta
          layout="card"
          author={post.author}
          published={post.published}
          url={absoluteUrl(href)}
          title={post.title}
        />
        <Link href={href} className="pc-link">
          <h2 className="pc-title">{post.title}</h2>
          <p className="pc-excerpt">{post.excerpt}</p>
        </Link>
      </div>
    </article>
  );
}
