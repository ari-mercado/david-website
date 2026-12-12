# Rebuild roadmap

The current feature and review status live in [current-feature.md](current-feature.md). Open a short feature record in `context/features/` before implementation. Record scope and acceptance criteria first, then decisions, checks, screenshot comparisons where applicable, and blockers. Review each completed feature before starting the next.

| Phase | Feature | Exit criteria |
| --- | --- | --- |
| 1 | Discovery | **Complete.** Branch established, source and references reviewed, three-way Cloudinary baseline captured, checks recorded and Foundation proposed. |
| 2 | [Foundation](features/01-foundation.md) | **Complete.** Native locale routing and metadata wired, existing English routes and galleries verified, initial tokens defined and checks recorded. |
| 3 | [Cloudinary and project catalog](features/02-cloudinary-catalog.md) | **Complete.** Migrated the 12 galleries and 537 photos with verified route, order and path parity. Tested pagination, failure handling, responsive delivery and lightbox behavior. Recorded cover and featured photo choices for review. |
| 4 | [Shared layout and navigation](features/03-shared-layout.md) | **Complete.** Shared header, footer and CTA serve both locales. Verified keyboard and narrow-screen navigation, locale pairs and gallery parity. Approved artwork, phone and social links remain owner inputs. |
| 5 | [Homepage and contact](features/04-homepage.md) | Match the homepage blueprint with the brief's full copy, authentic assets and responsive section behavior. Confirm featured project links. Set up and verify real form delivery, validation and feedback against an approved recipient on a preview. |
| 6 | [Projects listing and details](features/05-projects.md) | Retained as the previous feature record. The bilingual portfolio replaces the listing and individual detail views. |
| 7 | [Bilingual photo portfolio](features/06-portfolio.md) | Verify dynamic folder categories, both locales, justified rows, batch loading, lightbox controls, legacy redirects and three-hour Vercel regeneration. |
| 8 | Spanish localization review | Review Spanish interface, contact form feedback, metadata and accessibility text. Verify the language switch on both homepages and portfolios and review the category translations. |
| 9 | Release QA and Vercel preview | Verify both locales, galleries, project redirects, image loading, contact delivery, accessibility, layout, motion preferences, metadata and sitemap. Run all supported checks, compare desktop/tablet/mobile screenshots with references, and review the full diff against `main`. Prepare the branch for a pull request. |
| 10 | Owner review and release | Share the preview, verification results and outstanding issues. Wait for explicit approval before merging or deploying to production. |

Contact and brand confirmations can be collected before their implementation phases. The release depends on a working estimate flow, verified business information and a confirmed production domain. See the [release acceptance criteria](../CODEX-BRIEF.md#release-acceptance-criteria).

The [integrated homepage portfolio](features/integrated-portfolio/README.md) supersedes the standalone Phase 7 portfolio. Its landing pages, API cache and redirects require the integrated feature’s preview verification before release.
