import assert from "node:assert/strict";
import { test } from "node:test";
import {
  allPortfolioPhotos,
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
            folders: ["projects/Bathrooms", "featured", "archive/Other"].map(
              (path) => ({ path }),
            ),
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
  const categories = await loadPortfolio(source(), 20);
  assert.deepEqual(
    categories.map(({ id }) => id),
    ["bathrooms", "kitchens"],
  );
  assert.deepEqual(
    categories.map(({ folder }) => folder),
    ["projects/Bathrooms", "projects/Kitchens"],
  );
  const all = allPortfolioPhotos(categories);
  assert.deepEqual(
    all.map(({ id }) => id),
    ["b", "shared", "k"],
  );
  assert.deepEqual(
    categories.map(({ labels }) => labels.es),
    ["Baños", "Cocinas"],
  );
  assert.deepEqual(
    categories.map(({ images }) => images.map(({ id }) => id)),
    [
      ["b", "shared"],
      ["shared", "k"],
    ],
  );
  assert.equal(all[0].alt, "Existing Cloudinary alt");
  assert.deepEqual(Object.keys(all[0]).sort(), [
    "alt",
    "height",
    "id",
    "originalUrl",
    "width",
  ]);
});

for (const limit of [
  portfolioSettings.developmentLimit,
  portfolioSettings.productionLimit,
]) {
  test(`paginates only as needed to return ${limit} eligible unique images`, async () => {
    const requested: number[] = [];
    const categories = await loadPortfolio(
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
  const categories = await loadPortfolio(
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
    [],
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

test("skips resources without an immutable asset ID and keeps raw fallback labels", async () => {
  const folder = "projects/New_Untranslated-Category";
  const categories = await loadPortfolio(
    source({
      async folders() {
        return { folders: [{ path: folder }] };
      },
      async resources() {
        return {
          resources: [
            { ...photo("no-asset-id", folder), asset_id: undefined },
            photo("valid-asset-id", folder),
          ],
        };
      },
    }),
    20,
  );
  assert.equal(categories[0].id, "new-untranslated-category");
  assert.equal(categories[0].labels.es, "New_Untranslated-Category");
  assert.equal(categories[0].images.length, 1);
  assert.equal(categories[0].images[0].id, "valid-asset-id");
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

test("desktop portrait rows keep their justified widths and trim 10% of their height", () => {
  const asset = photo("portrait");
  const image = { originalUrl: asset.secure_url, width: 1200, height: 1600 };
  const photos = Array.from({ length: 12 }, () => image);
  const width = 1320;
  const gap = 8;
  const row = layoutPortfolio(photos, width, gap, 1440).slice(0, 4);

  assert.ok(row.every(({ height }) => Math.abs(height - 388.8) < 0.001));
  assert.ok(
    Math.abs(row.reduce((sum, tile) => sum + tile.width, gap * 3) - width) <
      0.001,
  );
});
