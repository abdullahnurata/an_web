/** Geometry: [x, y, width, height] relative to the parent (or to the 980/320px stage for section children). */
export type Rect = [number, number, number, number];

export type RunStyle = {
  f: string;
  w: number;
  i?: 1;
  c?: string;
  bg?: string;
  td?: string;
  tt?: string;
  ts?: string;
};

export type RunSizes = { fs: string | null; lh: string; ls: string };

export type TextRun =
  | { br: 1 }
  | {
      t: string;
      st: RunStyle;
      d: RunSizes;
      m?: RunSizes;
      href?: string;
      blank?: 1;
    };

export type TextBlock = {
  tag: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "li";
  d: Record<string, string> | null;
  m: Record<string, string> | null;
  runs: TextRun[];
};

export type Layer = { r: Rect; s: Record<string, string> };

/** Original Wix rich-text markup with computed styles inlined (desktop/mobile merged). */
export type RichText =
  | { html: string; rootStyle: string; rootVar?: boolean; split?: undefined }
  | { split: true; d: { html: string; rootStyle: string } | null; m: { html: string; rootStyle: string } | null };

export type ImagePlace = { l: string; t: string; w: string; h: string };

export type ModeGeo = {
  r: Rect;
  bg?: string | null;
  bgImg?: { src: string; h: number; w: number; oh: number; pos: string };
  layers?: Layer[];
  place?: ImagePlace;
  imgStyle?: Record<string, string>;
  label?: RunSizes;
  labelVisible?: boolean;
  a?: Record<string, string>;
  icon?: { r: Rect; fill: string; svg: string };
};

export type LayoutNode = {
  id: string;
  type: "section" | "box" | "text" | "image" | "button" | "line" | "special" | "form" | "iframe";
  special?: "home-search" | "subscribe" | "slicebox";
  geo: { d?: ModeGeo; m?: ModeGeo };
  children?: LayoutNode[];
  blocks?: TextBlock[];
  rt?: RichText;
  link?: { href: string; blank?: boolean };
  img?: { src: string | null; alt: string; ow?: number; oh?: number };
  label?: string;
  labelStyle?: { ff?: string; fw?: string; fst?: string; c?: string };
  hover?: { bg?: string; border?: string; color?: string };
  skin?: "lifted" | "gloss";
  line?: Record<string, string>;
  anim?: "float" | "fade" | "move";
  animDur?: number;
  animDelay?: number;
  bgFade?: number;
};

export type PageLayout = {
  page: string;
  sections: LayoutNode[];
  docH: { d: number; m: number };
};
