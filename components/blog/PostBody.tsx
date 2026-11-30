import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { PostBlock, Run } from "@/types/post";
import ExpandableImage from "./ExpandableImage";
import YouTubeEmbed from "./YouTubeEmbed";

/** Rich content renderer for blog posts (Wix Ricos blocks converted to JSON). */

function RunView({ r }: { r: Run }) {
  const parts = r.t.split("\n");
  let node: ReactNode = parts.flatMap((p, i) => (i ? [<br key={i} />, p] : [p]));
  const style: CSSProperties = {};
  if (r.color) style.color = r.color;
  if (r.bg) style.backgroundColor = r.bg;
  if (r.fs) style.fontSize = r.fs;
  if (Object.keys(style).length) node = <span style={style}>{node}</span>;
  if (r.s) node = <s>{node}</s>;
  if (r.u) node = <u>{node}</u>;
  if (r.i) node = <em>{node}</em>;
  if (r.b) node = <strong>{node}</strong>;
  if (r.href) {
    const internal = r.href.startsWith("/");
    node = internal ? (
      <Link href={r.href} className="pb-link">
        {node}
      </Link>
    ) : (
      <a href={r.href} className="pb-link" target="_blank" rel={r.rel ?? "noopener noreferrer"}>
        {node}
      </a>
    );
  }
  return <>{node}</>;
}

function Runs({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((r, i) => (
        <RunView key={i} r={r} />
      ))}
    </>
  );
}

const alignStyle = (align?: string, extra?: CSSProperties): CSSProperties | undefined =>
  align || extra ? { textAlign: align as CSSProperties["textAlign"], ...extra } : undefined;

/** Width/offset of media inside the 740px content column (Wix "small/center/left/right" sizes). */
function mediaBox(rw: number, rl: number): CSSProperties | undefined {
  const left = rl - 99;
  if (rw >= 740) return undefined;
  const pct = (rw / 740) * 100;
  if (left <= 1) return { width: `${pct}%`, marginRight: "auto" };
  if (left + rw >= 739) return { width: `${pct}%`, marginLeft: "auto" };
  return { width: `${pct}%`, marginLeft: "auto", marginRight: "auto" };
}

/** Small left/right-aligned media let the text wrap beside them (Wix "text wrap"), as on the original. */
function mediaFloat(rw: number, rl: number): string {
  const left = rl - 99;
  if (rw >= 740) return "";
  if (left <= 1) return " pb-float-left";
  if (left + rw >= 739) return " pb-float-right";
  return "";
}

function ImageBlock({ b, priority }: { b: Extract<PostBlock, { type: "image" }>; priority: boolean }) {
  if (!b.src) return null;
  const side = mediaFloat(b.rw, b.rl);
  // floated images take their width and margins from CSS (.pb-float-*)
  const box = side ? undefined : mediaBox(b.rw, b.rl);
  const ratio = b.crop ? `${b.crop.w} / ${b.crop.h}` : `${b.w} / ${b.h}`;
  const img = b.crop ? (
    <span className="pb-crop" style={{ aspectRatio: ratio }}>
      <Image
        src={b.src}
        alt={b.alt ?? ""}
        width={b.w}
        height={b.h}
        sizes="(max-width: 767px) 100vw, 740px"
        priority={priority}
        style={{
          left: `${(-b.crop.x / b.crop.w) * 100}%`,
          top: `${(-b.crop.y / b.crop.h) * 100}%`,
          width: `${(b.w / b.crop.w) * 100}%`,
          height: `${(b.h / b.crop.h) * 100}%`,
        }}
      />
    </span>
  ) : (
    <Image src={b.src} alt={b.alt ?? ""} width={b.w} height={b.h} sizes="(max-width: 767px) 100vw, 740px" priority={priority} />
  );
  return (
    <figure className={"pb-figure" + side} style={box}>
      {b.href ? (
        <a href={b.href} target={b.target ?? "_blank"} rel="noopener noreferrer" className="pb-media">
          {img}
        </a>
      ) : (
        <ExpandableImage src={b.src} alt={b.alt ?? ""} w={b.w} h={b.h}>
          {img}
        </ExpandableImage>
      )}
      {b.caption && <figcaption className="pb-caption">{b.caption}</figcaption>}
    </figure>
  );
}

function VideoBlock({ b }: { b: Extract<PostBlock, { type: "video" }> }) {
  const box = mediaBox(b.rw, b.rl);
  return (
    <figure className="pb-figure" style={box}>
      <div className="pb-video">
        {b.src ? (
          <video src={b.src} controls preload="metadata" playsInline poster={b.poster} />
        ) : b.youtube ? (
          <YouTubeEmbed id={b.youtube} title={b.caption ?? "YouTube video"} />
        ) : null}
      </div>
      {b.caption && <figcaption className="pb-caption">{b.caption}</figcaption>}
    </figure>
  );
}

export default function PostBody({ blocks }: { blocks: PostBlock[] }) {
  const firstImage = blocks.findIndex((b) => b.type === "image");
  return (
    <div className="pb">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "empty":
            return <div key={i} className="pb-empty" aria-hidden />;
          case "p":
            return (
              <p key={i} className="pb-p" style={alignStyle(b.align, b.lh ? { lineHeight: b.lh } : undefined)}>
                <Runs runs={b.runs} />
              </p>
            );
          case "h": {
            const Tag = `h${Math.min(Math.max(b.level, 2), 6)}` as "h2";
            return (
              <Tag key={i} className={`pb-h pb-h${b.level}`} style={alignStyle(b.align)}>
                <Runs runs={b.runs} />
              </Tag>
            );
          }
          case "quote":
            return (
              <blockquote key={i} className="pb-quote" style={alignStyle(b.align)}>
                <Runs runs={b.runs} />
              </blockquote>
            );
          case "list": {
            const L = b.ordered ? "ol" : "ul";
            return (
              <L key={i} className={b.ordered ? "pb-ol" : "pb-ul"}>
                {b.items.map((it, j) => (
                  <li key={j} style={alignStyle(it.align)}>
                    <Runs runs={it.runs} />
                  </li>
                ))}
              </L>
            );
          }
          case "code":
            return (
              <pre key={i} className="pb-code">
                <code>{b.text}</code>
              </pre>
            );
          case "divider":
            return (
              <div key={i} className={`pb-divider pb-divider--${b.style}`} role="separator" style={mediaBox(b.rw, b.rl)}>
                <span />
              </div>
            );
          case "image":
            return <ImageBlock key={i} b={b} priority={i === firstImage} />;
          case "video":
            return <VideoBlock key={i} b={b} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
