# Projects listing

**Status:** Complete on `redesign/datox-v2`. Ready for review.

The English and Spanish Projects listing follows the [approved Projects reference](../designs/projects.png). It replaces the redirects at `/projects/` and `/es/projects/`. Project detail redesign and review are separate work.

## Temporary photo pause

With `projectPhotosEnabled` set to `false` in [projects.server.ts](../../src/lib/projects.server.ts), the build skips Cloudinary and preserves the project routes, titles, and filters from local data. Project detail pages display a localized availability message. Set the flag to `true` after the folders and required photos are restored to resume the existing catalog checks and galleries.

## Acceptance criteria

- The shared header marks Projects active. The short dark hero uses a photo of the Laguna Hills kitchen with a white diagonal divider.
- All 12 cards appear in catalog order and link to their existing detail routes. The cards use project photos, concave corners, a white title strip and orange arrows. They form three columns on desktop, two on tablets and one on phones.
- The category buttons support keyboard activation, indicate the selected filter and announce the result count. All project links remain available without JavaScript.
- The bottom CTA uses the design's orange diagonal accent and links to the localized estimate UI while the business phone is pending. The local design preview shows Call Us as inactive.

## Photo and category choices

Project names, slugs, gallery images and catalog covers retain their original values. The listing uses different photos from the same galleries for Ashley Pisos Y Bano (`IMG_7275_vkknzv`), Bano Ashley Bombero (`IMG_6294_l2kvzd`) and Cambio De Carpeta Y Pintura (`IMG_3464_fj2pnu`) to show the bathroom and interior work more clearly.

Some projects appear under more than one category. Laguna Hills and Laguna Niguel show kitchens and bathrooms as part of broader home remodeling. Ashley Pisos Y Bano appears under Bathrooms and Home Renovations for its bath and flooring work. Mission Viejo Pared goes under Home Renovations based on the documented interior entry. Its exterior scope still needs owner confirmation.

## Verification

The 31-page production build, Astro Check and focused lint checks passed. Chrome verified both language versions at 320, 390, 768, 1024 and 1440 px. Checks covered every filter, keyboard activation, responsive columns, cover loading, detail navigation and the full list with JavaScript disabled. All 537 original photo IDs and versioned URLs remain in baseline gallery order in both languages.
