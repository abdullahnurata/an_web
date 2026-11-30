import type { Metadata } from "next";
import Link from "next/link";
import WixLayout from "@/components/wix/WixLayout";
import SearchBox from "@/components/SearchBox";
import AboutBlock from "@/components/AboutBlock";
import ServiceTiles from "@/components/ServiceTiles";
import Highlight from "@/components/Highlight";
import PostSlider, { type SliderPost } from "@/components/blog/PostSlider";
import { getAllPosts } from "@/lib/posts";
import { getLayout } from "@/lib/layouts";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata("home");

const jsonLd = [
  {
    "@context": "https://schema.org/",
    "@type": "WebSite",
    url: `${SITE_URL}/`,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term}` },
      "query-input": "required name=search_term",
    },
  },
  { "@context": "https://schema.org/", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
];

export default function HomePage() {
  const posts: SliderPost[] = getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    published: p.published,
    cover: p.cover,
    coverAlt: p.coverAlt,
  }));
  return (
    <main className="site-main" id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h1 className="sr-only">Abdullah Nurata | Pazarlama • Marka • Satış</h1>
      <div className="wix-zoom">
        <WixLayout
          layout={getLayout("home")}
          currentPath="/"
          specials={{
            "home-search": () => <SearchBox variant="home" placeholder="Arama yapmak için yazınız..." />,
          }}
        />
      </div>

      <section className="section" aria-labelledby="about-title">
        <div className="wrap">
          <AboutBlock headingId="about-title" heading="Hakkımda" photo="portrait" />
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-title" className="section-title">
              <Highlight text="Hizmetler" />
            </h2>
          </div>
          <ServiceTiles />
        </div>
      </section>

      <section className="section" aria-labelledby="latest-title">
        <div className="wrap wrap--wide">
          <div className="section-head">
            <h2 id="latest-title" className="section-title">
              <Highlight text="Son Yazılar" />
            </h2>
          </div>
          <PostSlider posts={posts} />
          <div className="section-foot">
            <Link href="/blog" className="btn btn--dark">
              Tüm Yazılar
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
