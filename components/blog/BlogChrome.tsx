import Link from "next/link";
import SubscribeForm from "@/components/SubscribeForm";
import Highlight from "@/components/Highlight";

/** "Tüm Yazılar" category menu of the blog. */
export function BlogNav({ active }: { active: boolean }) {
  return (
    <nav className="blog-nav" aria-label="Blog kategorileri">
      <ul>
        <li>
          <Link href="/blog" className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
            Tüm Yazılar
          </Link>
        </li>
      </ul>
    </nav>
  );
}

/**
 * Top of the blog feed pages (Blog, tags, hashtags): page title, the category menu
 * and the newsletter form.
 */
export function BlogFeedHeader({ title, active = true }: { title: string; active?: boolean }) {
  // tag names are mixed Turkish/English, so they are shown as written (no forced capitals)
  return (
    <header className="blog-head">
      <div className="wrap">
        <div className="section-head">
          <h1 className={"section-title" + (active ? "" : " section-title--asis")}>
            {active ? <Highlight text={title} /> : title}
          </h1>
        </div>
        <BlogNav active={active} />
        <div className="blog-subscribe">
          <SubscribeForm variant="blog" />
        </div>
      </div>
    </header>
  );
}
