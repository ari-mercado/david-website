# Recent Work button height

## Scope and acceptance criteria

- Increase the minimum height of the Recent Work portfolio link to 3rem at every viewport width.
- Verify the button width, centered label and localized destination on both homepages at phone, tablet and desktop widths.

## Verification

- Chrome measured a 48px height on both homepages at 320, 390, 820, 1024 and 1440 CSS pixels. The link still fills its text column and points to the equivalent localized portfolio.
- Focused Stylelint, Astro Check and `git diff --check` passed.
