"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MEDIA, NAV } from "@/data/brand";
import SearchBox from "./SearchBox";
import MobileMenu from "./MobileMenu";
import { CloseIcon, SearchIcon } from "./icons";
import { isCurrent } from "@/lib/nav";

/** The "al | ABDULLAH NURATA" lockup, as in the homepage hero. */
export function Brand({ priority, onClick }: { priority?: boolean; onClick?: () => void }) {
  return (
    <Link href="/" className="sh-brand" aria-label="Abdullah Nurata — Ana Sayfa" onClick={onClick}>
      <Image src={MEDIA.lockup.src} alt="" width={MEDIA.lockup.w} height={MEDIA.lockup.h} sizes="160px" priority={priority} />
    </Link>
  );
}

/**
 * Dark header of the inner pages: logo on the left (as in the homepage hero), navigation on
 * the right, search panel under the bar. Small screens: logo + full-screen menu.
 * The homepage has no header: its hero carries the logo, navigation and search.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (!search) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearch(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [search]);

  if (pathname === "/") return null;

  return (
    <header className="site-header">
      <div className="wrap sh-inner">
        <Brand priority />
        <nav className="sh-nav" aria-label="Ana menü">
          <ul>
            {NAV.map((it) => {
              const cur = isCurrent(pathname, it.href);
              return (
                <li key={it.href}>
                  <Link href={it.href} className={cur ? "is-current" : undefined} aria-current={cur ? "page" : undefined}>
                    {it.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                className="sh-search-btn"
                aria-label="Sitede ara"
                aria-expanded={search}
                aria-controls="site-search"
                onClick={() => setSearch((s) => !s)}
              >
                <SearchIcon />
              </button>
            </li>
          </ul>
        </nav>
        <div className="sh-mobile">
          <MobileMenu pathname={pathname} />
        </div>
      </div>
      {search && (
        <div className="sh-search-panel" id="site-search">
          <div className="wrap">
            <SearchBox placeholder="Ara..." autoFocus onDone={() => setSearch(false)} />
            <button type="button" className="icon-btn sh-search-close" aria-label="Aramayı kapat" onClick={() => setSearch(false)}>
              <CloseIcon />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
