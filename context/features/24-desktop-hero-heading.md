# Desktop hero heading

**Branch** `feature/about-section-reference`.

## Scope and acceptance criteria

- Keep “and Remodeling” together on the desktop English homepage. Give the headline more room by shifting the collage right where the phrase needs extra width.
- Preserve the desktop photo dimensions and keep all three photos inside the viewport. Verify both homepages at desktop, tablet and phone widths.

## Verification

- From 1536px, the hero copy takes three-eighths of the grid. At 1920px the collage moves 32px right and all three photo frames retain their dimensions. The layout below 1536px matches the baseline at the sampled widths.
- Chrome checked both homepages at 16 viewport widths from 390px to 2560px, using local copies of the three Cloudinary photos. The English phrase stayed on one line at every sampled desktop width. All desktop photos cleared the headline and the viewport edge in both locales.
- The production build, Astro type check, all nine tests, focused Stylelint and `git diff --check` passed. The Astro dev server is running on port 4322 for review.

## Stacked hero at narrower widths

- Stack the collage below the hero copy and buttons under 1170px to give both languages more room. Keep the side-by-side layout and existing photo dimensions from 1170px upward.
- Verify the transition and check for horizontal overflow, copy overlap and wrapped button labels at tablet widths in both languages.

Chrome checked both homepages at 19 widths from 320px to 2560px. At 1169px the collage sits below the copy and both buttons share a row in each language. At 1170px the collage sits beside the copy. The English heading kept “and Remodeling” together throughout the sampled widths, and both locales kept each button label on one line. The stacked photo source hints now follow the wider photo frames.

The production build, Astro type check, all nine tests, focused Stylelint and `git diff --check` passed. The dev server on port 4322 serves the updated layout.
