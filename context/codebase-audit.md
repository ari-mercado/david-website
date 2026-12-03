# Phase 1 codebase audit

Discovery completed December 2, 2026, on `redesign/datox-v2` from `4fb0506`. Local `main`, the remote-tracking reference and GitHub's live `main` matched. The supplied brief and two design files were untracked when work began. The configured GitHub remote uses a different owner path from the link in the brief. Confirm the intended repository before opening a pull request.

## Application and routes

This is a static Astro 5.16.11 application. `src/pages/` contains the root redirect, the landing page, the projects index and a dynamic project template. `BaseLayout.astro` assembles metadata, the menu, Astro ClientRouter and a reveal script. The landing page assembles the hero, services, about, contact and footer. The project detail template emits a project switcher and a Fancybox gallery. Styles combine global Open Props, Poppins, a reset and page/component CSS. There are no Spanish routes.

| Route or surface | Verified behavior | Preservation |
| --- | --- | --- |
| `/` | Source calls `Astro.redirect("/landing", 301)`. The static output and public endpoint serve an HTML refresh to `/landing`. | Keep the root entry to the English homepage. Check serving behavior on a Netlify preview. |
| `/landing/` | Available locally and on Netlify. Existing fragments are `#header`, `#services`, `#about` and `#contact`. | Keep the public homepage path and existing fragment targets. |
| `/projects/` | The deployed page has the 12-project switcher and the 44-image Pavers gallery. Current source and a fresh build send visitors to `/projects/ashley_pisos_y_bano` via an HTML refresh. | Use this URL for the new listing and link to every original detail URL, including Pavers and Ashley. |
| `/projects/{slug}/` | All 12 returned HTTP 200 in the deployed version and appeared in the fresh build. The switcher order matched on all detail pages. Bare versions of `/landing`, `/projects` and the sampled Ashley detail resolved to slash-terminated URLs on Netlify. | Preserve exact slugs and test both URL forms. Keep gallery order and original image links. |
| `/home/` | Found only in the older ignored `dist/` cache. Missing from the current source and fresh build, and returned 404 on Netlify. | Treat it as a stale build artifact. |

The public homepage, projects page and supplied optimized hero collage responded successfully. The generated canonical, Open Graph URL and sitemap use the placeholder `https://mysite.com`. There is no committed Netlify config or adapter. The baseline build produces a static publish directory. Netlify dashboard build settings, custom domain and form detection settings were outside the verified surface. [Deployed homepage](https://peppy-travesseiro-bb8dd1.netlify.app/landing/) · [Deployed projects](https://peppy-travesseiro-bb8dd1.netlify.app/projects/)

## Cloudinary

### Current fetch and rendering

1. [`src/utils/api.ts`](../src/utils/api.ts) configures the Cloudinary SDK from `PUBLIC_CLOUDINARY_CLOUD_NAME`, `PUBLIC_CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`. The application checks process environment variables before Astro's environment values. The installed loader reads Astro's environment values. Local configuration is ignored by Git. Keep admin credentials build-side and expose only public delivery information to the browser.
2. [`src/content/config.ts`](../src/content/config.ts) enumerates immediate subfolders of `projects` using `cloudinary.api.sub_folders("projects")`. The legacy folder request reads one response. A read-only Admin API probe confirmed a single directory page containing the 12 folders in the table below. Folder names are used as route slugs, and a content collection is created per exact `projects/{slug}` path.
3. The installed `astro-cloudinary` loader fetches `/config?settings=true` to resolve folder mode for each collection load. This environment uses **dynamic folders**. The loader requests `/resources/by_asset_folder` with `asset_folder=projects/{slug}`, `type=upload` and `tags=true`. The package's fixed-folder branch uses an image-resource prefix query. Current folder associations are independent of public IDs. The public IDs in this account are unprefixed.
4. The loader follows `next_cursor` to its configured cap of 20 in development or 300 in production. The direct probe followed cursors to exhaustion at 50 results per page. Four folders required multiple pages, with up to three for Laguna Niguel. The production build and deployed HTML matched the fully paginated results. The 20-image development cache and an older local `dist/` copy showed partial inventories.
5. The loader stores resources by public ID. `getProjectData` reads collection entries and returns original `url`, dimensions and tags. [The detail route](../src/pages/projects/%5Bprojects%5D.astro) creates static paths from those entries and calls folder discovery again for the menu on each render. There is no app-level image sort. The observed API response sequence matched every production gallery's rendered order. No Admin API calls are needed in the browser.
6. [`ImageGallery.astro`](../src/components/ImageGallery.astro) uses the asset dimensions for a justified layout. In emitted HTML the 400×400 Astro image markup uses the same Cloudinary original URL as the lightbox link, with no responsive `srcset`. Remote image optimization is not configured. The first 10 images are eager. The source emits HTTP URLs even though the API also supplies HTTPS versions. Fancybox enables an overlay with next/previous controls. The image links remain available as a browser fallback, and their accessible names need work.

Missing credentials, folder discovery failure and Cloudinary settings failure can abort Astro sync or the build. The installed loader logs resource-list errors and returns before completing that collection. It does not clear existing entries or signal failure to the page. The page does not reject an empty gallery. This permits stale or empty output after a failed or incomplete fetch. A replacement should validate all required folders, IDs, image dimensions, delivery metadata and cursor completion. Fail the build clearly when a required gallery is unavailable. Reuse one build-scoped result, and test renamed or missing folders, duplicate IDs and later-page failures before switching callers.

### Verified project inventory

The first image is a useful reference for the existing gallery order. There is no dedicated listing cover in the legacy app and the Admin API returned empty tag arrays for all 537 images. Choose each new cover explicitly after inspecting real photos. Preserve the original labels and slugs independently of localized display labels and filter categories.

| Legacy title | Detail slug under `/projects/` | Photos | First gallery image public ID |
| --- | --- | ---: | --- |
| Ashley Pisos Y Bano | `ashley_pisos_y_bano` | 29 | `IMG_7302_soy17l` |
| Bano Anaheim | `bano_anaheim` | 25 | `IMG_9341_op0cib` |
| Bano Ashley Bombero | `bano_ashley_bombero` | 29 | `IMG_6301_ygjeis` |
| Cambio De Carpeta Y Pintura | `cambio_de_carpeta_y_pintura` | 69 | `IMG_3490_c4apqb` |
| Cocina Santa Ana | `cocina_santa_ana` | 20 | `IMG_5904_ofl6ml` |
| Laguna Beach Porche | `laguna_beach_porche` | 20 | `IMG_6260_fshawg` |
| Laguna Hills House Remodel | `laguna_hills_house_remodel` | 83 | `IMG_9622_frby7t` |
| Laguna Niguel Remodel | `laguna_niguel_remodel` | 114 | `PXL_20260113_183653620.MP_dyeals` |
| Mission Viejo Pared | `mission_viejo_pared` | 16 | `IMG_9812_zcdgfz` |
| Pavers | `pavers` | 44 | `IMG_7055_jfsr22` |
| Pintura Casa Fuera | `pintura_casa_fuera` | 59 | `IMG_2771_dycfxl` |
| Puerta Dana Point | `puerta_dana_point` | 29 | `IMG_9739_blljhf` |
| **Total** | **12** | **537** | |

The [image baseline](project-image-baseline.json) records the exact route, asset folder and ordered public IDs for each project. All 537 IDs and original URLs matched in order across the public HTML, fresh build and Admin API. All IDs were unique. `legacyUrlsSha256` is the SHA-256 of the UTF-8 legacy gallery URLs joined by LF in gallery order, with no final LF. To compare with the snapshot while switching delivery to HTTPS, compare new catalog records' legacy URLs before transforming them. Confirm the new HTTPS links retain each original version and path. Public HTTPS HEAD requests returned 200 for the first photo of all 12 galleries. Full image rendering and interactive lightbox checks remain release work.

## Assets and business information

| Item | Evidence and next decision |
| --- | --- |
| Authentic photography | `src/assets/collage1.png` is the original portrait collage at 1333 × 1999. Astro emits an optimized WebP. The two worker images are legacy section backgrounds to retire. The remaining repository images are Instagram variants and Astro starter assets. Project photography is in the associated Cloudinary galleries. Check hero crops at narrow widths. |
| Logo and social profiles | The existing header and footer render a styled “DA” and DATOX text in markup. No separate approved wordmark asset was found. The Instagram image in the current header is unlinked. No Instagram, Facebook or YouTube profile URLs were found in the current source or public navigation. Confirm the approved logo file and profile URLs. |
| Business claims | DATOX Construction and Orange County are the supported brand and market. The code contains a sample phone and street address plus inconsistent history and performance claims. The mockup phone and estimate terms are placeholders. Confirm actual phone, approved address or service areas, license details if used, years of experience if used, and any estimate terms. |
| Contact delivery | The only published email link is `contact.david.website@gmail.com`. Inbox ownership and delivery were not verified. The rendered form has no method, action, named inputs, validation or Netlify annotation. There is no endpoint, provider integration or visible delivery path. Confirm the recipient and host settings before wiring and preview-testing the form. No form was submitted during discovery. |
| Photo labels and filtering | Folder names and uploaded photos identify the existing galleries. Owner review is needed for ambiguous category assignments, translated titles and featured-photo captions. The mockup images and filenames do not establish project scope or dates. |

## Baseline verification

The environment had Node 22.12.0 and npm 10.9.0 with the npm lockfile and installed dependencies. Installed versions include Astro 5.16.11, Astro Sitemap 3.7.0, Astro Check 0.9.6, Cloudinary 2.9.0, Astro Cloudinary 1.3.5, Fancyapps UI 6.1.8, Poppins 5.2.7, Lucide Astro 0.556.0, Open Props 1.7.17, Sharp 0.34.5 and Smartypants 0.2.2. The lint and hook dependencies are Biome 2.3.11, Stylelint 17.0.0 with its Astro and standard presets, and Husky 9.1.7. No repository hooks or automated test suite are configured. The README is the Astro starter text.

| Check | Result |
| --- | --- |
| `npm run build -- --outDir <temporary directory>` | **Passed.** Built 15 pages and generated a sitemap. Used a temporary publish directory to preserve existing local output. |
| `npm run check` | **Failed.** Astro Check reported one error and two hints. The invalid `on:submit` attribute in `Contact.astro` is the error. The form callback type and missing `smartypants` declaration are hints. Biome did not execute in this chained script. |
| `./node_modules/.bin/biome check` | **Failed.** 16 errors, 4 warnings and 1 info across 25 files. Findings include formatting, import organization, explicit `any` and the TypeScript suppression around `smartypants`. |
| `npm run stylelint` | **Failed.** 129 errors and zero warnings, including legacy selector, color, formatting and deprecated property findings. |

The first sandboxed build and Astro Check attempts could not resolve the Cloudinary API. The results above are from retries with network access. No fix scripts, dependency updates or application edits were run.
