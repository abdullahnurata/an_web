"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; w: number; h: number; title: string };

/*
 * Reimplementation of the Wix "3D Carousel" (jQuery Slicebox) used on the İletişim page.
 * Settings taken from the original embed: perspective 1200, random orientation,
 * random cuboid count (1-5), disperse factor 25 (8 on mobile), 600ms rotation,
 * 150ms sequential delay, ~1.3s pause between transitions, hidden sides #222.
 */
const SPEED = 600;
const SEQ = 150;
const PAUSE = 1300;
const MAX_CUBOIDS = 5;
const HIDDEN = "#222";

function optimized(src: string) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=828&q=75`;
}

type Anim = { from: number; to: number; dir: 1 | -1; orient: "v" | "h"; count: number; key: number };

export default function SliceBox({ slides }: { slides: Slide[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 330, h: 470 });
  const [current, setCurrent] = useState(0);
  const [anim, setAnim] = useState<Anim | null>(null);
  const [hover, setHover] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const busy = useRef(false);
  const currentRef = useRef(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    // warm the cache so faces are ready when they rotate in
    slides.forEach((s) => {
      const i = new Image();
      i.src = optimized(s.src);
    });
    return () => ro.disconnect();
  }, [slides]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (busy.current) return;
      busy.current = true;
      const from = currentRef.current;
      const to = (from + dir + slides.length) % slides.length;
      setAnim({
        from,
        to,
        dir,
        orient: Math.random() < 0.5 ? "v" : "h",
        count: Math.floor(Math.random() * MAX_CUBOIDS) + 1,
        key: Date.now(),
      });
    },
    [slides.length],
  );

  const schedule = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setTimeout(() => go(1), PAUSE);
  }, [go]);

  useEffect(() => {
    schedule();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [schedule]);

  const onDone = useCallback(
    (to: number) => {
      currentRef.current = to;
      setCurrent(to);
      setAnim(null);
      busy.current = false;
      schedule();
    },
    [schedule],
  );

  const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

  return (
    <div
      className="slicebox"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 30) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="sbx-slider" ref={boxRef}>
        {!anim && (
          <div className="sbx-slide" role="img" aria-label={slides[current].title}>
            <div className="sbx-face" style={faceStyle(slides[current], size, 0, 0)} />
            <div className={"sbx-desc" + (hover ? " is-visible" : "")}>
              <h3>{slides[current].title}</h3>
            </div>
          </div>
        )}
        {anim && <Cuboids key={anim.key} anim={anim} slides={slides} size={size} disperse={mobile ? 8 : 25} onDone={onDone} />}
      </div>
      <div className="sbx-shadow" aria-hidden />
      <div className={"sbx-nav" + (hover ? " is-visible" : "")}>
        <button type="button" aria-label="Önceki" onClick={() => go(-1)}>
          <span aria-hidden>‹</span>
        </button>
        <button type="button" aria-label="Sonraki" onClick={() => go(1)}>
          <span aria-hidden>›</span>
        </button>
      </div>
    </div>
  );
}

function coverBox(s: Slide, size: { w: number; h: number }) {
  const scale = Math.max(size.w / s.w, size.h / s.h);
  const bw = s.w * scale;
  const bh = s.h * scale;
  return { bw, bh, ox: (size.w - bw) / 2, oy: (size.h - bh) / 2 };
}

function faceStyle(s: Slide, size: { w: number; h: number }, sx: number, sy: number): React.CSSProperties {
  const c = coverBox(s, size);
  return {
    backgroundColor: HIDDEN,
    backgroundImage: `url("${optimized(s.src)}")`,
    backgroundSize: `${c.bw}px ${c.bh}px`,
    backgroundPosition: `${c.ox - sx}px ${c.oy - sy}px`,
    backgroundRepeat: "no-repeat",
  };
}

function Cuboids({
  anim,
  slides,
  size,
  disperse,
  onDone,
}: {
  anim: Anim;
  slides: Slide[];
  size: { w: number; h: number };
  disperse: number;
  onDone: (to: number) => void;
}) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const { orient, count, dir } = anim;
  const W = size.w;
  const H = size.h;

  useEffect(() => {
    const depth = orient === "v" ? H : W;
    const axis = orient === "v" ? "X" : "Y";
    const angle = orient === "v" ? 90 * dir : -90 * dir;
    const mid = (count - 1) / 2;
    const anims = refs.current.map((el, i) => {
      if (!el) return null;
      const off = (i - mid) * disperse;
      const tr = orient === "v" ? `translateX(${off}px)` : `translateY(${off}px)`;
      return el.animate(
        [
          { transform: `translateZ(${-depth / 2}px) rotate${axis}(0deg)` },
          { transform: `translateZ(${-depth / 2}px) ${tr} rotate${axis}(${angle / 2}deg)`, offset: 0.5 },
          { transform: `translateZ(${-depth / 2}px) rotate${axis}(${angle}deg)` },
        ],
        { duration: SPEED, delay: i * SEQ, easing: "ease", fill: "both" },
      );
    });
    const total = SPEED + (count - 1) * SEQ;
    const t = setTimeout(() => onDone(anim.to), total + 30);
    return () => {
      clearTimeout(t);
      anims.forEach((a) => a?.cancel());
    };
  }, [anim, orient, count, dir, W, H, disperse, onDone]);

  const from = slides[anim.from];
  const to = slides[anim.to];
  const cubes = [];
  for (let i = 0; i < count; i++) {
    let x = 0;
    let y = 0;
    let w = W;
    let h = H;
    if (orient === "v") {
      const sw = Math.floor(W / count);
      x = i * sw;
      w = i === count - 1 ? W - x : sw;
    } else {
      const sh = Math.floor(H / count);
      y = i * sh;
      h = i === count - 1 ? H - y : sh;
    }
    const depth = orient === "v" ? H : W;
    const half = depth / 2;
    const nextTf =
      orient === "v" ? `rotateX(${-90 * dir}deg) translateZ(${half}px)` : `rotateY(${90 * dir}deg) translateZ(${half}px)`;
    const backTf = orient === "v" ? `rotateX(180deg) translateZ(${half}px)` : `rotateY(180deg) translateZ(${half}px)`;
    // end caps (hidden sides) perpendicular to the rotation axis
    const capA =
      orient === "v"
        ? { left: (w - depth) / 2, top: 0, width: depth, height: h, transform: `rotateY(-90deg) translateZ(${w / 2}px)` }
        : { left: 0, top: (h - depth) / 2, width: w, height: depth, transform: `rotateX(90deg) translateZ(${h / 2}px)` };
    const capB =
      orient === "v"
        ? { ...capA, transform: `rotateY(90deg) translateZ(${w / 2}px)` }
        : { ...capA, transform: `rotateX(-90deg) translateZ(${h / 2}px)` };
    cubes.push(
      <div
        key={i}
        ref={(el) => {
          refs.current[i] = el;
        }}
        className="sbx-cuboid"
        style={{ left: x, top: y, width: w, height: h, zIndex: count - Math.abs(i - Math.floor((count - 1) / 2)) }}
      >
        <div className="sbx-side" style={{ ...faceStyle(from, size, x, y), width: w, height: h, transform: `translateZ(${half}px)` }} />
        <div className="sbx-side" style={{ ...faceStyle(to, size, x, y), width: w, height: h, transform: nextTf }} />
        <div className="sbx-side" style={{ background: HIDDEN, width: w, height: h, transform: backTf }} />
        <div className="sbx-side" style={{ background: HIDDEN, ...capA }} />
        <div className="sbx-side" style={{ background: HIDDEN, ...capB }} />
      </div>,
    );
  }
  return <div className="sbx-perspective">{cubes}</div>;
}
