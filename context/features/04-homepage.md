# Homepage and contact

**Status:** In progress on `redesign/datox-v2`.

## Current scope

Pin the shared navigation to the top and rebuild the homepage hero, Our Services, Recent Work, About, Service Areas and Contact in English and Spanish. Use `src/assets/collage3.webp` for the hero and authentic catalog photos for Recent Work and About. The shared navigation and footer use the owner-supplied social profiles.

## Acceptance criteria for the hero

- [x] The shared header stays at the top while the page scrolls. The site reserves space for anchor targets and keeps the mobile menu usable when scrolled.
- [x] When the mobile navbar is visible, the homepage logo aligns with the Recent Work and Contact headings. Chrome verified the alignment and mobile menu in both languages from 320 to 991 px, plus desktop header geometry from 992 to 1440 px.
- [x] The mobile language button uses a 1px border. The globe switches to a loading spinner during navigation. Chrome verified the border, loading state, reduced-motion behavior, section links and Back navigation at 320, 390 and 1440 px.
- [x] The homepage has one localized hero heading, an estimate link, and `collage3.webp` filling the panel up to the desktop divider. The hero Projects button remains visible during the temporary pause in homepage Projects navigation.
- [x] The hero has a minimum height of 70% of the dynamic viewport. The hero can grow to fit the copy and buttons on especially short viewports. On narrower screens a full-width card centers the hero text and both buttons. It shares the Service Cards’ vertical padding and uses 0.25rem less padding on each side for a wider text area, with a larger heading and a description capped at 36ch. The card shade peaks at its top edge, fades vertically above and below that point, and is even from left to right. A lighter fade softens the exposed collage toward the top and bottom. Chrome verified the card, desktop divider and collage coverage in both languages at eleven viewport sizes.
- [x] Static build passed with 29 pages. Chrome verified both languages at 320, 390, 768, 1024 and 1440 px, including the estimate anchor, language switch, mobile disclosure and diagonal clearance. All 537 gallery links per locale still match the catalog baseline.
- [x] The static build passed with the 70% height on mobile and desktop. Chrome verified viewport-based heights, panel coverage and button clearance in both languages at eleven viewport sizes.
- [x] The hero card uses a center-out radial fade from 48rem up to 86rem. Chrome verified the tablet gradient and both breakpoints in English and Spanish.
- [x] Below 86rem, the full-width hero centers the heading, description and buttons based on viewport width. At 86rem and wider, the hero copy shares the 80rem desktop content grid with the Services cards, Recent Work, About, Contact and footer. The desktop heading and controls use fixed rem sizes, and the collage shares the hero copy’s grid row in a centered 86rem frame over the full-width dark background. Chrome verified the final alignment and collage in both languages through 3440 px with project photos paused.
- [x] The hero buttons form an equal-width vertical stack with a 0.875rem gap on phones and tablets and 1.125rem on desktop. Below 48rem, the stack expands nearly to the viewport edges. Tablets and desktops size the stack to the button labels. Chrome verified both locales and the transition at 767 and 768 px.
- [x] Instagram, Facebook and YouTube links sit below the hero buttons, with a 0.5rem gap between their controls. The hero icons are 1.5 times the width and height of the shared navbar and footer icons. On desktop, the first icon’s left edge aligns with the buttons. Chrome verified the supplied destinations, size and responsive placement in both languages down to 320 px.

Astro serves responsive WebP versions of `collage3.webp` up to its native width of 1333 px. The image scales proportionally to fill its panel, with edge cropping that varies by viewport.

## Acceptance criteria for Our Services

- [x] The section uses a centered introduction and white cards with a 1px light gray outline that follows the concave corners. Each card has one orange icon and a bottom accent. Chrome verified the outline shape at phone, tablet and desktop widths.
- [x] Each language gets four service cards for Commercial Construction, Residential Construction, Remodeling & Renovations, and Project Management. The cards stack on phones and use two columns on tablets and four on desktop. The hero and homepage metadata describe construction and renovation. Chrome verified the cards and layout in both languages at seven widths from 320 to 1440 px.
- [x] The existing Services links reach the section below the sticky header in both languages. The approved hero stays as it is.

The 29-page build passed, and focused Biome and Stylelint checks passed. Chrome verified the layouts, copy and navigation in both languages at 320, 390, 768, 1024 and 1440 px. Follow-ups added more outer space and made both gaps inside each Service Card equal, at 0.625rem below 64rem and 0.75rem on desktop.

## Acceptance criteria for Recent Work

- [x] The section sits directly after Our Services. It follows the reference's dark band, outlined Projects button, and overlapping, angled cards with white borders and orange labels on desktop. On narrower screens the cards remain flat and separate.
- [x] Each card uses a verified photo from its project. The captions describe the work without asserting dates. The project gallery and listing destinations are defined for both languages.
- [x] The production build and focused Biome and Stylelint checks passed. The project galleries contain the selected photos. The navbar, hero, Recent Work cards and button, and footer keep their Projects controls visible with navigation temporarily disabled on both homepages. Set `homeProjectLinksEnabled` in [navigation.ts](../../src/i18n/navigation.ts) to `true` to restore the links.

The desktop layout uses a wide, overlapping photo row and a compact button. Recent Work and Our Services share a responsive section padding of 3.5rem to 4.5rem on both edges. Chrome checks covered both languages at 320, 390, 768, 1024 and 1440 px.

Recent Work and About use 0.625rem before the heading and 0.5rem before the summary, increasing to 0.75rem and 0.625rem at 64rem. Service Areas uses the same heading gap and applies the summary spacing as block padding to preserve its side-by-side layout. Chrome verified the spacing in both languages at seven widths from 320 to 1440 px.

The Recent Work summary adds 0.75rem of bottom padding before the View All Projects button. The button spans the copy column and uses 0.875rem text. Chrome verified the spacing, width and type in both languages at phone, tablet and desktop widths.

| Card | Existing project | Cloudinary public ID |
| --- | --- | --- |
| Kitchen Remodel | Laguna Hills House Remodel | `IMG_9621_jfkv1g` |
| Bathroom Renovation | Bano Ashley Bombero | `IMG_6295_ula6vt` |
| Entry Update | Mission Viejo Pared | `IMG_0106_jpjccr` |
| Interior Renovation | Cambio De Carpeta Y Pintura | `IMG_3464_fj2pnu` |

## Acceptance criteria for About

- [x] The section sits directly after Recent Work, with a light background, project photo, copy and four orange value icons. Below the 62rem mobile navbar breakpoint, the values panel uses the photo as its CSS background, with a dark overlay and white labels. From 62rem to 64rem, the standalone photo has a diagonal accent. At 64rem and wider, its 12px vertical orange border aligns with the left edge of the Recent Work text. Chrome verified both layouts and photo delivery in both languages from 320 to 1920 px.
- [x] Both languages use the brief's company description. The photo comes from the Ashley Pisos Y Bano gallery, with Cloudinary public ID `IMG_7301_odq5gz`.
- [x] The existing About links scroll to the localized section beneath the sticky header. Chrome verified layout, image delivery, labels and navigation in both languages at 320, 390, 768, 1024 and 1440 px. At 1024 px the English section is about 240 px tall, compared with 233 px in the mockup.

About and Service Areas use the shared homepage section padding above About and below Service Areas. They keep their original spacing at the boundary between them. Chrome verified both outer edges, the unchanged spacing between the sections, and the unchanged hero, Contact and service-card padding at 320, 390, 768, 1024 and 1440 px in both languages. The 31-page production build and focused Biome and Stylelint checks passed.

## Acceptance criteria for Service Areas

- [x] The band sits between About and Contact, with a thin light gray divider above it. It uses a light background, orange location pin, slim desktop divider and gray palm silhouettes. The copy stacks on small screens.
- [x] Both languages name Orange County as the verified service area. Individual cities require owner confirmation.
- [x] On desktop, the orange location pin’s visible left edge aligns with the About photo border and the Recent Work text. Chrome verified alignment in both languages at 1024, 1440 and 1920 px.
- [x] Service Areas shares its bottom padding with the outer edges of the other homepage sections listed above. Its top padding retains the existing spacing below About.

## Acceptance criteria for Contact and estimates

- [x] The contact section uses the reference's dark treatment, short invitation, four labeled fields and orange estimate button. All existing estimate and contact links reach the localized form at `#contact`.
- [x] The Contact heading aligns with the visible left edge of the Service Areas pin. Contact uses the shared 3.5rem to 4.5rem top padding and 7rem to 9rem bottom padding after absorbing the homepage footer’s top spacing. Chrome verified alignment, padding and form preview behavior in both languages at seven widths from 320 to 1920 px.
- [x] Form rows use a 1rem gap. Below 48rem, the Contact intro uses a 1rem gap after the heading and 1.25rem before the phone button. At 48rem and wider, the heading and phone button align with the top field and the bottom of Request an Estimate, with equal gaps around the description. Feedback sits below the form. Chrome verified the alignment in both languages, including after a feedback message and textarea resize.
- [x] Both lines of the homepage footer logo align with the Contact heading. Chrome verified the alignment in both languages at seven widths from 320 to 1920 px and confirmed the Projects footer retained its layout.
- [x] The homepage has no horizontal divider at the Contact–footer boundary or above the copyright. The copyright uses 0.625rem text. Chrome verified both changes in both languages from 320 to 1920 px.
- [x] The homepage footer has zero outer block padding. Its footer row and copyright line provide internal spacing. Chrome verified the padding in both languages from 320 to 1920 px.
- [x] The homepage footer shares the Service Areas light gray background and uses dark text and a darker orange accent. Chrome verified the matching backgrounds in both languages from 320 to 1920 px, plus the social icon colors and keyboard focus at 390 and 1440 px.
- [x] The mobile footer has equal 0.75rem gaps between the logo, navigation, social icons when present, and copyright. Chrome verified the gaps in both languages with and without the preview social icons.
- [x] The forms use stable field names, validation and a honeypot. The English and Spanish forms are named `estimate-en` and `estimate-es` so Netlify can route each to its own confirmation page. The form keeps entered details after an unsuccessful submission. Native submissions reach localized confirmation pages with JavaScript disabled. The confirmation pages are excluded from the sitemap and marked noindex. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) · [Netlify spam filters](https://docs.netlify.com/manage/forms/spam-filters/)
- [x] The 31-page production build, Astro Check and focused linters passed. Chrome verified both languages at 320, 390, 768, 1024 and 1440 px. A local fixture exercised validation, a rejected submission, an unexpected HTML response, retry, acknowledged success and native posting. The fixture does not send requests to Netlify. Repo-wide Biome and Stylelint still report existing findings.
- [x] The owner-supplied business phone enables Call Us links. While form delivery is disabled, Request an Estimate shows a localized preview message.
- [ ] The owner supplied the estimate recipient. Configure it under Forms → Submission notifications for `estimate-en` and `estimate-es`. Enable form detection and set `ESTIMATE_FORM_ENABLED=true` for the intended Netlify build, then verify both forms reach the dashboard and recipient after deploy approval. [Netlify form notifications](https://docs.netlify.com/manage/forms/notifications/)

## Homepage polish verification

The 31-page production build, Astro Check and focused Biome and Stylelint checks passed. Chrome verified the homepage hero at eleven viewport sizes and the Projects listing and filters at five widths in both languages. All 12 galleries and their 537 ordered Cloudinary links per locale matched the previous build and the discovery snapshot. Repository-wide lint still flags six Biome errors and 31 Stylelint errors in untouched files.

During the [temporary photo pause](05-projects.md#temporary-photo-pause), the local hero collage continues to render. About retains its copy and value icons, and Recent Work retains its copy and Projects button. Cloudinary photos are omitted until the catalog is re-enabled.

Body copy uses a shared 1.125rem to 1.25rem size across the homepage, estimate form, Projects calls to action and estimate confirmation. The Projects hero introduction uses 1.125rem to 1.4375rem. Taller estimate fields accommodate larger entry text and labels. Chrome verified the increased copy sizes, heading sizes and field fit in both languages at 320, 390, 768, 1024 and 1440 px.
