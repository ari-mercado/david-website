import { getSecret } from "astro:env/server";
import { v2 as cloudinary } from "cloudinary";
import { loadPortfolio, type Portfolio } from "./portfolio-catalog";
import { portfolioSettings } from "./portfolio-settings";

const ttl = portfolioSettings.revalidateSeconds * 1000;
interface CatalogSnapshot {
  portfolio: Portfolio;
  expires: number;
  stale: boolean;
}

let cached: CatalogSnapshot | undefined;
let pending: Promise<CatalogSnapshot | undefined> | undefined;

function missingFolder(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  if ("http_code" in error) return error.http_code === 404;
  return "error" in error && missingFolder(error.error);
}

async function fetchPortfolio() {
  const cloudName =
    getSecret("CLOUDINARY_CLOUD_NAME") ||
    getSecret("PUBLIC_CLOUDINARY_CLOUD_NAME");
  const apiKey =
    getSecret("CLOUDINARY_API_KEY") || getSecret("PUBLIC_CLOUDINARY_API_KEY");
  const apiSecret = getSecret("CLOUDINARY_API_SECRET");
  if (!cloudName || !apiKey || !apiSecret)
    throw new Error("Missing portfolio configuration");

  const options = {
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    timeout: 8000,
  };
  cloudinary.config(options);
  const configuration = await cloudinary.api.config({
    ...options,
    settings: true,
  });
  const mode: unknown = configuration.settings?.folder_mode;
  if (mode !== "dynamic" && mode !== "fixed")
    throw new Error("Unknown Cloudinary folder mode");

  // Search provides the same server-side sort and pagination in both folder modes.
  const folderField = mode === "dynamic" ? "asset_folder" : "folder";
  const cap = import.meta.env.DEV
    ? portfolioSettings.developmentLimit
    : portfolioSettings.productionLimit;
  return loadPortfolio(
    {
      cloudName,
      mode,
      featuredFolder: "featured",
      async folders(cursor) {
        try {
          return await cloudinary.api.sub_folders("projects", {
            ...options,
            max_results: 100,
            next_cursor: cursor,
          });
        } catch (error) {
          // A deleted or yet-to-be-created root is a genuinely empty collection.
          if (missingFolder(error)) {
            return { folders: [] };
          }
          throw error;
        }
      },
      resources(folder, limit, cursor) {
        const escaped = folder.replace(/["\\]/g, "\\$&");
        const expression = `resource_type:image AND type:upload AND ${folderField}="${escaped}"`;
        const search = cloudinary.search
          .expression(expression)
          .sort_by("created_at", "desc")
          .sort_by("public_id", "asc")
          .with_field("context")
          .max_results(limit);
        if (cursor) search.next_cursor(cursor);
        return search.execute();
      },
    },
    cap,
  );
}

function getPortfolio() {
  if (cached && cached.expires > Date.now()) return Promise.resolve(cached);
  pending ??= fetchPortfolio()
    .then((portfolio) => {
      cached = { portfolio, expires: Date.now() + ttl, stale: false };
      return cached;
    })
    .catch(() => {
      // SDK errors can contain account details. Keep logs and public failures generic.
      console.warn("Portfolio Cloudinary refresh failed.");
      if (cached)
        cached = { ...cached, expires: Date.now() + 60_000, stale: true };
      return cached;
    })
    .finally(() => {
      pending = undefined;
    });
  return pending;
}

export async function loadPortfolioPage(response: {
  status?: number;
  headers: Headers;
}) {
  const snapshot = await getPortfolio();
  if (!snapshot || snapshot.stale) {
    response.status = 503;
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("Retry-After", "60");
  }
  return snapshot?.portfolio;
}
