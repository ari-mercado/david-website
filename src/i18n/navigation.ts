import type { Locale } from "./config";
import { messages } from "./messages";
import { homePath, projectsPath } from "./routes";

export const homeProjectLinksEnabled = false;

export function navigationLinks(locale: Locale) {
  const { projects, services, about, contact } = messages[locale].navigation;

  return [
    { name: services, href: homePath(locale, "services") },
    { name: projects, href: projectsPath(locale), section: "projects" },
    { name: about, href: homePath(locale, "about") },
    { name: contact, href: homePath(locale, "contact") },
  ];
}
