import type { APIRoute } from "astro";
import { getPortfolio } from "~/lib/portfolio.server";
import type { PortfolioBatch } from "~/lib/portfolio-catalog";
import {
  portfolioCategoryPattern,
  portfolioSettings,
} from "~/lib/portfolio-settings";

export const prerender = false;

const noStore = { "Cache-Control": "no-store" };

export const GET: APIRoute = async ({ params, url }) => {
  const { category = "", size = "", page = "" } = params;
  const batchSize = Number(size);
  const offset = Number(page) * batchSize;
  if (
    !portfolioCategoryPattern.test(category) ||
    (size !== String(portfolioSettings.phoneBatchSize) &&
      size !== String(portfolioSettings.desktopBatchSize)) ||
    !/^(0|[1-9][0-9]*)$/.test(page) ||
    !Number.isSafeInteger(offset + batchSize)
  ) {
    return new Response(null, { status: 404, headers: noStore });
  }

  const canonicalPath = `/api/portfolio/${category}/${size}/${page}.json`;
  if (url.search || url.pathname !== canonicalPath) {
    return new Response(null, {
      status: 308,
      headers: { ...noStore, Location: canonicalPath },
    });
  }

  try {
    const { categories, all, expires } = await getPortfolio();
    const photos =
      category === "all"
        ? all
        : categories.find(({ id }) => id === category)?.images;
    if (!photos) return new Response(null, { status: 404, headers: noStore });

    if (offset > 0 && offset >= photos.length) {
      return Response.json(
        { photos: [], total: photos.length },
        { headers: noStore },
      );
    }

    const batch: PortfolioBatch = {
      photos: photos.slice(offset, offset + batchSize),
      total: photos.length,
      categories:
        offset === 0
          ? categories.map(({ id, labels }) => ({ id, labels }))
          : undefined,
    };

    // Align TTLs for batches first requested at different times in this snapshot.
    // The CDN cache is shared across function instances in a region.
    const freshFor = Math.max(1, Math.floor((expires - Date.now()) / 1000));
    return Response.json(batch, {
      headers: {
        "Cache-Control": "public, max-age=0, must-revalidate",
        "Vercel-CDN-Cache-Control": `public, s-maxage=${freshFor}, stale-while-revalidate=60, stale-if-error=86400`,
      },
    });
  } catch {
    return new Response(null, {
      status: 503,
      headers: { ...noStore, "Retry-After": "60" },
    });
  }
};
