import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogNav } from "@/components/blog/BlogChrome";
import PostMeta from "@/components/blog/PostMeta";
import PostBody from "@/components/blog/PostBody";
import RecentPosts from "@/components/blog/RecentPosts";
import { ShareButtons } from "@/components/blog/Share";
import { ViewBeacon } from "@/components/blog/PostStats";
import { getAllPosts, getPost, getRecentPosts } from "@/lib/posts";
import { SITE_URL, absoluteUrl, encodePath } from "@/lib/site";

/** Every param is prerendered at build time; the segment is static per slug. */
export const instant = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/post/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const canonical = encodePath(`/post/${post.slug}`);
  const image = post.ogImage ?? post.cover;
  return {
    title: { absolute: post.seoTitle || post.title },
    // the original Wix posts use the share text as their meta description too
    description: post.ogDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.ogTitle ?? post.title,
      description: post.ogDescription,
      url: canonical,
      siteName: "Abdullah Nurata",
      publishedTime: post.published,
      modifiedTime: post.modified,
      authors: [post.author],
      images: image ? [{ url: image.src, width: image.w, height: image.h }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.ogTitle ?? post.title,
      description: post.ogDescription,
      images: image ? [image.src] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/post/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/post/${post.slug}`;
  const url = absoluteUrl(encodePath(path));
  const image = post.ogImage ?? post.cover;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    author: { "@type": "Person", name: post.author },
    dateModified: post.modified,
    datePublished: post.published,
    headline: post.title,
    mainEntityOfPage: { "@id": url, "@type": "ItemPage", url },
    description: post.ogDescription,
    publisher: { "@type": "Organization", name: "Abdullah Nurata", url: SITE_URL },
    image: image ? { "@type": "ImageObject", url: absoluteUrl(image.src), width: image.w, height: image.h } : undefined,
  };

  return (
    <main className="site-main post-main" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="post" data-hook="post">
        <div className="post-col">
          <BlogNav active={false} />
          <header className="post-head">
            <h1 className="post-title">{post.title}</h1>
            <PostMeta
              layout="post"
              author={post.author}
              published={post.published}
              url={url}
              title={post.title}
            />
          </header>
          <PostBody blocks={post.blocks} />
          <footer className="post-footer">
            {post.tags.length > 0 && (
              <nav aria-label="Etiketler" className="post-tags">
                <ul>
                  {post.tags.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/blog/tags/${t.slug}`}>{t.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="post-share">
              <ShareButtons url={url} title={post.title} />
            </div>
          </footer>
        </div>
      </article>
      <RecentPosts posts={getRecentPosts(post.slug)} />
      <ViewBeacon slug={post.slug} />
    </main>
  );
}
