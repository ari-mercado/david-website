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

**Status:** The bilingual homepage layout and responsive polish are approved. The owner supplied the business phone, social profiles and estimate recipient. The phone and profiles are configured in the app. Estimate delivery awaits Netlify form detection, notification setup and verification. [Homepage feature record](features/04-homepage.md)

## Phase 6 · Projects listing and details

**Status:** The bilingual listing is complete and ready for review. It uses the approved Projects reference, all 12 existing galleries, and accessible category filters. The detail-page redesign is the next Projects step. [Projects feature record](features/05-projects.md)

Owner confirmations for the business details and deployment settings are tracked in the [audit](codebase-audit.md).
