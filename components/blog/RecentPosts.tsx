import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/types/post";
import PostDate from "./PostDate";
import Highlight from "@/components/Highlight";

/** "Son Yazılar" block under a post: the three latest posts. */
export default function RecentPosts({ posts }: { posts: Post[] }) {
  return (
    <section className="section section--dark recent" aria-labelledby="recent-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="recent-title" className="section-title">
            <Highlight text="Son Yazılar" />
          </h2>
        </div>
        <ul className="latest" role="list">
          {posts.map((p) => (
            <li key={p.slug} className="latest-card">
              <Link href={`/post/${p.slug}`}>
                <span className="latest-img">
                  {p.cover && <Image src={p.cover.src} alt={p.coverAlt ?? p.title} fill sizes="(max-width: 860px) 100vw, 360px" />}
                </span>
                <PostDate iso={p.published} className="latest-date" />
                <span className="latest-title">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="section-foot">
          <Link href="/blog" className="btn btn--dark">
            Hepsini Gör
          </Link>
        </div>
      </div>
    </section>
  );
}
