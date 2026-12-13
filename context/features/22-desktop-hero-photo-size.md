# Desktop hero photo size

**Branch** `feature/about-section-reference`, which also holds the previously verified About changes for local review.

## Scope and acceptance criteria

- Enlarge all three hero photos proportionally from the existing 992px desktop breakpoint. Keep the collage framing and overlap and leave enough clearance around the headline and the right viewport edge.
- Keep the phone and tablet layout and image source sizes in place. Check the layout and image loading on both homepages and run the production build and focused checks.

## Verification

- All three cards grow by approximately 8% in both dimensions on desktop. At 1440px, the collage bounds grew from 758 × 302px to 818 × 326px. The collage sits slightly farther left to preserve space at the right edge, and the desktop responsive image sizes follow the larger frames.
- Chrome checked the production build in English and Spanish at 390, 820, 991, 992, 1024, 1280, 1440, 1536 and 1920px using local copies of the three Cloudinary photos. The cards fit beside the copy without clipping or horizontal overflow at the tested desktop widths. Phone and tablet geometry matched the prior layout. Screenshots are in `/private/tmp/datox-desktop-hero-{en,es}-{992,1440}.png`.
- Production build, Astro type check, all nine tests, focused Stylelint and `git diff --check` passed.

## Second size increase

Increase the desktop collage again and give it more of the hero row. Verify all three frames grow, remain inside the viewport, and leave room for the localized title and buttons. Compare with the first enlargement at the same viewport widths.

- The collage now measures 900 × 359px at a 1440px viewport, up from 818 × 326px. The desktop copy column gives the collage more room, and the collage sits closer to the copy while keeping its original angles and overlap. The center and side image source sizes follow the enlarged frames.
- Chrome verified both locales at 390, 820, 991, 992, 1024, 1280, 1440, 1465, 1536 and 1920px using the local copies of the project photos. The desktop photos cleared the copy and viewport edges. Phone and tablet measurements matched the previous layout. The production build, Astro type check, focused Stylelint and `git diff --check` passed.
