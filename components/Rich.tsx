import type { Rich as RichT } from "@/data/content";

/** Renders a small rich-text run list (plain text, bold, links). */
export default function Rich({ segs }: { segs: RichT }) {
  return (
    <>
      {segs.map((s, i) =>
        typeof s === "string" ? (
          s
        ) : "b" in s ? (
          <strong key={i}>{s.b}</strong>
        ) : (
          <a key={i} href={s.href} {...(s.blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {s.a}
          </a>
        ),
      )}
    </>
  );
}
