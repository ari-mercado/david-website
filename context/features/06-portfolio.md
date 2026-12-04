# Bilingual photo portfolio

## Scope and references

The portfolio replaces project listing cards and project detail pages at the existing English `/projects/` and Spanish `/es/projects/` routes. The 12 former slugs in each language permanently redirect to the portfolio in that language. The website retains the shared layout, localized contact destination and approved homepage hero collage. The landing-page Projects links lead directly to the localized portfolio.

- [Portfolio specification](../../CODEX-PROMPT.md)
- [Primary portfolio design](../designs/portfolio-alternative.png)
- [Supplementary portfolio design](../designs/portfolio.png)
- [Lightbox design](../designs/lightbox.png)

## Implementation

1. Confirm the existing route, hosting and lint baseline. Keep the supplied references in the existing `context/designs/` directory.
2. Discover immediate Cloudinary subfolders, retrieve public images with bounded pagination and build one shared photo table with a list of indexes per category. Keep the legacy homepage source independent.
3. Render each localized portfolio on demand with an initial batch of 20 images in HTML. Enhance the gallery with justified rows, URL filters, progressive loading and PhotoSwipe. Preserve the canonical and alternate URLs and convert former detail links to HTTP 301 responses.
4. Verify the generated hosting configuration, local English and Spanish responses, responsive rows and image requests. Keep live regeneration verification pending until an approved deployment.

## Cloudinary maintenance

- Use server-only `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` for the Vercel runtime. The cloud name and API key accept the earlier prefixed variable names as fallbacks. Keep the Vercel build's `SITE_URL` set to the canonical HTTPS origin.
- Cloudinary is the source of truth. The site reads the configured folder mode and searches exact `asset_folder` values in dynamic mode and exact `folder` values in fixed mode. It ignores nested folders, root-level photos and empty categories. The top-level `featured` folder, alongside `projects`, provides Projects hero photos and stays outside the gallery filters and All Photos.
- Put each category in an immediate folder under `projects/`, for example `projects/Kitchens`. New folders appear after the next successful refresh without changes to components. Existing folder names are the label fallback, with underscores and hyphens displayed as spaces. Optional translations live in `src/lib/portfolio-catalog.ts`. The slug comes from the folder name, with a folder-derived suffix for reserved or colliding names. Keep folder names stable, and avoid names that normalize to the same slug to preserve existing filter bookmarks.
- Use a photo’s Cloudinary contextual `alt` field for its descriptive text when available. Public uploads have their original dimensions and delivery URLs preserved. Cloudinary returns newest first with the public ID as a tie-breaker. No manual ordering field was found in the rebuilt folders. All Photos alternates categories and deduplicates by asset ID, with the public ID as a fallback.
- The development retrieval limit is 20 images per category. The production limit is 70. Both initial and subsequent display batches are 20. Browser metadata holds a single copy of each image’s URL and dimensions. The page mounts only the current batch. Cloudinary delivers gallery-size files responsive to tile width. The lightbox requests larger transforms only after it opens and limits thumbnails to a seven-photo window.
- The public site identifies as Vercel. Static generation remains the default. Vercel ISR caches each localized portfolio response independently for three hours. The query string does not vary the cached HTML. Filtering and browser history are handled client-side. When a request arrives after expiry, regeneration refreshes the Cloudinary index. A warm instance retains the last valid data on an upstream error and retries after one minute. A failed regeneration returns 503 with retry information and `Cache-Control: no-store`, using the last valid catalog when the instance has it and a localized retry message otherwise. Vercel’s actual cache retention across failed regeneration needs a preview verification.
- PhotoSwipe 5 is MIT licensed. The removed Fancybox integration was under a commercial-license model and the repository contained no license evidence. PhotoSwipe provides pinch, swipe and keyboard navigation. The portfolio adds a persistent close control, fullscreen where supported and bounded thumbnails.

## Verification

The pre-change production build produced 31 static pages. Astro type checking passed. The repository baseline had 6 Biome errors and 31 Stylelint errors. The production build, Astro type check and six portfolio tests pass. Repository-wide Biome still has the same 6 baseline errors. Stylelint now reports 17 errors in the existing base and reset styles, down from 31 because the retired project UI was removed. Changed portfolio files pass targeted formatting and style checks.

- Read-only Cloudinary checks confirmed dynamic folder mode and pageable exact-folder search results. Local development rendered 260 unique photos across 18 categories with a maximum of 20 per category. The generated Vercel handlers rendered 384 unique photos across the same categories with a maximum of 70. Tests exercised both caps and fixed-mode folder matching with fixtures.
- In Chrome at 1440, 820 and 390 CSS pixels, the gallery used aligned rows, no horizontal page overflow and a visible 44px expand affordance on every mounted tile. Tested localized filters, unknown-category fallback, history, 20-photo batch increments, carousel navigation past the mounted batch, close button, Escape, keyboard arrows, focus trapping and restoration, scroll restoration, zoom buttons, mobile swipe and pinch, and the localized failed-slide message. Headless Chrome denied the native fullscreen request, so fullscreen remains to be confirmed in a regular browser.
- With Chrome caching disabled, the desktop default loaded 20 gallery image requests within its native lazy-load lookahead and made no full-size requests before opening. At open there were three full-size requests including the adjacent slides. A throttled mobile deep link to Kitchens requested four category images and zero unrelated images.
- Checked both locale canonicals and alternate links, the production sitemap and the 10,800-second ISR configuration. The generated Vercel handlers returned 301 for all 24 localized legacy URLs with and without a trailing slash and 404 for an unknown slug. A local production process without Cloudinary credentials returned localized 503 responses with retry and no-store headers.
- The initial HTML for both portfolios includes 20 photos. Compared static output for the root, both homepages and both confirmation pages against the baseline and confirmed matching text, controls, links and images. The configured Cloudinary API key and secret were absent from the production client output.
- Desktop and mobile gallery and lightbox screenshots were captured locally under `/tmp/datox-portfolio-verification/`.

### Featured hero collage

The server reads the top-level `featured` folder during the existing portfolio refresh. The exact lowercase folder name was confirmed through read-only Cloudinary folder discovery. It uses the same exact-folder search, ordering and asset deduplication to select up to three public photos. Both locales use the same catalog snapshot and three-hour Vercel ISR. The existing hammer artwork remains as the fallback when the folder has no photos or cannot be read.

The collage uses responsive Cloudinary image widths, including smaller sources for the bottom-right phone layout. Each photo has a thin white border. A one- or two-photo collection uses the same space and keeps the hero height consistent. A read-only Cloudinary check found 20 photos in the top-level `featured` folder and 18 immediate project folders under `projects`. Local production handlers rendered the same three real photos in both languages.

### Responsive gallery refinement

The gallery uses the full viewport width. Phone rows have one or two photos, with minimum tile widths and preserved image proportions. Larger breakpoints fit more photos per row and rebalance short categories to avoid a lone small trailing tile where practical. Category buttons use compact sizing and wrap across viewport widths. The selected category follows the URL and browser history. Chrome verified both languages at eight widths from 320px to 1920px, including filter synchronization, full-width rows in the Kitchens category and lightbox opening and closing. The production build, Astro type check and seven tests passed.

Chrome verified the compact buttons in English and Spanish at 320px, 390px, 820px and 1440px, including wrapping, selection and Back navigation.

### Landing-page links

The hero button, Recent Work button, desktop and mobile navigation, and footer link open the portfolio for the active language. The four Recent Work photo cards use the same destination.

### Landing-page photos

Recent Work uses portfolio photos from Kitchens, Bathrooms, Dana Point Doors and House Remodel. About uses a finished bedroom photo from Irvine Flooring and Bathrooms, shown next to the copy on desktop and under the values on smaller screens. Both locales use the same assets. The original hero collage is retained.

The selected public CDN URLs and dimensions are stored in [home-photos.ts](../../src/data/home-photos.ts). The homepage stays static and resizes the images using the shared portfolio delivery helpers. Update these selections if a featured photo is removed from Cloudinary. Chrome verified that all four linked cards and the About photo loaded on the English and Spanish homepages at 390px, 1024px and 1440px.

The carousel closes on a backdrop click or tap. Its X sits about 8rem lower on standard viewports, with a shorter offset in landscape. Verified mouse and touch dismissal, photo and thumbnail interactions, and focus return in Chrome.

### Vercel preview verification after approval

1. Configure the Cloudinary runtime environment variables and `SITE_URL` and open both portfolio routes in the approved preview. Request each URL twice and inspect `x-vercel-cache` for a cached response on repeat.
2. Request `?category=kitchens` and another category in each language. Confirm a single cached HTML response per locale and correct client filtering, canonical link and back/forward history.
3. After more than 10,800 seconds, request each portfolio again. Look for `STALE` followed by `HIT` on a subsequent request and confirm the most recent authorized Cloudinary changes appear. If an upstream outage can be tested in an isolated preview, verify the last successful listing remains visible or the page returns an honest 503 and recovers on retry.
4. Request a legacy URL in each language, with and without a trailing slash, and verify 301 to the localized portfolio. Confirm unrelated pages remain static and the sitemap contains both portfolios and excludes former detail URLs.
