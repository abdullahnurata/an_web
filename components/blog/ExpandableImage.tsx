"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Click-to-expand image viewer (the "Expand image" button of the Wix blog). */
export default function ExpandableImage({
  src,
  alt,
  w,
  h,
  children,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="pb-media pb-expandable" onClick={() => setOpen(true)}>
        {children}
        <button type="button" className="pb-expand" aria-label="Görseli büyüt" onClick={() => setOpen(true)}>
          <svg viewBox="0 0 19 19" width="19" height="19" aria-hidden="true">
            <path
              fill="currentColor"
              d="M15.071 8.371V4.585l-4.355 4.356a.2.2 0 0 1-.283 0l-.374-.374a.2.2 0 0 1 0-.283l4.356-4.355h-3.786a.2.2 0 0 1-.2-.2V3.2c0-.11.09-.2.2-.2H16v5.371a.2.2 0 0 1-.2.2h-.529a.2.2 0 0 1-.2-.2zm-6.5 6.9v.529a.2.2 0 0 1-.2.2H3v-5.371c0-.11.09-.2.2-.2h.529c.11 0 .2.09.2.2v3.786l4.355-4.356a.2.2 0 0 1 .283 0l.374.374a.2.2 0 0 1 0 .283L4.585 15.07h3.786c.11 0 .2.09.2.2z"
            />
          </svg>
        </button>
      </div>
      {open &&
        createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt || "Görsel"} onClick={() => setOpen(false)}>
            <button type="button" className="lightbox-close" aria-label="Kapat" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M4 4 20 20M20 4 4 20" stroke="currentColor" strokeWidth="1.6" fill="none" />
              </svg>
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- full-resolution original in the viewer */}
            <img src={src} alt={alt} width={w} height={h} onClick={(e) => e.stopPropagation()} />
          </div>,
          document.body,
        )}
    </>
  );
}
