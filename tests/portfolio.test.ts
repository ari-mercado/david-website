import assert from "node:assert/strict";
import { test } from "node:test";
import {
  galleryData,
  loadPortfolio,
  type PortfolioSource,
} from "../src/lib/portfolio-catalog.ts";
import {
  justifyPhotos,
  layoutPortfolio,
  photoSources,
} from "../src/lib/portfolio-layout.ts";
import { portfolioSettings } from "../src/lib/portfolio-settings.ts";

function photo(id: string, assetFolder = "projects/Bathrooms") {
  const publicId = `photos/${id}`;
  return {
    asset_id: id,
    asset_folder: assetFolder,
    public_id: publicId,
    version: 1,
    format: "jpg",
    secure_url: `https://res.cloudinary.com/datox-test/image/upload/v1/${publicId}.jpg`,
    width: 1200,
    height: 800,
    context: { custom: { alt: "Existing Cloudinary alt" } },
  };
}

function source(override: Partial<PortfolioSource> = {}): PortfolioSource {
  return {
    cloudName: "datox-test",
    mode: "dynamic",
    async folders(cursor) {
      return cursor
        ? {
            folders: [
              "projects/Empty",
              "projects/Kitchens",
              "projects/Kitchens/Hidden",
            ].map((path) => ({ path })),
          }
        : {
            folders: [
              "projects/Bathrooms",
              "projects/Featured",
              "archive/Other",
            ].map((path) => ({ path })),
            next_cursor: "next",
          };
    },
    async resources(folder) {
      if (folder === "projects/Bathrooms")
        return { resources: [photo("b"), photo("shared")] };
      if (folder === "projects/Kitchens")
        return { resources: [photo("shared", folder), photo("k", folder)] };
      assert.equal(folder, "projects/Empty");
      return { resources: [] };
    },
    ...override,
  };
}

test("discovers immediate categories, excludes Featured and empty folders from the gallery, and shares round-robin data", async () => {
  const { categories } = await loadPortfolio(source(), 20);
  assert.deepEqual(
    categories.map(({ id }) => id),
    ["bathrooms", "kitchens"],
  );
  assert.deepEqual(
    categories.map(({ folder }) => folder),
    ["projects/Bathrooms", "projects/Kitchens"],
  );
  const english = galleryData(categories, "en");
  const spanish = galleryData(categories, "es");
  assert.deepEqual(english.all, [0, 1, 2]);
  assert.deepEqual(
    spanish.categories.map(({ label }) => label),
    ["Baños", "Cocinas"],
  );
  assert.deepEqual(
    spanish.categories.map(({ photos }) => photos),
    [
      [0, 1],
      [1, 2],
    ],
  );
  assert.equal(english.photos[0].alt, "Existing Cloudinary alt");
  assert.equal("id" in english.photos[0], false);
});

for (const limit of [
  portfolioSettings.developmentLimit,
  portfolioSettings.productionLimit,
]) {
  test(`paginates only as needed to return ${limit} eligible unique images`, async () => {
    const requested: number[] = [];
    const { categories } = await loadPortfolio(
      source({
        async folders() {
          return { folders: [{ path: "projects/Bathrooms" }] };
        },
        async resources(_, remaining, cursor) {
          requested.push(remaining);
          if (!cursor)
            return {
              resources: [
                photo("newest"),
                photo("newest"),
                photo("nested", "projects/Bathrooms/nested"),
                {
                  ...photo("restricted"),
                  secure_url: "https://example.com/restricted.jpg",
                },
              ],
              next_cursor: "second",
            };
          return {
            resources: Array.from({ length: remaining }, (_, index) =>
              photo(String(index)),
            ),
            next_cursor: "never fetched",
          };
        },
      }),
      limit,
    );
    assert.deepEqual(requested, [limit, limit - 1]);
    assert.equal(categories[0].images.length, limit);
    assert.deepEqual(
      categories[0].images.slice(0, 3).map(({ id }) => id),
      ["newest", "0", "1"],
    );
  });
}

test("fixed mode accepts exact public ID folders and uses readable, distinct slugs", async () => {
  const paths = ["projects/Áreas", "projects/Areas"];
  const { categories } = await loadPortfolio(
    source({
      mode: "fixed",
      async folders() {
        return { folders: paths.map((path) => ({ path })) };
      },
      async resources(folder) {
        const asset = photo(folder);
        const publicId = `${folder}/image`;
        return {
          resources: [
            {
              ...asset,
              public_id: publicId,
              asset_folder: undefined,
              secure_url: `https://res.cloudinary.com/datox-test/image/upload/v1/${publicId}.jpg`,
            },
          ],
        };
      },
    }),
    20,
  );
  assert.equal(new Set(categories.map(({ id }) => id)).size, 2);
  assert.ok(categories.every(({ id }) => id.startsWith("areas-")));
  assert.equal(categories[1].labels.es, "Áreas");
});

test("upstream and pagination errors reject while a genuinely empty parent is valid", async () => {
  assert.deepEqual(
    await loadPortfolio(
      source({
        async folders() {
          return { folders: [] };
        },
      }),
      20,
    ),
    { categories: [], featured: [] },
  );
  await assert.rejects(
    loadPortfolio(
      source({
        async folders() {
          throw new Error("unavailable");
        },
      }),
      20,
    ),
    /unavailable/,
  );
  await assert.rejects(
    loadPortfolio(
      source({
        async folders() {
          return { folders: [], next_cursor: "repeat" };
        },
      }),
      20,
    ),
    /cursor/,
  );
});

test("collects up to three distinct photos from the exact Featured folder in source order", async () => {
  const folder = "featured";
  const requests: [string, number, string | undefined][] = [];
  const { categories, featured } = await loadPortfolio(
    source({
      featuredFolder: folder,
      async folders() {
        return { folders: [{ path: "projects/Featured" }] };
      },
      async resources(path, limit, cursor) {
        requests.push([path, limit, cursor]);
        return cursor
          ? {
              resources: [photo("older", folder), photo("oldest", folder)],
              next_cursor: "unused",
            }
          : {
              resources: [
                photo("newest", folder),
                photo("newest", folder),
                photo("nested", `${folder}/nested`),
              ],
              next_cursor: "page2",
            };
      },
    }),
    20,
  );

  assert.deepEqual(requests, [
    [folder, 3, undefined],
    [folder, 2, "page2"],
  ]);
  assert.deepEqual(
    featured.map(({ originalUrl }) => originalUrl.split("/").at(-1)),
    ["newest.jpg", "older.jpg", "oldest.jpg"],
  );
  assert.deepEqual(galleryData(categories, "en").all, []);
});

test("returns a partial Featured collection when fewer photos are available", async () => {
  const folder = "featured";
  const { featured } = await loadPortfolio(
    source({
      featuredFolder: folder,
      async folders() {
        return { folders: [] };
      },
      async resources() {
        return { resources: [photo("only", folder)] };
      },
    }),
    20,
  );
  assert.equal(featured.length, 1);
});

test("completed rows align, incomplete rows remain compact and panoramas fit", () => {
  const landscape = photo("one");
  const image = { originalUrl: landscape.secure_url, width: 1200, height: 800 };
  const tiles = justifyPhotos(
    Array.from({ length: 4 }, () => image),
    800,
    185,
    8,
  );
  const [first, second, third, last] = tiles;
  assert.ok(
    Math.abs(first.width + second.width + third.width + 16 - 800) < 0.001,
  );
  assert.equal(first.height, second.height);
  assert.equal(last.height, 185);
  assert.equal(last.width, 277.5);
  assert.ok(
    justifyPhotos([{ ...image, width: 12_000 }], 320, 108, 8)[0].width <= 320,
  );
  const extremes = justifyPhotos(
    [
      { ...image, width: 90, height: 1600 },
      { ...image, width: 12_000 },
    ],
    320,
    108,
    8,
  );
  assert.ok(extremes.every(({ width, height }) => width >= 50 && height >= 44));
  assert.ok(Math.abs(extremes[0].width + extremes[1].width + 8 - 320) < 0.001);
  assert.match(photoSources({ ...image, width: 250 }), /w_250.* 250w$/);
});

test("phone rows use at most two large tiles and fill even a single-photo last row", () => {
  const { secure_url, width, height } = photo("landscape");
  const image = { originalUrl: secure_url, width, height };
  const narrow = layoutPortfolio([image, image, image], 390, 6);
  assert.deepEqual(
    narrow.map(({ width }) => width),
    [192, 192, 390],
  );
  assert.equal(narrow[0].height, narrow[1].height);

  const mixed = layoutPortfolio(
    [
      { ...image, width: 90 },
      { ...image, width: 4000 },
    ],
    320,
    6,
  );
  assert.ok(mixed.every(({ width }) => width >= 320 * 0.28));

  const shortCategory = layoutPortfolio([image, image, image, image], 820, 8);
  assert.deepEqual(
    shortCategory.map(({ width }) => width),
    [406, 406, 406, 406],
  );

  const tablet = layoutPortfolio([image, image, image, image, image], 820, 8);
  assert.ok(
    Math.abs(tablet[0].width + tablet[1].width + tablet[2].width + 16 - 820) <
      0.001,
  );
});
