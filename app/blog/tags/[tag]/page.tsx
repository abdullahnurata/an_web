import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogFeedHeader } from "@/components/blog/BlogChrome";
import PostList from "@/components/blog/PostList";
import { findTag, getAllTags, getPostsByTag } from "@/lib/posts";
import { DEFAULT_OG_IMAGE, encodePath } from "@/lib/site";

/** Every param is prerendered at build time; the segment is static per slug. */
export const instant = false;

export function generateStaticParams() {
  return getAllTags().map((t) => ({ tag: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/tags/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  const t = findTag(tag);
  if (!t) return {};
  const title = `${t.label} | Abdullah Nurata`;
  const canonical = encodePath(`/blog/tags/${t.slug}`);
  return {
    title: { absolute: title },
    robots: { index: false },
    alternates: { canonical },
    openGraph: { title, url: canonical, type: "website", images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title },
  };
}

export default async function TagPage({ params }: PageProps<"/blog/tags/[tag]">) {
  const { tag } = await params;
  const t = findTag(tag);
  if (!t) notFound();
  return (
    <main className="site-main blog-page" id="main">
      <BlogFeedHeader title={t.label} active={false} />
      <PostList posts={getPostsByTag(t.slug)} />
    </main>
  );
}
