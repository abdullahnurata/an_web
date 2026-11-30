# abdullahnurata.com — Next.js

**https://www.abdullahnurata.com** (originally built on Wix) as a Next.js 16 application that
runs independently of Wix. Same language (Turkish), content, images, URLs and SEO metadata as the
original site, presented in a new black-and-white layout set in Helvetica (bold titles, light
text). The homepage starts with the original Wix hero (rendered from its captured layout) and has
no header; the inner pages have a black header with the hero's "al | ABDULLAH NURATA" logo on the
left and the menu on the right. Sections alternate white and black down the page. Headings
outside the articles are in capitals, without an underline; main (page and section) headings of
more than one word set their last word on a solid strip (`components/Highlight.tsx`, class `.hl`). Blog articles keep their own titles and
formatting. The footer pairs the site links with the Brandlab and Argus logos.

- Migration verification (content, URLs, SEO): [`docs/VERIFICATION_REPORT.md`](docs/VERIFICATION_REPORT.md)
- The first, pixel-faithful copy of the whole Wix design is kept as a local backup in `_yedek/`
  (git-ignored): `wix-birebir-kopya-2026-11-24.tar.gz`.

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript
- Tailwind CSS 4 (preflight only; the design is plain CSS in `app/globals.css` and `app/blog.css`)
- Supabase — only for the dynamic features (newsletter; post views are counted in the background)
- Deploys to Vercel with zero configuration

## Getting started

Windows / Antigravity: see [`WINDOWS-KURULUM.md`](WINDOWS-KURULUM.md) (Turkish, step by step).

```bash
npm install
cp .env.example .env.local   # optional: Supabase keys (PowerShell: Copy-Item .env.example .env.local)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint && npm run typecheck
```

## Routes (all original URLs are preserved)

| URL | Source |
| --- | --- |
| `/` | `app/page.tsx` — original hero (with site search), Hakkımda, Hizmetler tiles, sideways-scrolling strip of all posts (5 per view) |
| `/hizmetler` | `app/hizmetler/page.tsx` — services, ready-made trainings, e-mail CTAs |
| `/resume` | `app/resume/page.tsx` — about |
| `/contact` | `app/contact/page.tsx` — contact, 3D image carousel, newsletter form |
| `/blog` | `app/blog/page.tsx` — blog feed (132 posts) |
| `/post/[slug]` | `app/post/[slug]/page.tsx` — blog posts (Turkish slugs kept byte-for-byte) |
| `/blog/tags/[tag]`, `/blog/hashtags/[tag]` | tag / hashtag feeds (noindex, as on the original) |
| `/search?q=` | site search with "Blog Yazıları" / "Diğer Sayfalar" tabs, sorting, pagination |
| `/sitemap.xml`, `/blog-posts-sitemap.xml`, `/blog-categories-sitemap.xml`, `/pages-sitemap.xml` | same sitemap structure as Wix |
| `/blog-feed.xml` | RSS feed (same URL as Wix) |
| `/robots.txt` | `app/robots.ts` |
| `/llms.txt`, `/llms-full.txt` | guide to the site and full text of all posts for language models (`lib/llms.ts`, built from the site data) |
| `/api/search`, `/api/subscribe`, `/api/stats` | route handlers |

Legacy Wix URL patterns (`/blog/page/N`, `/blog/categories/*`, `/search-results`, …) are
301/308-redirected in `next.config.ts`. `proxy.ts` returns a real 404 for unknown post/tag slugs.

## How the project is organised

```
app/                    routes; globals.css (design tokens, header, footer, pages), blog.css,
                        fonts.css (the original site's fonts), wix.css + rt-vars.css (homepage hero)
components/wix/         WixLayout: renders the original homepage hero from data/layouts/home.json
                        (980px desktop stage / 320px mobile stage, original rich-text markup)
components/             SiteHeader, MobileMenu, SiteFooter, SearchBox, AboutBlock, ServiceTiles,
                        SubscribeForm, SliceBox (3D carousel on İletişim)
components/blog/        blog feed, post renderer, share, view beacon
data/content.ts         text of Ana Sayfa, Hizmetler, Hakkımda and İletişim (the original wording)
data/brand.ts           navigation, links, logo and photo paths
data/posts.json         132 posts: metadata, SEO fields, tags and structured content blocks
data/pages.json         titles / descriptions / social tags of the static pages
data/post-stats.json    view/like/comment counts captured from the original blog (not shown on the site)
data/comments-seed.json the 2 public comments of the original site (the comment section was removed;
                        the component and API are archived in _yedek/yorumlar-2026-11-27.tar.gz)
public/media/           original images (Wix media id file names) and videos
supabase/               SQL migration + seed for the dynamic features
```

**Design.** Colours and type are CSS variables at the top of `app/globals.css`
(`--ink` black, `--text`, `--muted`, `--line`; the former accent variables `--gold` / `--gold-ink`
now resolve to white / black; font roles `--f-head`, `--f-ui`, `--f-body`, `--f-nav`, `--f-title`,
`--f-text`, all Helvetica). The layout is responsive: the header
switches to the monogram + full-screen menu under 900px, and every page reflows to a single column
on phones. The homepage hero keeps Wix's behaviour: its 320px mobile stage is scaled to the device
width, and its 980px desktop stage is scaled to fit between 768 and 979px (inline script in
`app/layout.tsx`).

## Fonts

Site text uses Helvetica through the system font stack `"Helvetica Neue", Helvetica, Arial`
(`--ff-helvetica` in `app/globals.css`): titles bold, text light (300). Helvetica is not
redistributed; Apple devices show Helvetica Neue (including its light weight), other systems show
Arial at regular weight. The homepage hero keeps the original Wix fonts, declared in
`app/fonts.css` (OFL fonts self-hosted from `/public/fonts`; Avenir/Helvetica aliases resolve to
local fonts or open substitutes). Inconsolata (next/font) is used for code blocks in posts.

## Supabase (optional but recommended)

1. Create a Supabase project.
2. Run `supabase/migrations/0001_init.sql`, then `supabase/seed.sql` (SQL editor).
3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-side only) in Vercel →
   Project → Settings → Environment Variables, and locally in `.env.local`.

| Feature | Table | Without Supabase |
| --- | --- | --- |
| Newsletter ("E-posta listesine abone olun") | `subscribers` | form shows an error message |
| Post views (counted, not displayed) | `post_stats` | views are not recorded |

The comment section and the view / comment / like counters and reading times were removed from
the site at the owner's request (27 Nov 2026); the `comments` table is unused.

All tables have RLS enabled with no public policies; only the server-side service key is used.

## Deploying to Vercel

1. Push this folder to a Git repository and import it in Vercel (framework: Next.js, no extra settings).
2. Add the environment variables above (`NEXT_PUBLIC_SITE_URL=https://www.abdullahnurata.com`).
3. Domains: add `www.abdullahnurata.com` (primary) and `abdullahnurata.com` (redirect to www),
   then point DNS at Vercel as instructed in the dashboard. Do this only when you are ready to
   switch away from Wix — the Wix site keeps working until DNS changes.
4. After the switch, submit `https://www.abdullahnurata.com/sitemap.xml` in Google Search Console
   (step by step, in Turkish: [`docs/SEARCH_CONSOLE.md`](docs/SEARCH_CONSOLE.md))
   (the existing `google-site-verification` tag is preserved).

The `public/media` folder is ~265 MB (original-resolution images and 5 videos). Next.js serves
resized AVIF/WebP versions automatically; if the repository size is a concern, the files can be
moved to Vercel Blob or Supabase Storage later without changing page markup beyond the URLs.

## Updating content

Content is static data. Edit `data/posts.json` (posts) or `data/content.ts` (the other pages),
then rebuild. `npm run build` regenerates `data/route-index.json` (used by `proxy.ts`).
