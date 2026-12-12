import type { APIContext } from "astro";
import type { Locale } from "~/i18n/config";
import { projectsAnchorPath } from "~/i18n/routes";
import { portfolioCategoryPattern } from "./portfolio-settings";

export function redirectPortfolio(
  { url, redirect }: APIContext,
  locale: Locale,
) {
  const category = url.searchParams.get("category");
  return redirect(
    projectsAnchorPath(
      locale,
      category && portfolioCategoryPattern.test(category)
        ? category
        : undefined,
    ),
    301,
  );
}
