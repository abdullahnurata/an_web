# Verification report — abdullahnurata.com → Next.js

Source: https://www.abdullahnurata.com (Wix, crawled 24 Nov 2026).
Target: this repository, production build (`next build` + `next start`).

> **Update — new layout (24 Nov 2026).** After this verification the site was restyled on
> request: black-and-white palette, Helvetica (bold titles, light text), black header on the inner
> pages with the hero logo on the left, alternating white/black sections, footer with the
> Brandlab/Argus logos, and a sideways post strip on the homepage; the homepage itself has no
> header and starts with the original Wix hero.
> Text, images, URLs, SEO metadata and functionality are unchanged and were re-checked (48 scripted
> checks pass, no horizontal overflow at 320–1440px). The *visual comparison* rows below describe
> the Wix-faithful version of the other pages, which is kept in `_yedek/`.

## 1. How it was verified

| Check | Method | Result |
| --- | --- | --- |
| URL inventory | Wix sitemaps (`/sitemap.xml` → posts, categories, pages) + recursive link discovery on every page | 5 pages, 131 posts, 109 tag pages, 6 hashtag pages, search, RSS |
| Routes respond | Headless browser visit of every original URL on the new build | 140/140 checked pages → **200** |
| Post text completeness | Rendered post body text compared character-by-character with the text of the original server-rendered post | **131/131 exact match** |
| Post titles / canonicals | `<title>` and canonical URL of every post compared with the original | 131/131 identical titles, 131/131 canonicals on `https://www.abdullahnurata.com/post/…` |
| Images | Every `<img>` on every checked page loaded after scrolling (lazy images included) | 1,349 images, **0 broken** |
| Internal links | Every internal `href` found on all pages requested on the new build | 262 links, **0 broken** (redirects counted as OK) |
| Console errors | Browser console + failed requests on every page | 0 errors (only aborted MP4 range requests in the codec-less test browser; files verified to serve `206` with H.264/AAC) |
| Visual comparison | Side-by-side screenshots, original vs new, desktop 1440px and mobile 390px (Wix mobile layout) | see §3 |
| Functionality | 23 scripted end-to-end checks (search, menus, forms, animations, share, lightbox, comments, counters, scaling) | **23/23 pass** |
| Unknown URLs | `/post/<unknown>`, `/blog/tags/<unknown>`, `/blog/hashtags/<unknown>`, random paths | real HTTP **404** |

## 2. Inventory

**Pages:** `/`, `/hizmetler`, `/resume`, `/contact`, `/blog` — plus `/search`, the Wix default 404 page.
**Blog:** 131 posts (27 Feb 2024 → 22 Nov 2026): 4,559 paragraphs, 196 headings, 187 images
(47 with captions, 3 linked), 6 videos (5 self-hosted MP4, 1 YouTube), 103 dividers, 30 quotes,
7 lists, 2 code blocks; 109 tags, 6 in-text hashtags; 2 public comments; view/like counters.
**Media:** 214 original images (original resolution, Wix media ids as file names), 5 videos, author
avatar — `public/media`, ~265 MB. **Fonts:** 80 self-hosted font files.
**SEO:** titles, meta/OG/Twitter descriptions & images, canonicals, `noindex` where the original had
it (tags, hashtags, search), JSON-LD (`WebSite` + `SearchAction` on home, `BlogPosting` on posts),
Google site-verification tag, sitemap index + 3 sub-sitemaps at the original URLs, RSS at
`/blog-feed.xml`, `robots.txt`.

## 3. Page-by-page

| Page | Content | Images | Desktop visual | Mobile visual | Functionality | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `/` Ana Sayfa | identical text | hero, logo, partner logos, Instagram icon | matches (positions from the live DOM) | matches | 6 nav/social buttons, staggered "float in" entrance animation, site search with suggestions | ✅ Complete |
| `/hizmetler` | identical (62 rich-text blocks, original markup) | all icons & photos | matches; heading/pill overlaps and card parallax reproduce the original exactly (same transform values) | matches | scroll-driven card movement, section fade-in, 4 `mailto:` CTAs, ANA SAYFA / BLOG / İLETİŞİM / YUKARI buttons | ✅ Complete |
| `/resume` Hakkımda | identical | portrait, Brandlab/Argus/logo links | matches | matches | LinkedIn and partner links | ✅ Complete |
| `/contact` İletişim | identical | 6 carousel photos | matches | matches (original mobile clips its own form; the new page shows it fully) | 3D "slicebox" carousel (random cuboid transitions, hover arrows, swipe), `mailto:`, `tel:` link, newsletter form | ✅ Complete (newsletter needs Supabase) |
| `/blog` | all 131 posts with original excerpts, dates, reading times | 131 covers | matches | matches (gold blog bar, stats row) | "Tüm Yazılar", ANA SAYFA, newsletter, "⋮ → Yazıyı Paylaş", view/comment/like counters | ✅ Complete |
| `/post/[slug]` ×131 | 131/131 exact text | all inline images, captions, videos | matches (block positions verified to the pixel on a reference post) | matches | share (Facebook, X, LinkedIn, copy link), image expand, tags, "Son Yazılar", comments, view counter | ✅ Complete (comments/counters need Supabase) |
| `/blog/tags/[tag]` ×109 | filtered feed | covers | matches (category card height 341px) | matches | as feed; `noindex` | ✅ Complete |
| `/blog/hashtags/[tag]` ×6 | posts containing the hashtag | covers | matches | matches | `noindex` | ✅ Complete |
| `/search` | blog + page results, highlighted matches | thumbnails | matches layout | adapted | tabs with counts, "En İyi Eşleşme / En Yeni", 12 per page, pagination; "marka" → 113 posts / 5 pages, same counts as the original | ✅ Complete (ranking order approximated) |
| 404 | original Wix 404 wording/layout | — | matches | matches | real 404 status | ✅ Complete |

## 4. Known differences and limitations

> **Post added later (30 Nov 2026):** "Müşterinizin Lehine Olun" (`/post/müşterinizin-lehine-olun`,
> published 29 Nov 2026) was taken from the public post page with the same block format; its
> 54 text blocks match the original exactly and its 3 images were downloaded in original size.
> The site now has 132 posts. The checks in the tables above describe the original 131.

> **Later design changes (27 Nov 2026, owner's request):** the comment section, the view / comment /
> like counters and the reading times were removed from the site. Items 2 and 3 below describe the
> migrated state before that; the removed comment code is archived in `_yedek/yorumlar-2026-11-27.tar.gz`.

1. **Licensed fonts.** Avenir, Helvetica and Bree are licensed to Wix sites only and were not copied.
   Apple devices use their installed Avenir/Helvetica (visually the same family; line breaks can
   differ by a word in long paragraphs); other devices use Nunito Sans / Arial. All other fonts are
   the exact files the original serves.
2. **Comments.** Wix requires a member login to comment. Here visitors leave a name + comment,
   stored as `pending` in Supabase until approved. The 2 existing comments were migrated (author,
   date, text, like count); the commenter's personal profile photo was not copied (generic avatar).
   Comment "Beğen/Yanıtla" actions are not reproduced.
3. **Counters.** View/like/comment counts were captured from the original on 24 Nov 2026 and are
   continued in Supabase (`supabase/seed.sql`).
4. **Newsletter confirmation text.** The original's success message could not be read without
   submitting a real sign-up; the new form shows "Teşekkürler!".
5. **Search ranking.** Result sets and counts match; Wix's "best match" ordering is proprietary and
   approximated (title matches first, then frequency).
6. **Blog feed loading.** The original loads posts with infinite scroll; the new feed renders all
   posts at once (images still lazy-load), which looks the same while scrolling.
7. **Post meta description.** Original posts only have `og:description`/`twitter:description`; the
   new posts also emit `<meta name="description">` with the same text.
8. **Carried over as-is (owner may want to fix):** the first Hizmetler CTA ("Şirketimin pazarlama
   performansını görmek istiyorum.") opens an e-mail with the subject "Eğitimleriniz Hakkında";
   the mobile blog bar's "Abone Ol" button links to İletişim. Both behave exactly like the original.
9. **Videos** are the highest-resolution renditions Wix served (1080p/720p/480p), self-hosted.

## 5. Access limitations

- Wix's internal blog/comment APIs were not used; all content was taken from the public pages
  (server-rendered HTML and the rendered DOM). No content was inaccessible.
- Reading the two existing comments required opening those two posts once in a browser, which
  added one view each on the original site.

## 6. Before going live

- [ ] Create the Supabase project, run `supabase/migrations/0001_init.sql` and `supabase/seed.sql`,
      set `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
- [ ] Deploy to Vercel, check the preview URL, then move `www.abdullahnurata.com` and the apex
      domain to Vercel (apex → www redirect).
- [ ] Resubmit `/sitemap.xml` in Google Search Console.
