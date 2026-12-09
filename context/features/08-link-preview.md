# Browser title and shared-link preview

## Scope and acceptance criteria

- Show “Datox Corp” in browser tabs in both languages.
- Show “Datox Corp,” the localized business description and the existing project-photo collage when the homepage is shared in apps that use Open Graph metadata.
- Serve the preview image at an absolute HTTPS URL on the published site. Use an HTTP redirect from the bare domain to the English homepage so messaging apps can reach its metadata.
- Verify the built metadata, image and redirect, then check both languages at desktop, tablet and mobile widths.

## Implementation

- The homepage preview uses the existing English and Spanish business descriptions and a [1200 × 997 JPEG](../../public/link-preview.jpg) derived from the homepage project collage. Both languages use the same image with localized alt text. Portfolio and estimate confirmation previews retain their page-specific headings.
- Share URLs use the configured `SITE_URL` when present. The live site omits canonical metadata, so production builds without that setting use the verified public origin, `https://www.datoxcorp.com`, for share URLs.
- The public root previously returned a 200 with a meta refresh. The Astro redirect now emits a Vercel 301 to `/landing`. Messages can follow the HTTP redirect to read the metadata. [Apple Messages preview guidance](https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages)

## Verification

- The production build, Astro type check, all nine tests and focused Biome and Stylelint checks passed. Repository-wide Biome reported six existing formatting errors. Repository-wide Stylelint reported 17 existing findings in the base and reset styles.
- Verified the generated Vercel redirect and the raw HTML metadata for both homepages, portfolios and estimate confirmation pages. The image response decoded as a JPEG and matched the declared dimensions. Used a mocked Cloudinary catalog for local portfolio rendering.
- Chrome verified both languages at 1440, 820 and 390 CSS pixels. All six pages rendered with the requested browser title, the expected share title and no horizontal overflow.
- On December 9, 2026, all nine tests, Astro Check and focused lint checks passed again. The existing Vercel build contains the 301 redirect, both localized homepage previews and the declared 1200 × 997 JPEG.
- On the public site, `datoxcorp.com` redirects to `www.datoxcorp.com` with HTTP 308. The `www` root serves an HTML refresh with HTTP 200. Both live homepages still show the previous title and `/link-preview.jpg` returns 404.
- Ready for review. Deployment requires approval. Verification from a new text message is pending deployment.
