import type { Metadata } from "next";
import { BlogFeedHeader } from "@/components/blog/BlogChrome";
import PostList from "@/components/blog/PostList";
import { getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("blog");

export default function BlogPage() {
  return (
    <main className="site-main blog-page" id="main">
      <BlogFeedHeader title="Blog" />
      <PostList posts={getAllPosts()} />
    </main>
  );
}
