<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project notes: abdullahnurata.com

These notes sit outside the managed block above, so `next dev` keeps them.

- **Language:** the site owner and the people working on it speak Turkish; reply in Turkish.
- **What this is:** a Next.js 16 rebuild of the former Wix site. Stack, routes and setup are in
  `README.md`; the content migration report is in `docs/VERIFICATION_REPORT.md`; Windows setup
  is in `WINDOWS-KURULUM.md`.
- **Content must stay the original wording.**
  - Page texts: `data/content.ts`.
  - Menu, links and images: `data/brand.ts`.
  - Posts: `data/posts.json` (132 posts, newest first; text verified identical to the original).
  - Never edit or restyle article content: post titles and bodies.
  - Homepage hero: original Wix layout. It lives in `data/layouts/home.json`, is rendered by
    `components/wix/WixLayout.tsx` and is scaled by the inline script in `app/layout.tsx`.
- **Design rules** (decisions made by the site owner; keep them):
  - Black and white only.
  - Fonts: the Helvetica stack (`--ff-helvetica`) everywhere except the hero, which keeps its
    original Wix fonts. Titles bold, body text light (300).
  - Header: none on the homepage. Inner pages have a black header with the "al | ABDULLAH
    NURATA" lockup on the left and the menu on the right.
  - Sections alternate white and black (`.section--dark`).
  - Headings outside articles are ALL CAPS, with no underline.
  - Highlight strip: main multi-word headings put their last word on a strip,
    `<Highlight text="…" />` (class `.hl`). Never on single-word headings, never on
    sub-headings (tiles, cards).
  - English words inside uppercased text get `lang="en"`, so "Fractional" never becomes
    "FRACTİONAL".
  - Hero buttons and search:
    - Hizmetler, Yazılar, Hakkımda and İletişim buttons are black.
    - LinkedIn and Instagram buttons keep their brand colours.
    - The search bar has a white field and a black button.
  - Footer: the site block and the Brandlab/Argus logos side by side; the e-mail is lowercase.
  - Home "Son Yazılar": a sideways slider of all posts, 5 per view.
  - Back-to-top button: `components/BackToTop.tsx`, class `.back-to-top`. `.to-top` is a
    different link on `/hizmetler`.
  - Removed on purpose; do not re-add:
    - view, comment and like counters
    - reading times
    - the comment section (archived in `_yedek/yorumlar-2026-11-27.tar.gz`)
- **Styles** are plain CSS, not Tailwind utilities:
  - `app/globals.css`: tokens and layout
  - `app/blog.css`: blog
  - `app/wix.css`: hero
- **Supabase** is optional (newsletter, background view counts) and not provisioned. The site
  runs without it.
- **Before finishing a change,** run `npm run lint`, `npm run typecheck` and `npm run build`.
  - `prebuild` runs `scripts/build-route-index.mjs`, which the 404 handling in `proxy.ts` needs.
  - If the type check fails inside `.next/…/types`, delete `.next` and build again.
- **Windows:** all npm scripts work in PowerShell. Use `Copy-Item` instead of `cp`.
