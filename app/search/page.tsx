import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import SearchPageForm from "@/components/SearchPageForm";
import Highlight from "@/components/Highlight";
import { highlight, search, snippet } from "@/lib/search";

const PAGE_SIZE = 12;

export async function generateMetadata({ searchParams }: PageProps<"/search">): Promise<Metadata> {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  return {
    title: { absolute: q ? `Arama Sonuçları: '${q}' - Abdullah Nurata` : "Arama Sonuçları - Abdullah Nurata" },
    description: "Pazarlama ve Marka Danışmanlığı",
    robots: { index: false },
  };
}

function Highlighted({ text, q }: { text: string; q: string }) {
  return (
    <>
      {highlight(text, q).map((s, i) => (s.hit ? <mark key={i}>{s.t}</mark> : <span key={i}>{s.t}</span>))}
    </>
  );
}

function href(params: Record<string, string | number | undefined>) {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") u.set(k, String(v));
  return `/search?${u.toString()}`;
}

function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [];
  const start = Math.max(1, Math.min(current - 2, total - 5));
  const end = Math.min(total, start + 4);
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push("…");
  if (end < total) out.push(total);
  if (start > 1) out.unshift(...(start > 2 ? [1, "…" as const] : [1]));
  return out;
}

async function Results({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const sp = await searchParams;
  const q = (typeof sp.q === "string" ? sp.q : "").slice(0, 100);
  const type = sp.type === "pages" ? "pages" : "blogs";
  const sort = sp.sort === "newest" ? "newest" : "best";
  const page = Math.max(1, Number(sp.page) || 1);
  const posts = q ? search(q, "post", sort) : [];
  const pages = q ? search(q, "page", sort) : [];
  const list = type === "pages" ? pages : posts;
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const shown = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="sr-root">
      <h2 className="sr-only">&quot;{q}&quot; için arama sonuçları</h2>
      <SearchPageForm key={q} initial={q} type={type} />
      {q && (
        <>
          <div className="sr-tabs" role="tablist">
            <Link role="tab" aria-selected={type === "blogs"} className={type === "blogs" ? "is-active" : undefined} href={href({ q, type: "blogs" })}>
              Blog Yazıları ({posts.length})
            </Link>
            <Link role="tab" aria-selected={type === "pages"} className={type === "pages" ? "is-active" : undefined} href={href({ q, type: "pages" })}>
              Diğer Sayfalar ({pages.length})
            </Link>
          </div>
          <div className="sr-bar">
            <h2 className="sr-total">
              &quot;{q}&quot; için bulunan {list.length} sonuç
            </h2>
            <details className="sr-sort">
              <summary>
                <span className="sr-sort-label">Sırala:</span> {sort === "best" ? "En İyi Eşleşme" : "En Yeni"}
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path fill="currentColor" d="M18.293 9.293 12 15.586 5.707 9.293l-.707.707 7 7 7-7z" />
                </svg>
              </summary>
              <div className="sr-sort-menu">
                <Link href={href({ q, type, sort: undefined })} className={sort === "best" ? "is-active" : undefined}>
                  En İyi Eşleşme
                </Link>
                <Link href={href({ q, type, sort: "newest" })} className={sort === "newest" ? "is-active" : undefined}>
                  En Yeni
                </Link>
              </div>
            </details>
          </div>
          <ul className="sr-list">
            {shown.map((h) => (
              <li key={h.href} className="sr-item">
                <Link href={h.href} className="sr-thumb" tabIndex={-1} aria-hidden>
                  {h.image && <Image src={h.image.src} alt={h.title} width={h.image.w} height={h.image.h} sizes="176px" />}
                </Link>
                <div className="sr-text">
                  <Link href={h.href} className="sr-title" title={h.title}>
                    <Highlighted text={h.title} q={q} />
                  </Link>
                  <p className="sr-desc">
                    <Highlighted text={snippet(h, q)} q={q} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {totalPages > 1 && (
            <nav className="sr-pagination" aria-label="Sayfalama">
              {page > 1 ? (
                <Link className="sr-prev" href={href({ q, type, sort: sort === "best" ? undefined : sort, page: page - 1 })}>
                  ‹ Geri
                </Link>
              ) : (
                <span className="sr-prev is-disabled" aria-disabled>
                  ‹ Geri
                </span>
              )}
              <span className="sr-pages">
                {pageList(page, totalPages).map((n, i) =>
                  n === "…" ? (
                    <span key={`e${i}`} className="sr-ellipsis">
                      ...
                    </span>
                  ) : n === page ? (
                    <span key={n} className="sr-page is-current" aria-current="page">
                      {n}
                    </span>
                  ) : (
                    <Link key={n} className="sr-page" href={href({ q, type, sort: sort === "best" ? undefined : sort, page: n })}>
                      {n}
                    </Link>
                  ),
                )}
              </span>
              {page < totalPages ? (
                <Link className="sr-next" href={href({ q, type, sort: sort === "best" ? undefined : sort, page: page + 1 })}>
                  İleri ›
                </Link>
              ) : (
                <span className="sr-next is-disabled" aria-disabled>
                  İleri ›
                </span>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <main className="site-main search-main" id="main">
      <section className="section">
        <div className="wrap sr-stage">
          <div className="section-head">
            <h1 className="section-title">
              <Highlight text="Arama Sonuçları" />
            </h1>
          </div>
          <Suspense fallback={<div className="sr-root" />}>
            <Results searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
