import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { LayoutNode, ModeGeo, PageLayout, Rect } from "@/types/layout";

type Vars = CSSProperties & Record<`--${string}`, string | number | undefined>;

export type SpecialRenderer = (node: LayoutNode) => ReactNode;

const px = (n: number | undefined) => (n === undefined ? undefined : `${n}px`);

/** CSS variables carrying desktop (--d*) and mobile (--m*) geometry. */
function geoVars(node: LayoutNode, opts: { autoHeight?: boolean } = {}): Vars {
  const d = node.geo.d?.r;
  const m = node.geo.m?.r;
  const v: Vars = {};
  const set = (prefix: "d" | "m", r: Rect | undefined) => {
    if (!r) return;
    v[`--${prefix}x`] = px(r[0]);
    v[`--${prefix}y`] = px(r[1]);
    v[`--${prefix}w`] = px(r[2]);
    v[`--${prefix}h`] = opts.autoHeight ? "auto" : px(r[3]);
  };
  set("d", d);
  set("m", m ?? d);
  if (!m && d) Object.assign(v, { "--mx": v["--dx"], "--my": v["--dy"], "--mw": v["--dw"], "--mh": v["--dh"] });
  if (!d && m) Object.assign(v, { "--dx": v["--mx"], "--dy": v["--my"], "--dw": v["--mw"], "--dh": v["--mh"] });
  return v;
}

function visibilityClass(node: LayoutNode) {
  if (node.geo.d && !node.geo.m) return " d-only";
  if (!node.geo.d && node.geo.m) return " m-only";
  return "";
}

function animProps(node: LayoutNode): { className: string; style: Vars } {
  if (node.anim === "float" || node.anim === "fade") {
    return {
      className: node.anim === "float" ? " anim-float" : " anim-fade",
      style: { "--ad": `${node.animDur ?? 800}ms`, "--adl": `${node.animDelay ?? 0}ms` },
    };
  }
  if (node.anim === "move") return { className: " scroll-move", style: {} };
  return { className: "", style: {} };
}

/** Internal links become client-side navigations; external ones open as on the source site. */
export function SmartLink({
  id,
  href,
  blank,
  className,
  style,
  children,
  ariaLabel,
}: {
  id?: string;
  href: string;
  blank?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  ariaLabel?: string;
}) {
  if (href.startsWith("/") && !blank) {
    return (
      <Link id={id} href={href} className={className} style={style} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <a
      id={id}
      href={href}
      className={className}
      style={style}
      aria-label={ariaLabel}
      {...(blank ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}

/** Parse an inline CSS declaration list into a React style object. */
function cssText(text: string): Vars {
  const out: Vars = {};
  for (const decl of text.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    (out as Record<string, string>)[key] = value;
  }
  return out;
}

function TextNode({ node }: { node: LayoutNode }) {
  const a = animProps(node);
  const rt = node.rt;
  if (!rt) return null;
  const base = "w rt" + visibilityClass(node) + a.className;
  const geo = { ...geoVars(node, { autoHeight: true }), ...a.style };
  if (rt.split) {
    return (
      <>
        {rt.d && (
          <div id={node.id} className={base + " d-only"} style={{ ...cssText(rt.d.rootStyle), ...geo }} dangerouslySetInnerHTML={{ __html: rt.d.html }} />
        )}
        {rt.m && (
          <div className={base + " m-only"} style={{ ...cssText(rt.m.rootStyle), ...geo }} dangerouslySetInnerHTML={{ __html: rt.m.html }} />
        )}
      </>
    );
  }
  return (
    <div
      id={node.id}
      className={base + (rt.rootVar ? " v" : "")}
      style={{ ...cssText(rt.rootStyle), ...geo }}
      dangerouslySetInnerHTML={{ __html: rt.html }}
    />
  );
}

function sizesFor(node: LayoutNode) {
  const dw = node.geo.d?.r[2];
  const mw = node.geo.m?.r[2];
  const parts: string[] = [];
  if (mw) parts.push(`(max-width: 767px) ${Math.ceil((mw / 320) * 100)}vw`);
  parts.push(`${Math.ceil(dw ?? mw ?? 980)}px`);
  return parts.join(", ");
}

function placeVars(g: ModeGeo | undefined, prefix: "" | "m"): Vars {
  if (!g?.place) return {};
  return {
    [`--${prefix}il`]: g.place.l,
    [`--${prefix}it`]: g.place.t,
    [`--${prefix}iw`]: g.place.w,
    [`--${prefix}ih`]: g.place.h,
  } as Vars;
}

function ImageNode({ node }: { node: LayoutNode }) {
  const a = animProps(node);
  const img = node.img;
  if (!img?.src) return null;
  const imgStyle = node.geo.d?.imgStyle ?? node.geo.m?.imgStyle ?? {};
  const pic = (
    <Image
      src={img.src}
      alt={img.alt}
      width={img.ow ?? 1000}
      height={img.oh ?? 1000}
      sizes={sizesFor(node)}
      style={{ borderRadius: imgStyle["border-radius"] }}
    />
  );
  return (
    <div
      id={node.id}
      className={"w wimg" + visibilityClass(node) + a.className}
      style={{ ...geoVars(node), ...placeVars(node.geo.d, ""), ...placeVars(node.geo.m, "m"), ...a.style }}
    >
      {node.link?.href ? (
        <SmartLink href={node.link.href} blank={node.link.blank} ariaLabel={img.alt || undefined}>
          {pic}
        </SmartLink>
      ) : (
        <span>{pic}</span>
      )}
    </div>
  );
}

function borderOf(a: Record<string, string> | undefined) {
  if (!a) return undefined;
  const t = a["border-top"];
  if (t && a["border-right"] === t && a["border-bottom"] === t && a["border-left"] === t) return t;
  return undefined;
}

function ButtonNode({ node, currentPath }: { node: LayoutNode; currentPath: string }) {
  const an = animProps(node);
  const dg = node.geo.d ?? node.geo.m!;
  const mg = node.geo.m ?? dg;
  const a = dg.a ?? {};
  const style: Vars = {
    ...geoVars(node),
    ...an.style,
    "--bbg": a["background-color"],
    "--brad": a["border-radius"],
    "--bsh": a["box-shadow"],
    "--bb": borderOf(a),
    "--bc": node.labelStyle?.c ?? "#000",
    "--hbg": node.hover?.bg,
    "--hc": node.hover?.color,
    "--hb": node.hover?.border && !/^0px/.test(node.hover.border) ? node.hover.border : undefined,
    padding: a["padding"],
  };
  if (!borderOf(a) && a["border-bottom"]) {
    style.borderBottom = a["border-bottom"];
  }
  const labelStyle: Vars = {
    fontFamily: node.labelStyle?.ff,
    fontWeight: node.labelStyle?.fw as CSSProperties["fontWeight"],
    fontStyle: node.labelStyle?.fst as CSSProperties["fontStyle"],
    color: "inherit",
    "--fs": dg.label?.fs ?? undefined,
    "--ls": dg.label?.ls,
    "--mfs": mg.label?.fs ?? undefined,
    "--mls": mg.label?.ls,
  };
  const showLabel = (dg.labelVisible ?? true) && !!node.label;
  const icon = dg.icon;
  const href = node.link?.href ?? "#";
  const samePage = href === currentPath;
  const cls =
    "w wbtn" + (node.skin === "lifted" ? " lifted" : "") + (node.skin === "gloss" ? " gloss" : "") + visibilityClass(node) + an.className;
  const inner = (
    <>
      {showLabel && (
        <span className="wbtn-label" style={labelStyle}>
          {node.label}
        </span>
      )}
      {icon && !showLabel && (
        <span
          aria-hidden
          className="wbtn-icon"
          style={{
            position: "absolute",
            left: icon.r[0],
            top: icon.r[1],
            width: icon.r[2],
            height: icon.r[3],
            fill: icon.fill,
          }}
          dangerouslySetInnerHTML={{ __html: icon.svg.replace(/<svg /, '<svg width="100%" height="100%" ') }}
        />
      )}
    </>
  );
  if (samePage) {
    return (
      <a id={node.id} href="#" className={cls} style={style} aria-label={node.label || undefined}>
        {inner}
      </a>
    );
  }
  return (
    <SmartLink id={node.id} href={href} blank={node.link?.blank} className={cls} style={style} ariaLabel={node.label || undefined}>
      {inner}
    </SmartLink>
  );
}

function Layers({ node }: { node: LayoutNode }) {
  const d = node.geo.d?.layers ?? [];
  const m = node.geo.m?.layers ?? [];
  const n = Math.max(d.length, m.length);
  const out: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const ld = d[i] ?? m[i];
    const lm = m[i] ?? d[i];
    const s = ld.s;
    const style: Vars = {
      "--dx": px(ld.r[0]),
      "--dy": px(ld.r[1]),
      "--dw": px(ld.r[2]),
      "--dh": px(ld.r[3]),
      "--mx": px(lm.r[0]),
      "--my": px(lm.r[1]),
      "--mw": px(lm.r[2]),
      "--mh": px(lm.r[3]),
      backgroundColor: s["background-color"],
      borderTop: s["border-top"],
      borderRight: s["border-right"],
      borderBottom: s["border-bottom"],
      borderLeft: s["border-left"],
      borderRadius: s["border-radius"],
      boxShadow: s["box-shadow"],
      opacity: s["opacity"] ? Number(s["opacity"]) : undefined,
    };
    // A zero-sized triangle drawn with borders (speech bubble tail) must not use border-box sizing.
    if (ld.r[2] <= 20 && ld.r[3] <= 10 && s["border-top"] && !s["background-color"]) {
      style.boxSizing = "content-box";
      style["--dw"] = "0px";
      style["--dh"] = "0px";
      style["--mw"] = "0px";
      style["--mh"] = "0px";
    }
    out.push(<div key={i} className="lay" style={style} />);
  }
  return <>{out}</>;
}

function BoxNode({ node, ctx }: { node: LayoutNode; ctx: RenderCtx }) {
  const a = animProps(node);
  return (
    <div id={node.id} className={"w" + visibilityClass(node) + a.className} style={{ ...geoVars(node), ...a.style }}>
      <Layers node={node} />
      {node.children?.map((c) => (
        <NodeView key={c.id} node={c} ctx={ctx} />
      ))}
    </div>
  );
}

function LineNode({ node }: { node: LayoutNode }) {
  return (
    <div
      id={node.id}
      className={"w" + visibilityClass(node)}
      style={{ ...geoVars(node), borderTop: node.line?.["border-top"] }}
      role="separator"
    />
  );
}

type RenderCtx = { specials: Record<string, SpecialRenderer>; currentPath: string };

function NodeView({ node, ctx }: { node: LayoutNode; ctx: RenderCtx }): ReactNode {
  switch (node.type) {
    case "text":
      return <TextNode node={node} />;
    case "image":
      return <ImageNode node={node} />;
    case "button":
      return <ButtonNode node={node} currentPath={ctx.currentPath} />;
    case "line":
      return <LineNode node={node} />;
    case "special": {
      const render = node.special ? ctx.specials[node.special] : undefined;
      if (!render) return null;
      const a = animProps(node);
      return (
        <div id={node.id} className={"w" + visibilityClass(node) + a.className} style={{ ...geoVars(node), ...a.style }}>
          {render(node)}
        </div>
      );
    }
    default:
      return <BoxNode node={node} ctx={ctx} />;
  }
}

function Section({ node, ctx, priority }: { node: LayoutNode; ctx: RenderCtx; priority: boolean }) {
  const d = node.geo.d;
  const m = node.geo.m;
  const style: Vars = {
    "--sdh": px(d?.r[3] ?? m?.r[3]),
    "--smh": px(m?.r[3] ?? d?.r[3]),
    "--sbg": d?.bg ?? undefined,
    "--smbg": m?.bg ?? undefined,
    "--sbih": d?.bgImg ? px(d.bgImg.h) : undefined,
    "--smbih": m?.bgImg ? px(m.bgImg.h) : undefined,
  };
  const bgImg = d?.bgImg ?? m?.bgImg;
  return (
    <section id={node.id} className={"wsec" + visibilityClass(node)} style={style}>
      <div
        className={"wsec-bg" + (node.bgFade ? " scroll-bg-fade" : "")}
        style={node.bgFade ? ({ "--fade-end": `${node.bgFade}px` } as Vars) : undefined}
      >
        {bgImg && (
          <div className="wsec-bgimg">
            <Image
              src={bgImg.src}
              alt=""
              fill
              priority={priority}
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: bgImg.pos }}
            />
          </div>
        )}
      </div>
      <div className="stage">
        {node.children?.map((c) => (
          <NodeView key={c.id} node={c} ctx={ctx} />
        ))}
      </div>
    </section>
  );
}

export default function WixLayout({
  layout,
  specials = {},
  currentPath,
}: {
  layout: PageLayout;
  specials?: Record<string, SpecialRenderer>;
  currentPath: string;
}) {
  const ctx: RenderCtx = { specials, currentPath };
  return (
    <>
      {layout.sections.map((s, i) => (
        <Section key={s.id} node={s} ctx={ctx} priority={i === 0} />
      ))}
    </>
  );
}
