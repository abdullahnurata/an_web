"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import PostDate from "./PostDate";

export type SliderPost = {
  slug: string;
  title: string;
  published: string;
  cover?: { src: string; w: number; h: number } | null;
  coverAlt?: string;
};

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Horizontally scrolling strip of posts: five cards visible on wide screens, the rest reached
 * with the arrows, by swiping or by scrolling sideways.
 */
export default function PostSlider({ posts }: { posts: SliderPost[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="slider">
      <ul ref={track} className="slider-track" role="list" aria-label="Yazılar" tabIndex={0}>
        {posts.map((p, i) => (
          <li key={p.slug} className="slider-card latest-card">
            <Link href={`/post/${p.slug}`}>
              <span className="latest-img">
                {p.cover && (
                  <Image
                    src={p.cover.src}
                    alt={p.coverAlt ?? p.title}
                    fill
                    sizes="(max-width: 600px) 80vw, (max-width: 1100px) 34vw, 260px"
                    loading={i < 5 ? "eager" : "lazy"}
                  />
                )}
              </span>
              <PostDate iso={p.published} className="latest-date" />
              <span className="latest-title">{p.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="slider-nav">
        <button type="button" className="slider-btn" aria-label="Önceki yazılar" disabled={edge.start} onClick={() => page(-1)}>
          <Arrow dir="prev" />
        </button>
        <button type="button" className="slider-btn" aria-label="Sonraki yazılar" disabled={edge.end} onClick={() => page(1)}>
          <Arrow dir="next" />
        </button>
      </div>
    </div>
  );
}
