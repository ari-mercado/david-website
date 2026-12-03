# Cloudinary project catalog

**Status:** Complete on `redesign/datox-v2`. Ready for review.

## Scope

Replace the per-project Astro content collections with one typed catalog. Keep the 12 existing routes, project names, gallery associations, ordering and Fancybox behavior. Use responsive Cloudinary delivery for gallery thumbnails and preserve an HTTPS link to each versioned original. Select project covers from authentic portfolio photography for owner review.

## Acceptance criteria

- [x] Verified the 12 slugs and asset folders, 537 ordered public IDs and original versioned delivery paths against the discovery snapshot before connecting the catalog to the project pages.
- [x] Shared one build-side catalog and fetched every folder and asset page. Exercised missing folders, malformed data, incomplete galleries and later-page failures using local fixtures.
- [x] Selected a cover from each existing gallery and recorded possible homepage selections for review. The catalog retains the original labels.
- [x] Built the static site and verified responsive thumbnails, original image delivery and keyboard lightbox behavior at desktop, tablet and mobile widths. Recorded type and lint results and scanned browser output for credentials.

## Implementation

- [Project definitions](../../src/data/projects.ts) establish the original titles, slugs, listing order and minimum gallery sizes. The server catalog reads the matching dynamic Cloudinary folders in manifest order and preserves the API's image sequence within each gallery. Register future projects in the manifest once the folder, label and cover are known.
- [The server entry point](../../src/lib/projects.server.ts) shares one in-flight or completed result per build. It reads `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` through Astro's server-only environment module. The existing `PUBLIC_CLOUDINARY_CLOUD_NAME` and `PUBLIC_CLOUDINARY_API_KEY` names are supported for current environments.
- [Catalog validation](../../src/lib/project-catalog.ts) follows all cursors and checks returned totals, required folders, photo metadata, asset-folder membership, minimum image counts, cover membership and duplicate IDs. A failed fetch aborts static generation with a project-specific message. The Cloudinary SDK remains in use. The previous Astro loader and its dependency were removed after comparison with the snapshot. [Cloudinary Admin API](https://cloudinary.com/documentation/admin_api#get_resources_by_asset_folder)
- [Gallery delivery](../../src/lib/project-images.ts) offers widths from 320 to 1280 px up to each photo's native width. The gallery uses intrinsic dimensions, one priority thumbnail and lazy loading for subsequent photos. Each link retains the original versioned delivery path over HTTPS. [Cloudinary transformation reference](https://cloudinary.com/documentation/transformation_reference)
- The detail routes use normal document navigation so Fancybox owns photo hash history. Astro's client router was swapping the document on lightbox close, which discarded keyboard focus. The existing homepage still uses its client router. [Fancybox options](https://fancyapps.com/fancybox/api/options/#placefocusback)

## Photo choices for review

Reviewed 120 thumbnails from the existing galleries. The selected covers are ready for review before the listing is built. Each position is one-based and refers to the current gallery.

| Project | Cover public ID | Photo |
| --- | --- | ---: |
| Ashley Pisos Y Bano | `IMG_7286_sb04ib` | 4 |
| Bano Anaheim | `IMG_9338_zimptb` | 4 |
| Bano Ashley Bombero | `IMG_6240_pnbzpk` | 17 |
| Cambio De Carpeta Y Pintura | `IMG_3490_c4apqb` | 1 |
| Cocina Santa Ana | `IMG_5786_bimqk7` | 2 |
| Laguna Beach Porche | `IMG_6257_hsbjwx` | 4 |
| Laguna Hills House Remodel | `IMG_9621_jfkv1g` | 2 |
| Laguna Niguel Remodel | `PXL_20260113_183637241_or0vfl` | 2 |
| Mission Viejo Pared | `IMG_0106_jpjccr` | 16 |
| Pavers | `IMG_5806_m6nhcd` | 4 |
| Pintura Casa Fuera | `IMG_2771_dycfxl` | 1 |
| Puerta Dana Point | `IMG_9667_braf1j` | 8 |

Homepage candidates are the Laguna Hills kitchen, Bano Ashley Bombero bathroom and Mission Viejo entry from the covers above, plus Cambio De Carpeta Y Pintura photo 28 (`IMG_3462_kbkjhq`) for the interior. The Laguna Hills photo is also a candidate for the Projects hero. Review the crops and captions when those pages are built. Keep category assignments with the Projects feature.

## Verification

| Check | Result |
| --- | --- |
| Pre-cutover catalog | The new SDK read matched every route, asset folder, ordered ID and legacy URL fingerprint. Concurrent catalog calls shared the same promise. |
| Pagination and failures | A local fixture verified folder and gallery pagination and request uniqueness. It also rejected missing folders and covers, empty and truncated galleries, missing pages despite a valid minimum count, repeated cursors, duplicates, wrong asset folders, invalid dimensions, malformed responses and later-page errors. Raw API errors were absent from diagnostics. |
| Static build and output | Passed. Generated 15 pages. Built galleries match all 12 route slugs, project menu order, 537 ordered photo IDs and versioned original paths. All 537 images have responsive source sets. Built HTML, styles and browser scripts contain no Cloudinary API key, secret or Admin API endpoint. |
| HTTPS delivery | All 537 original URLs returned HTTP 200 to a HEAD request. A transformed thumbnail from each of the 12 galleries returned HTTP 200 and decoded at the requested width. |
| Browser behavior | Headless Chrome passed at 1440, 768 and 390 CSS pixels. Verified responsive images, Enter to open, arrow navigation, Escape to close and focus return. An existing `#gallery-2` deep link opened the correct photo. The versioned original link was available with JavaScript disabled. Inspected screenshots at all three widths. |
| Astro Check | The existing contact-form error and two hints remain. |
| Biome | Focused checks passed. Repo-wide checks report 8 errors, 1 warning and 1 info, down from Foundation's 12 errors and 4 warnings. |
| Stylelint | 126 existing errors, matching Foundation. |
