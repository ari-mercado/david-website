# Phone body copy

## Scope and acceptance criteria

- Below the existing 48rem phone breakpoint, reduce summaries, descriptions, text entered in the estimate fields and supporting messages to 1rem across both languages.
- Preserve title, subheading and eyebrow sizes. Keep navigation labels, buttons and other compact labels at their existing sizes.
- Verify both homepages, Projects pages and estimate confirmations at phone, tablet and desktop widths. Verify that tablet and desktop text sizes match the baseline.

## Implementation and verification

- The shared body text token is 1rem below 48rem. The estimate feedback and portfolio fallback descriptions also use the token at that breakpoint.
- Compared Chrome measurements before and after on all six pages at 320, 390, 767, 768, 820 and 1440 CSS pixels. The updated phone paragraphs, estimate field text and empty-field labels measured 16px. The measured headings, subheadings, eyebrows, control labels and captions matched the baseline, as did all measured typography at 768px and wider. No horizontal overflow appeared.
- The production build, Astro Check, nine tests, focused Stylelint and `git diff --check` passed.
