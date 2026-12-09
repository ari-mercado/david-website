# Phone homepage headline

## Scope and acceptance criteria

- Increase the homepage hero heading size below the existing 48rem phone breakpoint in English and Spanish.
- Verify that the full heading fits at narrow phone widths and that tablet and desktop keep their existing heading size.

## Verification

- The shared phone heading scales from 2.5rem to 3rem, up from 2.25rem at the default font size. The new rule uses the hero’s existing phone breakpoint.
- Chrome verified both locales at 320, 390, 430, 767, 768, 820, 1024 and 1440 CSS pixels. The headings fit with no horizontal overflow, the buttons remained inside the hero, and the existing heading sizes applied at 768px and wider.
- The production build, Astro type check, all nine tests, focused Stylelint and `git diff --check` passed.
