import { getRelativeLocaleUrl } from "astro:i18n";
import { defaultLocale, type Locale } from "./config";

type HomeSection = "header" | "services" | "about" | "contact";

export type SiteRoute =
  | { kind: "home" }
  | { kind: "estimate-received" }
  | { kind: "projects" }
  | { kind: "project"; slug: string };

export function homePath(locale: Locale, section?: HomeSection) {
  const path = getRelativeLocaleUrl(
    locale,
    locale === defaultLocale ? "landing" : undefined,
  );

  return section ? `${path}#${section}` : path;
}

export function projectsPath(locale: Locale) {
  return getRelativeLocaleUrl(locale, "projects");
}

export function estimateReceivedPath(locale: Locale) {
  return getRelativeLocaleUrl(locale, "estimate-received");
}

export function projectPath(locale: Locale, slug: string) {
  return getRelativeLocaleUrl(locale, `projects/${encodeURIComponent(slug)}`);
}

export function sitePath(locale: Locale, route: SiteRoute) {
  switch (route.kind) {
    case "home":
      return homePath(locale);
    case "estimate-received":
      return estimateReceivedPath(locale);
    case "projects":
      return projectsPath(locale);
    case "project":
      return projectPath(locale, route.slug);
  }
}
