"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MEDIA, NAV } from "@/data/brand";
import SearchBox from "./SearchBox";
import { CloseIcon, SocialLinks } from "./icons";
import { isCurrent } from "@/lib/nav";

/** Full-screen navigation for small screens. */
export default function MobileMenu({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" className="mm-toggle" aria-label="Gezinme menüsünü aç" aria-expanded={open} onClick={() => setOpen(true)}>
        <span />
        <span />
        <span />
      </button>
      {open && (
        <div className="mm-overlay" role="dialog" aria-modal="true" aria-label="Site menüsü">
          <div className="mm-top">
            <Link href="/" className="sh-brand" onClick={close} aria-label="Abdullah Nurata — Ana Sayfa">
              <Image src={MEDIA.lockup.src} alt="" width={MEDIA.lockup.w} height={MEDIA.lockup.h} sizes="130px" />
            </Link>
            <button type="button" className="icon-btn mm-close" aria-label="Gezinme menüsünü kapat" onClick={close}>
              <CloseIcon width={26} height={26} />
            </button>
          </div>
          <nav aria-label="Site">
            <ul>
              {NAV.map((it) => {
                const cur = isCurrent(pathname, it.href);
                return (
                  <li key={it.href}>
                    <Link href={it.href} aria-current={cur ? "page" : undefined} className={cur ? "is-current" : undefined} onClick={close}>
                      {it.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mm-search">
            <SearchBox placeholder="Ara..." onDone={close} />
          </div>
          <SocialLinks className="mm-social" />
        </div>
      )}
    </>
  );
}
