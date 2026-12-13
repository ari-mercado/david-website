# Current feature

## Phase 1 · Discovery

**Status:** Complete on `redesign/datox-v2`.

- Preserved the original brief and design PNGs. Verified local `main` against GitHub before branching.
- Audited every current route and the Cloudinary folder, query, pagination, rendering and failure paths. Verified the 12 detail routes and exact ordered gallery IDs and original delivery URLs across the deployed HTML, a fresh production build and the Admin API.
- Recorded local build, type-check and lint results, and the difference between the deployed and source behavior at `/projects/`.
- Established branch and feature instructions, documented the architecture and captured the [roadmap](roadmap.md) and [image snapshot](project-image-baseline.json).

## Phase 2 · Foundation

**Status:** Complete on `redesign/datox-v2`. Ready for review.

- Configured native Astro locales, wired the shared route and navigation helpers, and added the initial CSS tokens and metadata inputs.
- Verified the existing English navigation at desktop, tablet and mobile widths. Tested Spanish route equivalents in a temporary Astro fixture. The app will serve Spanish pages as their templates and translations are implemented.
- Both production builds match the discovery snapshot across all 12 projects and 537 photos. Repo-wide checks still report legacy findings. See the [Foundation verification record](features/01-foundation.md).

## Phase 3 · Cloudinary project catalog

**Status:** Complete on `redesign/datox-v2`. Ready for review.

- Verified catalog parity before switching the detail routes. All 12 galleries and 537 photos retained their associations, order and versioned paths. Original links now use HTTPS.
- Browser checks covered responsive thumbnails, keyboard navigation, focus return, deep links and the no-JavaScript link fallback. The catalog report records legacy diagnostics.
- Recorded a cover choice for each project and homepage photo candidates for review. See the [Cloudinary catalog verification record](features/02-cloudinary-catalog.md).

## Phase 4 · Shared layout and navigation

**Status:** Complete on `redesign/datox-v2`. Ready for review.

- Added the shared dark header and footer, estimate links, accessible mobile disclosure and skip link.
- Wired the language switch on both homepages and all 12 detail routes. Verified reciprocal metadata and complete gallery parity in both locales.
- Verified the shared navigation at five viewport widths, including mobile navigation with JavaScript disabled. See the [shared layout verification record](features/03-shared-layout.md).

## Phase 5 · Homepage and contact

**Status:** The bilingual homepage layout and responsive polish are approved. The owner supplied the business phone, social profiles and estimate recipient. The phone and profiles are configured in the app. The EmailJS feature below supersedes the original Netlify delivery setup. [Homepage feature record](features/04-homepage.md)

## Phase 6 · Projects listing and details

**Status:** Project photography is temporarily paused after the owner removed the Cloudinary folders. The listings and 12 detail routes per locale were retained with local project data during that pause. Phase 7 supersedes those views. [Projects feature record](features/05-projects.md)

## Phase 7 · Bilingual photo portfolio

**Status:** Implemented and locally verified on `redesign/projects-page`. Ready for review. Native fullscreen and Vercel edge regeneration remain pending.

- The localized listings now display Cloudinary folder categories, justified responsive photos and a full-size PhotoSwipe carousel. Legacy detail links redirect to the same-language portfolio.
- The gallery now extends to the viewport edges, with larger phone photos and compact, wrapping category buttons.
- The landing-page hero, navigation, footer and Recent Work links now lead to the localized portfolio. Recent Work and About use selected Cloudinary portfolio photos.
- The Projects hero can display up to three photographs from Cloudinary’s top-level `featured` folder as a decorative collage.
- See the [portfolio feature record](features/06-portfolio.md) for design references, implementation, Cloudinary maintenance and verification.

## EmailJS contact form

**Status:** Implemented and verified with mocked delivery on `feature/emailjs-contact-form`. Live inbox verification is pending. See the [form integration record](features/07-emailjs-contact.md) for verification and Vercel setup.

Owner confirmations for the business details and deployment settings are tracked in the [audit](codebase-audit.md).

## Browser title and shared-link preview

**Status:** Complete and locally verified on `feature/link-preview`. The December 9 public check confirmed the previous version is still live. Deployment requires approval, and the live text-message check follows deployment. See the [link preview feature record](features/08-link-preview.md).

## Desktop Recent Work reference

**Status:** Complete and locally verified on `feature/recent-work-reference`. The running preview on port 4322 shows the updated desktop layout in both languages. See the [desktop reference feature record](features/13-recent-work-reference.md).

## Phone homepage headline

**Status:** Complete and locally verified on `feature/phone-hero-heading`. The running preview on port 4322 shows the larger homepage heading at phone widths in both languages. See the [phone headline feature record](features/14-phone-hero-heading.md).

## Recent Work button height

**Status:** Complete and locally verified on `feature/recent-work-button-height`. The running preview on port 4322 shows the taller button in both languages. See the [button height feature record](features/15-recent-work-button-height.md).

## Phone Recent Work photos

**Status:** The phone grid side inset is complete and locally verified on `feature/phone-recent-work-photos`. Port 4322 shows the 2×2 grid with small side insets on both homepages at phone widths. See the [phone photo feature record](features/16-phone-recent-work-photos.md).

## Projects gallery width

**Status:** Complete and locally verified on `feature/portfolio-gallery-width`. Both Projects pages on port 4322 use the centered 1,400px limit. See the [gallery width feature record](features/17-portfolio-gallery-width.md).

## Phone body copy

**Status:** Complete and locally verified on `feature/phone-body-copy`. The preview on port 4322 shows the smaller body copy at phone widths in both languages. See the [phone body copy feature record](features/18-phone-body-copy.md).

## Phone About photo

**Status:** Complete and locally verified on `feature/phone-about-photo`. Both homepages on port 4322 show the wider, taller About photo at phone widths. See the [phone About photo feature record](features/19-phone-about-photo.md).

## Featured Recent Work photos

**Status:** Complete and locally verified on `feature/recent-work-featured-photos`. Both homepages on port 4322 show the four selected Cloudinary Featured photos, the updated Flooring caption and the localized House Remodel link for Interior Renovation. See the [featured photos feature record](features/20-recent-work-featured-photos.md).

## Integrated homepage portfolio

**Status:** Complete and locally verified on `feature/integrated-portfolio`. Ready for review. Hosted cache behavior, deployed redirects and live EmailJS inbox delivery remain pending an approved preview.

- Both landing pages use the three verified Cloudinary hero assets and load Projects on demand. Existing localized Projects URLs redirect to the new section.
- Chrome verified both locales, deferred loading, justified rows, the carousel and mocked EmailJS delivery. The five preserved sections match the baseline at desktop, tablet and phone widths.
- Median mobile Lighthouse performance improved from 94 to 97 and LCP from 2.86s to 2.03s. See the [feature plan and verification record](features/integrated-portfolio/README.md) for the complete results and preview checks.
- The desktop Projects photo grid aligns with the navbar logo and language switch. Both locales passed browser verification on the active feature branch.
- The desktop Services cards share the gallery’s navbar alignment and use flat white surfaces with square, borderless edges. The update is locally verified in both locales.
- The desktop Projects gallery keeps its justified widths with thumbnails 10% shorter. Verified both locales against the narrow-screen and desktop baselines.

## About section reference

**Status:** Complete and locally verified on `feature/about-section-reference`. The English and Spanish homepages show the updated layout and matching repository collage on port 4322. See the [About feature record](features/21-about-section-reference.md).

- The phone collage’s orange backing is tucked behind its top-left corner. Verified the phone treatment and tablet transition in both locales.
- The About DATOX, Our Services and Service Areas labels use the site’s primary orange in both locales. Verified at desktop, tablet and phone widths.

## Desktop hero photo size

**Status:** Complete and locally verified on `feature/about-section-reference`. The second desktop enlargement brings the collage to 900 × 359px at a 1440px viewport in both languages. See the [desktop hero photo feature record](features/22-desktop-hero-photo-size.md).

## Desktop carousel controls

**Status:** Complete and locally verified on `feature/about-section-reference`. All desktop controls share a centered width based on the widest fitted photo. See the [desktop carousel feature record](features/23-desktop-carousel-controls.md).

## Desktop hero heading

**Status:** Complete and locally verified on `feature/about-section-reference`. Both homepages on port 4322 stack the collage below the hero text and buttons under 1170px. The English heading keeps “and Remodeling” together at the tested widths. See the [desktop hero heading feature record](features/24-desktop-hero-heading.md).
