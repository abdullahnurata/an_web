import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogFeedHeader } from "@/components/blog/BlogChrome";
import PostList from "@/components/blog/PostList";
import { getAllHashtags, getPostsByHashtag } from "@/lib/posts";
import { DEFAULT_OG_IMAGE, encodePath } from "@/lib/site";

/** Every param is prerendered at build time; the segment is static per slug. */
export const instant = false;

export function generateStaticParams() {
  return getAllHashtags().map((tag) => ({ tag }));
}

function decode(tag: string) {
  try {
    return decodeURIComponent(tag);
  } catch {
    return tag;
  }
}

export async function generateMetadata({ params }: PageProps<"/blog/hashtags/[tag]">): Promise<Metadata> {
  const tag = decode((await params).tag);
  const title = `#${tag}`;
  const canonical = encodePath(`/blog/hashtags/${tag}`);
  return {
    title: { absolute: title },
    robots: { index: false },
    alternates: { canonical },
    openGraph: { title, url: canonical, type: "website", images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function HashtagPage({ params }: PageProps<"/blog/hashtags/[tag]">) {
  const tag = decode((await params).tag);
  const posts = getPostsByHashtag(tag);
  if (!posts.length) notFound();
  return (
    <main className="site-main blog-page" id="main">
      <BlogFeedHeader title={`#${tag}`} active={false} />
      <PostList posts={posts} />
    </main>
  );
}
