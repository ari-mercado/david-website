# Foundation

**Status:** Complete on `redesign/datox-v2`. Ready for review.

## Scope

Define native Astro routing for English and Spanish, the layout and folder structure needed for shared pages, typed locale dictionaries and route helpers, and the first shared CSS tokens. Keep the project catalog and existing English rendering in place through this milestone. Use the installed dependencies where they meet the requirements. Defer visual page replacement, form delivery, new photo selections and full translation to their feature phases.

## Acceptance criteria

- [x] The production build remains static and compatible with a Netlify `dist/` publish directory. The current Cloudinary integration still generates all 12 English detail routes with the same project and gallery order.
- [x] English remains the unprefixed default. `/` continues to reach `/landing/`, homepage fragments resolve, and the 12 legacy project slugs are unchanged. Tested equivalent English and Spanish home, listing and detail routes in a temporary Astro fixture.
- [x] The shared site layout receives language, title, description, canonical path and alternate routes. Tested language, canonical and alternate metadata for both locales. The publication origin is an explicit deployment input.
- [x] TypeScript locale and dictionary types support shared templates. CSS defines surface, accent, typography, spacing, focus, corner and reduced-motion tokens. Verified color contrast and keyboard focus around a masked card.
- [x] Recorded the build and lint results against the discovery baseline. Verified navigation at desktop, tablet and mobile sizes.

## Decisions

- [Locale helpers](../../src/i18n/routes.ts) generate paths through Astro's native i18n API. The existing menu, footer, hero links and project menu use the helpers. The production route set is English during this milestone. Spanish page templates and the language switch ship through the shared layout, page and localization features.
- [BaseLayout](../../src/layouts/BaseLayout.astro) accepts explicit alternate paths so each page can publish hreflang only when its equivalent pages exist. Set `SITE_URL` as a build environment variable in Netlify to the verified HTTPS production origin. Local builds can omit it. Without it, publication canonicals, Open Graph URLs and sitemap generation are omitted.
- [Design tokens](../../src/styles/tokens.css) introduce a darker orange for text and focus on light surfaces, and charcoal text on bright orange. The tested pairs reach at least 4.93:1. Apply the Open Props mask to the visual inner card and keep the keyboard outline on the outer link.

## Verification

| Check | Result |
| --- | --- |
| Production build | Passed with a test origin and with no origin. Both produced 15 static pages. All 12 detail routes, their project menu order, 537 ordered public IDs and original URL fingerprints match the discovery snapshot. |
| Browser navigation | Headless Chrome passed the homepage entry, Services fragment, Projects entry and gallery-to-gallery navigation at 1440, 768 and 390 CSS pixels. A temporary fixture passed English and Spanish round trips for all three route types, with correct document language and hreflang. Keyboard focus rendered outside the inner card mask. The reduced-motion duration computed to zero. |
| Astro Check | The existing contact-form error and two hints remain, matching discovery. |
| Biome | 12 errors, 4 warnings and 1 info remain, compared with 16 errors, 4 warnings and 1 info at discovery. The focused check for the new locale modules, token file and route wiring passed. |
| Stylelint | 126 existing errors remain, compared with 129 at discovery. The new token stylesheet passes. |
