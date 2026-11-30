"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "./icons";

type Suggestion = { title: string; href: string; description: string; image: string | null };
type Result = { q: string; posts: Suggestion[]; pages: Suggestion[] };

/** The magnifier of the original Wix search widget (used by the homepage hero search). */
const WixSearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="5 5 14 14" fill="currentColor">
    <path d="m15.683 14.6 3.265 3.265a.2.2 0 0 1 0 .282l-.8.801a.2.2 0 0 1-.283 0l-3.266-3.265a.2.2 0 0 1-.058-.12l-.02-.247a6 6 0 1 1 .78-.781l.258.022a.2.2 0 0 1 .124.063zM10.5 15a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z" />
  </svg>
);

/**
 * Site search with live suggestions ("Blog Yazıları" / "Diğer Sayfalar") and a
 * "Tümünü ara" link to the full results page.
 * `dark`: header search panel and mobile menu; `home`: the original homepage hero widget.
 */
export default function SearchBox({
  variant = "dark",
  placeholder = "Ara...",
  autoFocus,
  onDone,
}: {
  variant?: "dark" | "home";
  placeholder?: string;
  autoFocus?: boolean;
  /** called after the visitor picks a result or submits the search */
  onDone?: () => void;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLFormElement>(null);
  const listId = useId();

  useEffect(() => {
    const term = q.trim();
    // stale results are hidden by the `res.q === q` check below, so nothing to reset here
    if (!term) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((data: Result) => setRes(data))
        .catch(() => {});
    }, 150);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const flat: Suggestion[] = res ? [...res.posts, ...res.pages] : [];
  const showDropdown = open && !!q.trim() && !!res && res.q === q.trim() && flat.length > 0;
  const searchAllHref = `/search?q=${encodeURIComponent(q.trim())}`;

  const done = () => {
    setOpen(false);
    onDone?.();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    if (active >= 0 && flat[active]) {
      router.push(flat[active].href);
    } else if (term) {
      router.push(`/search?q=${encodeURIComponent(term)}`);
    } else {
      return;
    }
    done();
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, flat.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Escape") {
      e.stopPropagation();
      setOpen(false);
    }
  };

  let idx = -1;
  const renderItem = (s: Suggestion, isPage: boolean) => {
    idx++;
    const i = idx;
    return (
      <li key={s.href} role="option" aria-selected={active === i} className={"sb-item" + (active === i ? " is-active" : "")}>
        <Link href={s.href} onClick={done} title={s.title}>
          <span className={"sb-thumb" + (isPage ? " is-page" : "")}>
            {s.image && <Image src={s.image} alt="" width={144} height={104} sizes="72px" />}
          </span>
          <span className="sb-text">
            <span className="sb-title">{s.title}</span>
            <span className="sb-desc">{s.description}</span>
          </span>
        </Link>
      </li>
    );
  };

  return (
    <form ref={rootRef} role="search" action="/search" onSubmit={submit} className={`searchbox searchbox--${variant}` + (showDropdown ? " is-open" : "")}>
      <div className="sb-field">
        {variant === "dark" && (
          <span className="sb-icon" aria-hidden>
            <SearchIcon />
          </span>
        )}
        <input
          type="search"
          name="q"
          value={q}
          maxLength={100}
          autoComplete="off"
          placeholder={placeholder}
          aria-label="Site içi arama"
          aria-expanded={showDropdown}
          aria-controls={listId}
          role="combobox"
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
        />
        {variant === "home" && (
          <button type="submit" className="sb-submit" aria-label="Ara">
            <WixSearchIcon />
          </button>
        )}
        {variant === "dark" && q && (
          <button
            type="button"
            className="sb-clear"
            aria-label="Temizle"
            onClick={() => {
              setQ("");
              setRes(null);
            }}
          >
            <CloseIcon width={18} height={18} />
          </button>
        )}
      </div>
      {showDropdown && res && (
        <div className="sb-dropdown">
          <ul id={listId} role="listbox" className="sb-list">
            {res.posts.length > 0 && (
              <li role="presentation" className="sb-group">
                <span>Blog Yazıları</span>
              </li>
            )}
            {res.posts.map((s) => renderItem(s, false))}
            {res.pages.length > 0 && (
              <li role="presentation" className="sb-group">
                <span>Diğer Sayfalar</span>
              </li>
            )}
            {res.pages.map((s) => renderItem(s, true))}
          </ul>
          <Link href={searchAllHref} className="sb-all" onClick={done}>
            <SearchIcon className="sb-all-icon" />
            <span>Tümünü ara &quot;{q.trim()}&quot;</span>
          </Link>
        </div>
      )}
    </form>
  );
}
