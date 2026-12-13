# Desktop carousel controls

**Branch** `feature/about-section-reference`.

## Scope and acceptance criteria

- Center the desktop arrows, toolbar, close button, counter and thumbnails in the same bounded area. Allow a small margin outside the widest fitted photo in the current carousel.
- Keep the controls steady as photos change and recalculate their placement when the viewport changes. Preserve the existing image fit, zoom and phone and tablet controls.
- Verify both homepages at desktop, tablet and phone widths, including arrow navigation, zoom, Escape and focus return.

## Verification

- The desktop controls share a width of up to 128px more than the widest fitted slide. The width is capped by the viewport, and the arrow positions stay steady as the active photo changes. The existing image fit and small-screen control placement are preserved.
- Chrome verified the width and alignment of the arrows, toolbar buttons, counter, close button and thumbnails in both languages at 390, 820, 992, 1440, 1920 and 2560px with a mocked portfolio batch. It also checked click and keyboard navigation, zoom, open-carousel resizing, Escape and focus return. At 1920 × 1000px, the controls spanned 1,250px, leaving 335px at each side.
- Production build, Astro type check, all nine tests, focused Biome and Stylelint, and `git diff --check` passed.
