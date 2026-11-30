"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Large search field at the top of the results page. */
export default function SearchPageForm({ initial, type }: { initial: string; type: "blogs" | "pages" }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  return (
    <form
      role="search"
      className="sr-form"
      action="/search"
      onSubmit={(e) => {
        e.preventDefault();
        const t = q.trim();
        if (t) router.push(`/search?q=${encodeURIComponent(t)}${type === "pages" ? "&type=pages" : ""}`);
      }}
    >
      <span className="sr-form-icon" aria-hidden>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="5 5 14 14" width="18" height="18" fill="currentColor">
          <path d="m15.683 14.6 3.265 3.265a.2.2 0 0 1 0 .282l-.8.801a.2.2 0 0 1-.283 0l-3.266-3.265a.2.2 0 0 1-.058-.12l-.02-.247a6 6 0 1 1 .78-.781l.258.022a.2.2 0 0 1 .124.063zM10.5 15a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z" />
        </svg>
      </span>
      <input
        type="search"
        name="q"
        aria-label="Site içi arama"
        placeholder="Ara..."
        autoComplete="off"
        maxLength={100}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {q && (
        <button type="button" className="sr-clear" aria-label="Temizle" onClick={() => setQ("")}>
          ×
        </button>
      )}
    </form>
  );
}
