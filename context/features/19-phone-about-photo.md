# Phone About photo

## Scope and acceptance criteria

- Below the existing 48rem phone breakpoint, extend the About photo panel to both viewport edges and give it 1.5rem more vertical padding in total.
- Keep the four value icons and labels over the authentic photo. Verify that the headline and description retain their side gutters, and verify both locales at phone, tablet and desktop widths.

## Verification

- Chrome checked English and Spanish at 320, 390, 767, 768, 820, 992, 1024 and 1440 CSS pixels. The phone panel reached both viewport edges and measured about 216px tall with all four labels inside it. The image loaded at 390px in each language, and neither page had horizontal overflow.
- The inset tablet panel and standalone desktop photo kept their existing layouts. Astro Check, focused Stylelint and `git diff --check` passed.
