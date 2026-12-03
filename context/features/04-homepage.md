# Homepage and contact

**Status:** In progress on `redesign/datox-v2`.

## Current scope

Pin the shared navigation to the top and rebuild the homepage hero, Our Services, Recent Work, About, Service Areas and Contact in English and Spanish. Use `src/assets/collage3.webp` for the hero and authentic catalog photos for Recent Work and About. Social profiles will be configured during final review.

## Acceptance criteria for the hero

- [x] The shared header stays at the top while the page scrolls. The site reserves space for anchor targets and keeps the mobile menu usable when scrolled.
- [x] The homepage has one localized hero heading, the approved English copy, working estimate and Projects links, and `collage3.webp` filling the panel up to the desktop divider.
- [x] The desktop hero follows the proportions of the approved homepage design. At its 1024 px reference width, the English hero is about 297 px tall. On narrower screens the collage fills the area behind the copy with a dark overlay.
- [x] Static build passed with 29 pages. Chrome verified both languages at 320, 390, 768, 1024 and 1440 px, including the estimate anchor, language switch, mobile disclosure and diagonal clearance. All 537 gallery links per locale still match the catalog baseline.
- [x] The static build passed after matching the reference proportions. Chrome verified the hero height at the reference width, panel coverage and button clearance in both languages at eleven viewport sizes.

Astro serves responsive WebP versions of `collage3.webp` up to its native width of 1333 px. The image scales proportionally to fill its panel, with edge cropping that varies by viewport.

## Acceptance criteria for Our Services

- [x] The section follows the light reference treatment with a centered introduction, white cards, concave corners, one orange icon per card and bottom accents.
- [x] Each language gets the short introduction and four concise service summaries to match the approved design's compact cards. The cards form four columns on desktop, two on tablets and one on phones.
- [x] The existing Services links reach the section below the sticky header in both languages. The approved hero stays as it is.

The 29-page build passed, and focused Biome and Stylelint checks passed. Chrome verified the layouts, copy and navigation in both languages at 320, 390, 768, 1024 and 1440 px. At the 1024 px reference width the English section is 348 px tall and its cards are approximately 195 px tall. The mockup measures 350 px and 194 px respectively.

## Acceptance criteria for Recent Work

- [x] The section sits directly after Our Services. It follows the reference's dark band, outlined Projects button, and overlapping, angled cards with white borders and orange labels on desktop. On narrower screens the cards remain flat and separate.
- [x] Each card uses a verified photo from its linked project. The captions describe the work without asserting dates. The cards and button use the corresponding English or Spanish routes.
- [x] The 29-page build and focused Biome and Stylelint checks passed. Chrome verified photo delivery and card layouts in both languages at 320, 390, 768, 1024 and 1440 px. The linked galleries contain the selected photos. View All Projects uses the existing route, which redirects to the first project until the listing is built.

The follow-up shortened the desktop band, widened the photo row, increased the card angle and overlap, and tightened the button to better match the reference. A subsequent live build and Chrome checks at 320, 390, 768, 1024 and 1440 px verified the updated layout in both languages. At 1024 px the English band is approximately 162 px tall, compared with 166 px in the mockup.

| Card | Existing project | Cloudinary public ID |
| --- | --- | --- |
| Kitchen Remodel | Laguna Hills House Remodel | `IMG_9621_jfkv1g` |
| Bathroom Renovation | Bano Ashley Bombero | `IMG_6295_ula6vt` |
| Entry Update | Mission Viejo Pared | `IMG_0106_jpjccr` |
| Interior Renovation | Cambio De Carpeta Y Pintura | `IMG_3464_fj2pnu` |

## Acceptance criteria for About

- [x] The section sits directly after Recent Work. The light background, left photo with a diagonal orange accent, vertical divider, copy and four orange value icons follow the reference. Smaller screens stack the photo and copy and keep the values in two columns.
- [x] Both languages use the brief's company description. The photo comes from the Ashley Pisos Y Bano gallery, with Cloudinary public ID `IMG_7301_odq5gz`.
- [x] The existing About links scroll to the localized section beneath the sticky header. Chrome verified layout, image delivery, labels and navigation in both languages at 320, 390, 768, 1024 and 1440 px. At 1024 px the English section is about 240 px tall, compared with 233 px in the mockup.

The 29-page production build and focused Biome and Stylelint checks passed at this milestone.

## Acceptance criteria for Service Areas

- [x] The band sits between About and Contact. It uses the reference's light background, orange location pin, slim desktop divider and gray palm silhouettes. The copy stacks on small screens.
- [x] Both languages name Orange County as the verified service area. Individual cities require owner confirmation.
- [x] The 29-page production build and focused Biome and Stylelint checks passed. Chrome verified both languages at 320, 390, 768, 1024 and 1440 px. At the reference width of 1024 px, both versions of the band measure 108 px tall, matching the mockup.

## Acceptance criteria for Contact and estimates

- [x] The contact section uses the reference's dark treatment, short invitation, four labeled fields and orange estimate button. All existing estimate and contact links reach the localized form at `#contact`.
- [x] The forms use stable field names, validation and a honeypot. The English and Spanish forms are named `estimate-en` and `estimate-es` so Netlify can route each to its own confirmation page. The form keeps entered details after an unsuccessful submission. Native submissions reach localized confirmation pages with JavaScript disabled. The confirmation pages are excluded from the sitemap and marked noindex. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) · [Netlify spam filters](https://docs.netlify.com/manage/forms/spam-filters/)
- [x] The 31-page production build, Astro Check and focused linters passed. Chrome verified both languages at 320, 390, 768, 1024 and 1440 px. A local fixture exercised validation, a rejected submission, an unexpected HTML response, retry, acknowledged success and native posting. The fixture does not send requests to Netlify. Repo-wide Biome and Stylelint still report existing findings.
- [x] Keep the form in UI preview mode while the contact details are pending. Clicking Request an Estimate shows a localized preview message without a submission. The local Call Us treatment is non-dialing until the phone is confirmed.
- [ ] Delivery is deferred until the owner provides the recipient and approves a preview. At that point set `ESTIMATE_FORM_ENABLED=true` for the intended Netlify build, enable Forms detection, and verify that both forms reach the dashboard and the approved notification recipient. [Netlify form notifications](https://docs.netlify.com/manage/forms/notifications/)
