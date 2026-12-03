# Shared layout and navigation

**Status:** Complete on `redesign/datox-v2`. Ready for review.

## Scope

Introduce the shared dark header and footer, estimate links, accessible mobile navigation and the locale switch. Wire the existing homepage and gallery templates into both locales. Keep the current project entry redirects through this milestone. The redesigned homepage, project listing, estimate delivery and full content translation remain their own features.

## Acceptance criteria

- [x] The header and footer use the brief's charcoal, orange and type tokens. Links reach existing routes or homepage fragments. The Projects section is visibly current on gallery pages.
- [x] The mobile disclosure works with pointer and keyboard. Verified navigation with JavaScript disabled, focus visibility, Escape to close, and the skip link.
- [x] Locale switches reach equivalent home and detail pages. Verified original slugs and gallery order, matching alternate metadata, saved explicit preferences and direct URL precedence.
- [x] Built the static site and verified the galleries and shared navigation at desktop, tablet and mobile widths. Recorded outstanding brand and contact inputs.

## Implementation decisions

- The shared layout supplies the header, footer, skip link, main landmark and metadata. The header uses a native disclosure on narrow screens. A small enhancement closes it on Escape or link activation and returns keyboard focus to the menu summary on Escape.
- One route model generates the menu, canonical URL, hreflang and language switch. Both homepages and all 12 detail pages have live equivalents. The language switch preserves a matching homepage section and records explicit selections in browser storage. Direct URLs control which language appears.
- The two Projects entry routes continue to reach their respective Ashley gallery. The redesigned listing will replace those redirects in the Projects feature. The Spanish shell, gallery link labels, estimate CTA and metadata are translated. The interim Spanish homepage identifies its reused English body copy with `lang="en"`.
- The shared header uses a typeset DATOX Construction mark. The development server shows the Call Us control and all three social icons for comparison with the design. Controls with unconfirmed destinations are disabled in development. In the production build, the header links to each locale's contact section until the phone number is configured, and social icons appear as verified profile URLs are added to [business data](../../src/data/business.ts). The approved wordmark file is also pending. Form delivery is part of the homepage and contact feature.
- The shared shell uses native document navigation. Fancybox continues to own photo history on detail pages. The legacy homepage keeps its collage and presentation. Small sizing changes in About and Contact prevent the legacy content from widening the new layout on narrow screens.

## Verification

| Check | Result |
| --- | --- |
| Static build | Passed. Generated 29 pages. Checked localized canonical URLs, reciprocal hreflang, the sitemap's English and Spanish route sets and all 13 home and detail pairs. |
| Photo parity and lightbox | Matched all 537 ordered image IDs and original versioned paths in each locale. Responsive images, keyboard operation, focus return and existing photo links passed in Chrome. |
| Navigation | Passed in Chrome at 1440, 992, 768, 390 and 320 CSS pixels. Verified narrow pages stay within the viewport, the skip link receives visible focus and jumps to main, mobile disclosure closes on Escape, homepage fragments carry across languages, and each gallery's language switch keeps its project. The native mobile disclosure and project link also passed with JavaScript disabled. |
| Visual review | Compared both mockups at their 1024 px desktop width. Tightened the header, strengthened and resized the wordmark, added group dividers and compact orange outlines, centered the footer navigation and extended the copyright rule across the footer. The live development preview showed the full phone and social groups at 390, 992, 1024 and 1440 px in both locales. The production build excludes inactive preview controls. |
| Checks | Focused Biome and Stylelint passed. Astro Check reports the legacy contact-form error and one hint. Repo-wide Biome reports 8 errors and 1 info. Stylelint reports 108 legacy errors, down from 126. |
