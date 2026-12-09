# Featured Recent Work photos

## Scope and acceptance criteria

- Replace the four Recent Work photos in both languages with photos from the top-level Cloudinary `featured` folder. Preserve their orange captions, the responsive card layouts and the separate About photo.
- Link each card to the matching category on the localized Projects page. Keep the section button pointed at the complete portfolio.
- Verify the selected photos, the image-to-category mapping, and the filter selection after navigation in both languages at phone, tablet and desktop widths.
- For the caption and destination follow-up, rename Entry Update to Flooring and link Interior Renovation to the existing House Remodel filter in both languages.

## Photo and category assignments

The Cloudinary `featured` folder contained 18 photos during review and supplied no category tags, context or structured metadata. The homepage uses the four verified, versioned Featured delivery URLs with explicit category IDs. This keeps the homepage static and keeps the image, caption and filter paired when other photos are added to Featured. Update the [homepage photo settings](../../src/data/home-photos.ts) when replacing a selected photo or changing its category.

| Orange caption | Featured public ID | Projects filter | Evidence |
| --- | --- | --- | --- |
| Kitchen Remodel | `Copy_of_IMG_7300_mxam3k` | Kitchens | The Featured photo visibly shows a finished kitchen. The Kitchens filter exists and contains kitchen work. |
| Bathroom Renovation | `Copy_of_IMG_7207_mhi6ph` | Bathrooms | The photo matches `Copy_of_IMG_7207_s0u5ae` in Bathrooms. |
| Flooring | `Copy_of_IMG_7294_khdoqx` | Laminate Flooring | The photo shows the entry and flooring and matches `IMG_7294_gthmpb` in Laminate Flooring. |
| Interior Renovation | `Copy_of_IMG_7295_wp0fni` | House Remodel | The owner selected the House Remodel destination. The Featured photo also matches `IMG_7295_kqxdwq` in Irvine Flooring and Bathrooms. |

## Verification

- Chrome loaded all four Featured photos with their orange captions in English and Spanish at 320, 390, 820, 1024 and 1440 CSS pixels. Checked the phone and tablet grids, overlapping desktop row, About photo and View All Projects destination.
- Clicked Bathroom Renovation from both homepages and opened the other six localized category links. Each destination selected the expected filter and rendered photos from that category.
- The production build, Astro Check, all nine tests, focused Biome and Stylelint checks, and `git diff --check` passed.
- For the follow-up, Chrome verified Flooring and Pisos at 390, 820 and 1440 CSS pixels. Clicking Interior Renovation opened House Remodel in English and Remodelación de casas in Spanish, with the corresponding photos. The Flooring card opened the localized Laminate Flooring category. Astro Check, focused Biome and `git diff --check` passed.
