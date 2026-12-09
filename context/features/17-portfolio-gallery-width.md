# Projects gallery width

## Scope and acceptance criteria

- Center the photo grid on both Projects pages and cap its width at 1,400 CSS pixels. Retain the existing side gutters at narrower widths.
- Verify that the justified rows use the capped grid width, filters still render within it, and neither locale has horizontal overflow at phone, tablet or desktop sizes.

## Verification

- Chrome verified both Projects pages against the live Cloudinary catalog at 390, 820, 1440, 1456, 1920 and 2560 CSS pixels. The grid measured 366px, 779px and 1,384px at the three narrower widths and 1,400px from 1456px upward. The grid stayed centered, the first row filled the available width and both filters and photo tiles stayed within the page.
- All nine tests, focused Stylelint, Astro Check and `git diff --check` passed.
