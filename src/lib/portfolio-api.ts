import type { PortfolioBatch } from "./portfolio-catalog";
import {
  portfolioCategoryPattern,
  portfolioSettings,
} from "./portfolio-settings";

type BatchSize =
  | typeof portfolioSettings.phoneBatchSize
  | typeof portfolioSettings.desktopBatchSize;

const batches = new Map<string, Promise<PortfolioBatch | undefined>>();

export function getPortfolioBatchSize(): BatchSize {
  return matchMedia(portfolioSettings.phoneBreakpoint).matches
    ? portfolioSettings.phoneBatchSize
    : portfolioSettings.desktopBatchSize;
}

// A missing category is distinct from an upstream failure. A failed request can
// always be attempted again. Concurrent callers reuse the same request.
export function fetchPortfolioBatch(
  category: string,
  size: BatchSize,
  page = 0,
) {
  if (!portfolioCategoryPattern.test(category))
    return Promise.resolve(undefined);
  const url = `/api/portfolio/${category}/${size}/${page}.json`;
  let batch = batches.get(url);
  if (!batch) {
    batch = fetch(url)
      .then((response) => {
        if (response.status === 404) {
          batches.delete(url);
          return undefined;
        }
        if (!response.ok) throw new Error("Portfolio unavailable");
        return response.json() as Promise<PortfolioBatch>;
      })
      .catch((error) => {
        batches.delete(url);
        throw error;
      });
    batches.set(url, batch);
  }
  return batch;
}

export function categoryFromLocation() {
  return new URLSearchParams(location.search).get("category") || "all";
}

export function updatePortfolioLocation(
  category: string,
  mode: "push" | "replace",
) {
  const url = new URL(location.href);
  if (category === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", category);
  url.hash = "projects";
  if (url.href === location.href) return;
  if (mode === "push") history.pushState(history.state, "", url);
  else history.replaceState(history.state, "", url);
}
