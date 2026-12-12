# Integrated homepage portfolio

**Branch** `feature/integrated-portfolio` from `4b48e23`.

The [master specification](../../../Codex-prompt.md) and all five [design images](designs/) define this phase. The 548×189 hero reference takes precedence for the three-photo composition. The tagged Cloudinary photos supply the production imagery. Changes apply to the navbar, hero and Projects section in both locales. Services, About, Service Areas, Contact, EmailJS and the footer retain their existing presentation and controls.

## Plan and acceptance criteria

1. Capture the existing production build, responsive screenshots in both languages and a mobile Lighthouse baseline. Verify hero asset identity against Cloudinary before editing.
2. Make the exact three-photo composition in CSS, put the existing social controls near the language selector and hamburger, and point the header and hero Projects links to the localized section.
3. Keep both landing pages static. Serve locale-neutral batch data with Cloudinary folder discovery, immutable IDs, bounded retrieval and a shared three-hour Vercel CDN cache. Keep credentials on the server and fail explicitly when the upstream catalog is unavailable.
4. Start the enhanced gallery 200px before it enters the viewport. Verify 12 desktop and six phone photos, justified rows, category URLs and history, batch controls, reduced motion and deferred carousel resources.
5. Redirect the standalone listings and known legacy detail URLs to the equivalent landing sections, check sitemap and alternates, and verify unaffected sections and the EmailJS flow.
6. Record browser, network and performance results plus any hosting-only verification pending approval. Leave the branch for review.

## Implementation decisions

The navbar and hero link directly to `/landing/#projects` and `/es/#projects`. Same-page clicks use the sticky header’s existing offset and respect reduced motion. The language link preserves the filter query. Social links reuse the verified profile URLs. At widths below 640px the Call Us control moves into the hamburger panel to make room for the three social links. The footer retains its existing links and layout. Its Projects link reaches the new section through the legacy redirect.

The hero keeps the approved relative card sizes, angles, foreground center, white rounded borders, shadows and localized orange glow. A read-only Cloudinary lookup confirmed dynamic folder mode, the exact lowercase asset folder `featured` alongside `projects`, and the difference between display names and public IDs. All three source photos are 3024 × 4032. The tagged photos depict different rooms from the illustrations in the reference. CSS crops them into the reference frames while preserving their proportions. Placeholder surfaces keep the layout stable if a photo is unavailable.

| Position | Cloudinary display name | Exact public ID | Version |
| --- | --- | --- | --- |
| Left | `hero-1` | `Copy_of_IMG_7295_wp0fni` | `1769184299` |
| Center | `hero-2` | `Copy_of_IMG_0106_pf13xb` | `1769184198` |
| Right | `hero-3` | `Copy_of_IMG_7275_ndgwbm` | `1769184287` |

The responsive URLs derive from the pinned public assets in [hero-photos.ts](../../../src/data/hero-photos.ts). To replace an approved shot, confirm its display name, exact asset folder, public ID, version and dimensions in Cloudinary. Update that slot and verify both landing pages in a build. A new versioned URL avoids serving an older image from the CDN. A display-name or asset-folder change in dynamic mode alone leaves the delivery URL intact. The gallery refresh does not touch the hero or About photo.

Both landings are prerendered. A small script observes the Projects section with a `200px 0px` root margin. At the threshold it imports the interactive gallery and requests the selected category’s first batch in parallel. The first response includes the available categories and both label translations. Later responses include only batch metadata and the total. The browser keeps successful batches for the current page session. It renders 12 photos above the phone breakpoint, or six below it, and keeps the current batch when the viewport resizes. Load More appends unique IDs, Show Less returns to the first batch, and each category starts at the first batch. Completed rows are justified from image dimensions. View Transitions animate visible tiles during category changes when supported and when motion is allowed.

PhotoSwipe 5.4.4 was already installed under the MIT license. Fancybox was absent from the lockfile, and the repository had no commercial license record. The PhotoSwipe JavaScript and both viewer stylesheets ship together on first open. The carousel covers the current category’s loaded batch, with optimized expanded images up to 1920px, one adjacent slide on each side and a window of up to seven lower-resolution thumbnails. The close X remains visible at the top right. Closing preserves the current batch, filter, scroll and focus.

## Server and hosting

- `/api/portfolio/{category}/{6|12}/{page}.json` uses zero-based page numbers. Cache keys use the category, batch size and page in the path. API URLs with extraneous query parameters redirect to that path. JSON omits raw folders and other administrative fields. The server retains raw folders for discovery and labels. The browser receives immutable asset IDs, versioned delivery URLs, dimensions and any Cloudinary alt text.
- A cold function discovers the direct `projects/` subfolders, reads their public photos with bounded concurrency and caps each category at 20 in development and 70 in production. Order remains newest first with a public-ID tie-break. All Photos interleaves categories and deduplicates by asset ID. Empty folders disappear. Existing translations apply to known slugs, while new categories display their raw folder names. The standalone featured folder is outside this scan.
- Concurrent misses within a function share an in-flight catalog refresh. The Vercel CDN shares successful batch responses across instances in a region for the remaining part of the three-hour catalog window. The response asks Vercel to revalidate in the background for 60 seconds and to serve a retained good response for up to 24 hours on a supported upstream error. A cold miss waits for Cloudinary. If no usable cache exists and Cloudinary is unavailable, the API returns `503` and `no-store`. The section offers a retry while the rest of the landing still renders. The refresh is request-driven. New content can appear after the next successful refresh without redeploying. Regional eviction and browser session reuse can affect what a visitor sees during a refresh. [Vercel CDN cache](https://vercel.com/docs/caching/cdn-cache)
- Keep `SITE_URL` set to the canonical HTTPS origin at build time. Set the server-side `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` at runtime. Existing cloud-name and key aliases still work. Existing public EmailJS settings, template and service stay in place.
- The standalone listings and known legacy detail URLs issue same-language permanent redirects to `#projects`. A syntactically valid category query is retained and the integrated gallery checks its availability. The locale canonicals and alternates stay on the landing pages. The sitemap omits retired listings and the batch API. This retires two standalone indexable gallery URLs. The landing headings and descriptions remain crawlable, and the gallery itself needs JavaScript. The public Projects route was serving HTTP 200 on Vercel before the change. No route-level traffic report or Search Console data was available locally to quantify the impact.

## Changed files

- Navbar and hero use `SiteHeader.astro`, `SiteNav.astro`, `SocialLinks.astro`, `HomeHero.astro` and the new `src/data/hero-photos.ts`.
- `LandingPage.astro` mounts `PortfolioGallery.astro` in place of `RecentWork.astro`. The deferred bootstrap, API client, gallery, layout and carousel live in `src/lib/portfolio-*.ts`. The viewer uses `src/styles/portfolio-lightbox.css` and strings in `src/i18n/portfolio.ts`.
- Server changes are in `portfolio.server.ts`, `portfolio-catalog.ts`, `portfolio-settings.ts`, `astro.config.mjs` and `src/pages/api/portfolio`. Localized Projects routes use `portfolio-redirect.ts` and `src/i18n/routes.ts`. The standalone `ProjectListing.astro` and `FeaturedCollage.astro` were retired along with the old Recent Work markup. The About photo entry in `home-photos.ts` remains in place.
- Tests in `tests/portfolio.test.ts` now exercise immutable IDs, deduplication, fallback labels, the two Cloudinary limits, folder discovery and justified row calculations.

## Verification

| Check | Result |
| --- | --- |
| Production build and routes | Astro 5.16.11 and the Vercel adapter 8.2.11 emitted static English and Spanish landings and a Node 22 handler for the API and redirects. The local production handler returned 301 for both old listings and all 24 legacy detail URLs, with and without a trailing slash. It retained the category query, with unknown project slugs returning 404. The sitemap lists the two landing pages. Canonical and alternate tags point to the localized landing URLs. |
| Cloudinary and server cache | The development and production catalogs contained 260 and 384 unique photos across 18 categories respectively. The production maximum was 70 per category. Local cold reads took about 1.1–3.6 seconds, with warm handler requests about 2–6ms. Advancing a test clock by 10,801 seconds reset the origin TTL to 10,800 and performed a fresh Cloudinary read in 3.5 seconds. A local function started without Cloudinary credentials returned 503 with no-store, while the static Spanish landing still returned 200. A scan of client output found neither configured Cloudinary credential. |
| Responsive layout and protected sections | Chrome verified the hero and navbar in both languages from 320px to 1440px. Before and after screenshots at 1440, 820 and 390px show the five preserved sections in both locales. DOM content, links, image attributes, computed typography, spacing and relative geometry agreed in those sections. A section’s page position can move as the gallery loads. |
| Deferral | Before the observer margin was reached on phone and desktop, the built page requested zero portfolio batches, zero gallery modules and zero lightbox resources. Crossing the margin started one batch and one gallery module. No high-resolution carousel images were requested until opening the viewer. The original production trace exposed an eager lightbox stylesheet. The final build embeds those styles in the on-demand viewer chunk. |
| Gallery and contact flow | Chrome covered fast filter switches, Back and Forward, refresh, Spanish deep links, language switching, repeated Load More, Show Less, cached batches, resize, keyboard opening and navigation, Escape, focus and scroll return, mobile swipe on a throttled connection, reduced motion, retries, a missing category, a missing hero image and a genuinely empty catalog. Checked that completed rows fill the available width at 390, 820 and 1440px. With JavaScript disabled the static section shows localized instructions. A browser without IntersectionObserver initializes the gallery directly. EmailJS validation and the existing English template payload passed with intercepted delivery in both languages. |
| Repository checks | Production build, Astro type check, eight tests, targeted Biome and targeted Stylelint pass. Whole-tree `npm run check` still fails at Biome because existing nested worktrees have their own root configurations. Whole-tree Stylelint still reports the same 17 findings in the existing base and reset CSS. |

### Mobile Lighthouse

Three alternating Lighthouse 12.8.2 runs used headless Chrome, simulated mobile throttling, cold browser sessions and the same local static-file server for baseline and integrated builds. Values are medians. The final carousel-only animation and focus adjustment loads on first open, outside the audited path.

| Metric | Baseline | Integrated |
| --- | ---: | ---: |
| Performance | 94 | 97 |
| Accessibility | 100 | 100 |
| LCP | 2.86s | 2.03s |
| CLS | 0.037 | 0.007 |
| Total Blocking Time | 0ms | 0ms |

Baseline and integrated screenshots, traces and Lighthouse reports are under `/tmp/datox-integrated-portfolio/` in the local workspace.

The mobile LCP element changed from the old hero image to the heading. All three hero images load eagerly with responsive sources and the browser’s default fetch priority. Total Blocking Time is a lab measure. Field INP remains unmeasured.

### Vercel preview pending approval

Verify the deployed locale redirects and cache headers in a Vercel preview. Request the same batch twice in the same region and check for a cache hit. After 10,800 seconds, request it again and check for stale-while-revalidate followed by a refreshed hit. An isolated preview can also confirm that a transient upstream error preserves a retained valid CDN response. Check route traffic and indexing in Search Console after access is available. Live inbox delivery requires a separate approved submission.

### Desktop hero scale

The desktop collage now measures 756 × 299px at a 1440px viewport. The visible photo cards span 52.5% of that viewport, close to the desktop reference’s approximately 52% span. The larger stage scales all three cards together from 992px through typical desktop widths and caps at 832px on wider screens. Responsive source sizes follow the larger frames. Chrome verified both locales at 390, 820, 992, 1024, 1280, 1440 and 1920px, with all three photos loaded and no horizontal overflow. The production build and hero Stylelint check passed.

The desktop refinement also matches the reference’s individual tilts, asymmetric edges, rounded corners and overlaps. The center frame tapers toward the bottom. Each photograph keeps its proportions inside the clipped frame. Browsers without CSS `shape()` support use the rounded, rotated frames. Chrome confirmed the desktop contours in both locales through 1920px, including a 758 × 302px bounding box at 1440px. The production build and targeted Stylelint passed. [CSS shape reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape)

### Projects heading typography

Projects uses the Services eyebrow, heading and summary font sizes, weights, line heights and vertical spacing. The accent lines on each side of the eyebrow match the Services dimensions. Projects retains its orange eyebrow, white copy and charcoal surface. Chrome verified the computed typography, line dimensions and colors in both locales at 320, 390, 820, 1024 and 1440px. The production build and targeted Stylelint passed.

### Desktop navbar logo alignment

The homepage navbar logo follows the hero copy’s left edge from 992px upward. The logo keeps its slot in the navbar layout, so its visual offset leaves the Call Us button, navigation and social controls in their original positions. At 1440px the logo and hero start at 72px, the Services cards at 80px and the Projects gallery at 28px. Those three section offsets require separate layout changes to share an edge. Chrome verified the logo within 0.1px of the hero on both localized homepages across the tested desktop widths from 992 to 1920px. The phone and tablet logo, estimate confirmation header, footer and measured section positions matched the baseline. The production build and targeted Stylelint passed.

### Desktop gallery alignment

The Projects photo grid and its loading placeholders share the navbar’s visible edges from 992px upward. The left edge follows the DATOX logo and the right edge follows the language button. The navbar, hero and gallery use the same layout tokens for these offsets. At a 1440px viewport the desktop gallery runs from x=72px to x=1392px. Chrome verified the photo row edges and 12-photo initial batch in both locales across desktop widths from 992 to 1920px. The gallery kept its prior gutters at 390, 820 and 991px. The production build and targeted Stylelint passed.

### Services card alignment and edges

The Services card grid shares the desktop gallery’s navbar alignment from 992px upward. At 1440px the cards run from x=72px to x=1392px. The cards use a solid white surface and square corners. Removing the outline, corner mask and shadow leaves a clean visible edge. The orange accents remain inside the cards. Chrome verified both locales at 390, 820, 991, 992, 1024, 1440 and 1920px, including the existing Services heading and narrow-screen gutters. Both local preview ports were restarted and checked at desktop width after the original server served stale card CSS. The production build and targeted Stylelint passed.

### Desktop thumbnail height

The gallery keeps its original justified widths and row grouping, with desktop thumbnails 10% shorter from 992px upward. At 1440px the first All Photos row contains four photos and measures 326px tall, down from 362px. Standard-ratio thumbnails use a light vertical crop to fill the shorter tiles. Extreme ratios stay fully visible and the lightbox retains full images. Chrome verified both locales at 390, 820, 991, 992, 1024, 1440 and 1920px, including the navbar alignment and unchanged widths and heights below 992px. The production build, nine tests and targeted lint checks passed.
