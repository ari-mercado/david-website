# DATOX Construction — controlled Astro rebuild

## Mission
Modernize the existing hand-written Astro website for a small Orange County general contractor. You may completely rewrite the application, components, CSS and architecture. Preserve the results of the existing application, not necessarily its implementation. Keep it simple, maintainable and scalable without enterprise abstractions.

Repository: https://github.com/ari-mercado/david-website/
Existing homepage: https://peppy-travesseiro-bb8dd1.netlify.app/landing/
Existing projects: https://peppy-travesseiro-bb8dd1.netlify.app/projects/
Visual inspiration: https://www.grayscaleautomotive.com/ (inspiration only; do not copy business content).

## Design references
Read `context/designs/homepage.png` and `context/designs/projects.png` before implementation. These are visual blueprints, not website assets. Never embed the mockups or crop their illustrative photos for use on the website. Written requirements override mockup text, spacing and placeholder details. Use the existing DATOX logo, real project photographs and actual hero collage from the repository. Remove the old man-working background. Do not use stock or generated construction photos.

## Phase 1 — discovery (current assignment)
- Inspect the local repository, package manager, source, routes, assets, configuration, contact mechanism and deployment. Check Git status; preserve uncommitted user work. Work on a dedicated redesign branch, never overwrite main.
- Understand Cloudinary end to end: credentials, folder/public IDs, queries, pagination, transformations, cover selection, ordering, gallery associations, build-time/runtime behavior and failure handling. Inventory all current projects, routes, covers and gallery counts where accessible. Preserve a baseline for comparison.
- Run existing non-mutating checks, lint, type checks and build using the established package manager. Record failures and missing configuration without exposing secrets.
- Create or update AGENTS.md, context/project-overview.md, context/codebase-audit.md, context/current-feature.md and context/roadmap.md. Keep documentation practical; record architecture decisions, verified facts versus assumptions, acceptance criteria, progress and completed features. Preserve existing instructions. Keep this brief and mockups as the redesign specification.
- Propose a clean architecture and dependency plan. Do not refactor obsolete presentation code merely to discard it later.
- Stop after discovery and documentation for review. No application rewrite, package upgrades, remote asset changes, commits, pushes or deployments in this phase. Subsequent phases require approval to start.

## Technical direction for subsequent phases
Use Astro, TypeScript and CSS. Prefer static rendering and minimal client JS. Existing dependencies reportedly include Open Props, Astro Cloudinary, Cloudinary, Lucide Astro, Fancyapps UI, Poppins, Sharp, Astro Sitemap, Biome, Stylelint and Husky; verify locally. Keep useful dependencies; update or replace only with justification and checks. No React or Tailwind required. Keep Netlify deployment compatible. Separate data/integration code from presentation; use shared layouts, components, locale dictionaries and a single project data source. Suggested directories: components/{layout,common,home,projects}, layouts, lib, data, i18n, styles, pages, assets. Adapt rather than enforce this structure.

## Cloudinary and preservation
You may rewrite the integration after proving parity. Preserve every existing project, original identifiers, covers, image associations, order, gallery behavior and existing URLs (or intentional redirects if necessary). Never delete, rename, move or modify remote assets. Never expose API secrets to client code, logs or Git. Use appropriate responsive image transformations, dimensions, lazy loading below fold and optimized hero loading. Avoid duplicate network requests. Do not silently publish empty galleries on retrieval failure. Verify all projects and images against the baseline before retiring legacy code. Use the same data for Recent Work, project listing and detail pages. No invented project dates or descriptions.

## Shared visual system
Charcoal/black surfaces, vivid orange accents, white and light gray backgrounds. Starting tokens: #181B1E, #252A2F, #FF6600, #F4F4F5, #FFFFFF; adjust for contrast and existing branding. Retain Poppins if appropriate. Strong headings, readable body, consistent max-widths and generous responsive section padding; do not copy the compressed spacing of the mockup. Use Open Props for tokens and concave quarter-circle cutout corners on service and project cards (verify available shape utilities; use CSS masking if necessary). Subtle shadows, orange icons, accessible focus and hover states, reduced motion. Use real semantic HTML, not screenshot-based layouts.

## Header and navigation
Dark shared header: DATOX logo, orange outlined Call Us button between logo and Services, Services / Projects / About Us / Contact, orange Instagram / Facebook / YouTube icons, globe + ES language switcher at far right (EN on Spanish pages). Logo goes home; phone uses verified tel link. Services, About Us and Contact scroll to homepage sections; from other pages link to localized homepage anchors. Projects goes to dedicated listing and is active there. Responsive accessible mobile menu. Social links are ordinary verified profile links only; no API integration or feeds.

## Homepage
### Hero
Dark left panel, authentic existing collage on right with diagonal transition, not vertical. Eyebrow: GENERAL CONTRACTOR • ORANGE COUNTY. H1: Construction and Remodeling You Can Trust. Supporting copy: Quality construction, renovation, and project management for homes and businesses throughout Orange County. Primary orange Request an Estimate links to contact; outlined View Our Projects links to listing. Use actual collage asset (existing deployed reference: https://peppy-travesseiro-bb8dd1.netlify.app/_astro/collage1.DfZS4tVP_ZjqpVo.webp). Avoid clipping important content on mobile.

### Our Services
Light gray background, centered heading and introduction. Four white cards on desktop, responsive stacking, concave corners, subtle shadow, left-aligned text, smaller orange icons and short orange bottom accents. Use this full copy rather than abbreviated mockup text:

Our Services

We provide construction and remodeling services for homeowners and businesses, from updating a single room to coordinating a full renovation.

**Commercial Construction** — We build and renovate commercial spaces, including offices, retail stores, and other business facilities. Our work includes interior build-outs and improvements tailored to how your business uses the space.

**Residential Construction** — We help homeowners build new living spaces and improve the ones they already have. From new construction to home improvements, we focus on practical layouts, careful installation, and well-executed finishes.

**Remodeling & Renovations** — We remodel kitchens, bathrooms, and other interior spaces. Depending on the project, our work can include cabinetry, tile, drywall, painting, and plumbing or electrical updates.

**Project Management** — We coordinate schedules, materials, and trades throughout construction. We keep you informed about progress, upcoming decisions, and any changes that affect the scope, cost, or timeline.

### Recent Work
Dark full-width band. Left heading Recent Work, short introduction and outlined View All Projects button. Right four actual project photos with consistent slight tilt/skew, slight overlap, white borders and orange labels (Kitchen Remodel, Bathroom Renovation, Entry Update, Interior Renovation where verified). Link to corresponding real projects. No orange divider. On small screens use a readable non-overlapping arrangement. Do not imply chronology unless known.

### About
White/light section. Smaller authentic project photo on left with orange diagonal accent; right eyebrow About DATOX and heading Local Expertise. Quality Craftsmanship. Suggested copy: DATOX Construction is an Orange County-based general contracting company focused on quality, reliability, and attention to detail. We work closely with our clients to bring their vision to life, whether it is a remodel, renovation, or a new construction project. Four orange value icons: Quality Craftsmanship, Honest Communication, Attention to Detail, Personal Service.

### Service areas
Light band, orange location icon, Proudly Serving Orange County. Mention verified communities only; proposed Irvine, Lake Forest, Mission Viejo, Laguna Hills, Ladera Ranch and Rancho Santa Margarita require confirmation. Keep general Orange County copy if unverified.

### Contact
Dark section, heading Let’s Build Your Project, short invitation to discuss a project, verified phone button, form with Name, Phone, Email and Project Details, Request an Estimate submit. No orange divider. Preserve or implement real delivery using the existing supported mechanism; validate fields, accessible labels, success/error states, spam protection as appropriate. Never fake success. Do not claim free/no-obligation estimates unless confirmed. Flag missing backend or contact details.

### Footer
Dark shared footer with logo, navigation, orange social icons, thin divider and small copyright © [current year] DATOX Construction. All Rights Reserved.

## Projects page
Shared header, Projects active. Short dark hero with left-aligned Our Projects and copy: A look at some of our recent construction and remodeling projects throughout Orange County. Authentic kitchen photo on right with diagonal transition. No orange divider or OUR WORK eyebrow in hero.
Light gray gallery, centered filter pills All Projects (default orange), Kitchens, Bathrooms, Home Renovations, Exterior Work. Filters are a proposed new feature; derive categories from verified project data, flag ambiguous mappings, support keyboard and active state. Three columns desktop, two tablet, one mobile. Straight white cards with concave corners, subtle shadow, consistent photo aspect ratio, title strip and orange arrow. Entire card links to existing project detail. Preserve exact existing project identities and order; original labels below are the baseline (verify locally):

1. Ashley Pisos Y Bano
2. Bano Anaheim
3. Bano Ashley Bombero
4. Cambio De Carpeta Y Pintura
5. Cocina Santa Ana
6. Laguna Beach Porche
7. Laguna Hills House Remodel
8. Laguna Niguel Remodel
9. Mission Viejo Pared
10. Pavers
11. Pintura Casa Fuera
12. Puerta Dana Point

Do not infer actual cover photos from mockup imagery. Keep existing original titles/IDs in data; add separate verified localized display labels if appropriate. Bottom dark CTA: Let’s Build Your Project, short invitation and orange Call Us button; orange diagonal divider as in projects mockup. Shared footer.

## Individual project pages
No separate approved mockup. Derive a consistent layout from the design system: localized title, back-to-projects link, authentic photo gallery, accessible lightbox (retain Fancyapps if suitable), responsive optimized images and contact CTA. Preserve all original images and routes. No fabricated descriptions or before/after claims.

## Internationalization
Plan native Astro i18n from foundation. English default, Spanish localized routes (e.g. /es/projects/), preserve existing /landing/ and project routes or document redirects. Translate entire interface, navigation, buttons, service text, contact labels, validation messages, metadata and accessibility labels. Keep project identifiers and image data shared. Language switch goes to equivalent current page, including detail pages; remember explicit preference without overriding deliberate URL choices or forcing redirects. No automatic translation widget. Correct html lang, canonical and hreflang, localized sitemap. Verify translations, particularly ambiguous project titles.

## Out of scope
Testimonials, social API feeds, CMS, authentication, database, invented licenses or marketing claims. Confirm phone, license, social URLs, specific service areas, production domain and estimate terms against existing source or owner before publishing. Mockup phone is a placeholder and must never be used.

## Roadmap after discovery
1. Foundation: architecture, dependencies, locale routing and tokens.
2. Cloudinary/project data: verify parity with original site before replacing integration.
3. Shared layout and components.
4. Homepage implementation against mockup.
5. Projects listing, filters and detail galleries.
6. Complete Spanish localization.
7. QA, SEO, accessibility, performance and Netlify preview.
8. Owner review and approved production release.

For each feature: document scope and acceptance criteria in context/features/, update current-feature.md, implement focused changes, run relevant checks, inspect desktop/tablet/mobile, summarize decisions and blockers, stop for review. Do not commit/push/deploy without approval. Avoid unnecessary subagents or tooling.

## Release acceptance criteria
All original projects, images and links work; both locales work; navigation and real contact flow tested; no exposed secrets; no fake images or business claims; responsive layouts without horizontal overflow; keyboard-accessible controls and galleries; sensible contrast and reduced motion; valid metadata and sitemap with verified production domain; build, lint and type checks pass or documented pre-existing blockers; no avoidable client JS. Compare screenshots with supplied references and report deviations. Do not claim verification you could not perform.

Start with Phase 1 only. Return discovery findings, Cloudinary inventory, baseline checks, proposed architecture, documentation changes, risks and next feature acceptance criteria. Wait for my approval before implementing the rebuild.
