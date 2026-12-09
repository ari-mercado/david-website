# Desktop Recent Work reference

## Scope and acceptance criteria

- Match the supplied desktop arrangement with four rounded, white-framed photos tilted at the same angle and slightly overlapping from left to right.
- Keep the orange captions legible at the lower left of each frame. Continue using the current photos, their localized labels and their portfolio links.
- Apply the change from the existing 64rem breakpoint and verify the shared component on both homepages at desktop, tablet and phone widths.

## Implementation and verification

- The desktop frames use a 5:4 aspect ratio, a 4° counterclockwise rotation and a 3px white border. The captions rotate with the frames and allow for the overlap from the following card. The third picture retains its localized Entry Update caption.
- Chrome verified English and Spanish at 390, 820, 1023, 1024, 1440 and 1920 CSS pixels. All four photos loaded at every width. Verified visible captions, localized links, the two-column layout below 64rem and the overlapping row at desktop widths. Neither page had horizontal overflow.
- The production build, Astro type check, all nine tests, component Stylelint and `git diff --check` passed.
- The local preview remains on port 4322. The pre-existing link-preview edits are still in this working tree. The previously created feature worktrees are separate from this follow-up.
