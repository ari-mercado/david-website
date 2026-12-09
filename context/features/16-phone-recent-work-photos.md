# Phone Recent Work photos

## Scope and acceptance criteria

- Below the existing 48rem phone breakpoint, stack the four Recent Work photos in one column. Each photo should span the viewport with a 0.375rem gap between photos.
- Keep the captions, localized portfolio links and visible keyboard focus. Use responsive sources sized for the wider phone photos.
- Verify both homepages across phone, tablet and desktop widths. The tablet grid and overlapping desktop row retain their existing geometry.

## Implementation and verification

- The phone gallery extends through the section’s side gutters. Cards use square, borderless edges and inset focus outlines. The heading, summary and button retain the section gutters.
- Chrome verified both languages at 320, 390, 767, 768, 820, 1024 and 1440 CSS pixels. The phone photos filled the viewport with 6px gaps and no horizontal overflow. All four images loaded at 390px with the appropriate responsive source, and the tablet and desktop layouts used their existing breakpoints.
- The production build, Astro type check, all nine tests, component Stylelint and `git diff --check` passed.

## Two-column follow-up

- Replace the phone stack with two columns and two rows, keeping the gallery flush with both viewport edges and the 6px gaps. Retain the captions, keyboard focus, localized links and tablet and desktop layouts.
- Chrome verified both languages at 320, 390, 767, 768, 820, 1024 and 1440 CSS pixels. Both rows meet the viewport edges on phones, with 6px gaps in both directions and captions contained within their photos. All four images loaded at 390px. The tablet grid and desktop row retained their existing geometry.
- Astro Check, focused Stylelint and `git diff --check` passed.

## Side inset follow-up

- Add 0.5rem of space between each side of the phone viewport and the 2×2 grid, keeping the 0.375rem spacing between photos.
- Chrome confirmed 8px side insets and 6px gaps at 320, 390 and 767 CSS pixels in both languages. The tablet and desktop layouts retained their existing dimensions at 768, 820, 1024 and 1440 CSS pixels. Focused Stylelint and `git diff --check` passed.
