import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n/config";
import { portfolioSettings } from "./src/lib/portfolio-settings";

const siteUrl = process.env.SITE_URL;
const site = siteUrl && URL.canParse(siteUrl) ? new URL(siteUrl) : undefined;

if (
  siteUrl &&
  (!site || site.href !== `${site.origin}/` || site.protocol !== "https:")
) {
  throw new Error(
    "SITE_URL must be an HTTPS origin without credentials, a path, query, or fragment.",
  );
}

export default defineConfig({
  adapter: vercel({
    isr: {
      expiration: portfolioSettings.revalidateSeconds,
      exclude: [
        "/projects/[project]/[...rest]",
        "/es/projects/[project]/[...rest]",
      ],
    },
  }),
  site: site?.origin,
  redirects: {
    "/": { status: 301, destination: "/landing" },
  },
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: {
    enabled: false,
  },
  integrations: site
    ? [
        sitemap({
          filter: (page) =>
            !new URL(page).pathname.endsWith("/estimate-received/"),
        }),
      ]
    : [],
  vite: { optimizeDeps: { include: ["photoswipe"] } },
  prefetch: true,
});
