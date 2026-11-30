export type MediaRef = { src: string; w: number; h: number };

export type Run = {
  t: string;
  b?: 1;
  i?: 1;
  u?: 1;
  s?: 1;
  href?: string;
  target?: string;
  rel?: string;
  color?: string;
  bg?: string;
  fs?: string;
};

export type Align = "left" | "center" | "right" | "justify";

export type PostBlock =
  | { type: "empty" }
  | { type: "p"; runs: Run[]; align?: Align; lh?: string; indent?: string }
  | { type: "h"; level: 1 | 2 | 3 | 4 | 5 | 6; runs: Run[]; align?: Align }
  | { type: "quote"; runs: Run[]; align?: Align }
  | {
      type: "image";
      src?: string;
      w: number;
      h: number;
      alt?: string;
      caption?: string;
      rw: number;
      rl: number;
      href?: string;
      target?: string;
      crop?: { x: number; y: number; w: number; h: number };
    }
  | { type: "video"; src?: string; youtube?: string; caption?: string; poster?: string; rw: number; rl: number }
  | { type: "divider"; style: string; rw: number; rl: number }
  | { type: "list"; ordered: boolean; items: { runs: Run[]; align?: Align }[] }
  | { type: "code"; text: string };

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: MediaRef | null;
  published: string;
  modified: string;
  author: string;
  timeToRead?: string;
  tags: { label: string; slug: string }[];
  excerpt?: string;
  cover?: MediaRef | null;
  coverAlt?: string;
  blocks: PostBlock[];
};

export type PostSummary = Pick<Post, "slug" | "title" | "published" | "author" | "timeToRead" | "excerpt" | "cover" | "coverAlt">;
