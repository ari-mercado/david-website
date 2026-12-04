# DATOX website development

Read [CODEX-BRIEF.md](CODEX-BRIEF.md) first. It defines the redesign, approved references, scope and release criteria. Use [the project overview](context/project-overview.md), [the audit](context/codebase-audit.md), [the current feature](context/current-feature.md) and [the roadmap](context/roadmap.md) to resume work.

## Branch and feature workflow

- Work on the branch for the active feature listed in [the current feature](context/current-feature.md). Check the working tree before editing and preserve existing work. Keep `main` intact and stop if a Git conflict risks data loss.
- Work on one approved feature at a time. Define its scope and acceptance criteria in `context/features/`, then update `context/current-feature.md` with its status, key decisions and any blockers.
- Use npm with the existing lockfile. Run the relevant non-fixing checks, verify changed pages at desktop, tablet and mobile sizes, and record results or pre-existing failures. Check both locales for shared functionality. Mark each feature complete after verification and stop for review.
- Use focused Conventional Commits at verified milestones when the active phase authorizes commits. Obtain explicit approval before pushing, merging or deploying. Keep credentials, environment files and other sensitive data out of Git and logs.

## Project constraints

- Use Astro, TypeScript, CSS and native Astro locale routing. Favor static pages and progressive enhancement. Share the portfolio catalog across English and Spanish. Keep the homepage photo settings independent.
- Keep Cloudinary Admin API calls and credentials server-side. Preserve published project URLs through localized redirects. The [discovery snapshot](context/project-image-baseline.json) records the retired project catalog. Follow the [portfolio feature record](context/features/06-portfolio.md) for the current category source and cache. Remote assets must stay intact.
- Use the repository collage and authentic project photos. The supplied PNGs are reference material. Use verified logo assets, contact details, social links and business claims.
- Keep changes scoped to the feature. Document behavior changes, evidence, assumptions and any release blockers in the feature record.
