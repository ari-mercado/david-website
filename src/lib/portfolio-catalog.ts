import type { Locale } from "../i18n/config";

export interface Photo {
  originalUrl: string;
  width: number;
  height: number;
  alt?: string;
}

interface Asset extends Photo {
  id: string;
  publicId: string;
}

export interface Category {
  id: string;
  folder: string;
  labels: Record<Locale, string>;
  images: Asset[];
}

export interface Portfolio {
  categories: Category[];
  featured: Photo[];
}

export interface GalleryData {
  photos: Photo[];
  all: number[];
  categories: { id: string; label: string; photos: number[] }[];
}

interface Resource {
  asset_id?: string;
  asset_folder?: string;
  folder?: string;
  public_id: string;
  secure_url?: string;
  version?: number;
  format?: string;
  width?: number;
  height?: number;
  status?: string;
  access_mode?: string;
  context?: { custom?: { alt?: string }; alt?: string };
}

export interface PortfolioSource {
  cloudName: string;
  mode: "dynamic" | "fixed";
  featuredFolder?: string;
  folders(cursor?: string): Promise<{
    folders: { path: string }[];
    next_cursor?: string;
  }>;
  resources(
    folder: string,
    limit: number,
    cursor?: string,
  ): Promise<{
    resources: Resource[];
    next_cursor?: string;
  }>;
}

const translations: Record<string, Partial<Record<Locale, string>>> = {
  "bathroom-repiping": { es: "Renovación de tuberías de baño" },
  bathrooms: { es: "Baños" },
  carpeting: { es: "Alfombrado" },
  "dana-point-doors": { es: "Puertas en Dana Point" },
  drywall: { es: "Paneles de yeso" },
  "exterior-painting": { es: "Pintura exterior" },
  "house-remodel": { es: "Remodelación de casas" },
  "irvine-flooring-and-bathrooms": { es: "Pisos y baños en Irvine" },
  kitchens: { es: "Cocinas" },
  "laminate-flooring": { es: "Pisos laminados" },
  "outdoor-gates-and-pergolas": { es: "Portones y pérgolas" },
  "outdoor-painting": { es: "Pintura al aire libre" },
  pavers: { es: "Adoquines" },
  plumbing: { es: "Plomería" },
  "prefabricated-bathrooms": { es: "Baños prefabricados" },
  "tile-flooring": { es: "Pisos de loseta" },
  "tile-wall": { es: "Paredes de azulejo" },
  "windows-and-doors": { en: "Windows and Doors", es: "Ventanas y puertas" },
};

function slugBase(name: string) {
  return (
    name
      .normalize("NFKD")
      .replace(/\p{Mark}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "category"
  );
}

function folderHash(path: string) {
  let hash = 2166136261;
  for (const character of path) {
    hash = Math.imul(hash ^ (character.codePointAt(0) ?? 0), 16777619);
  }
  return (hash >>> 0).toString(36);
}

function continuation(cursor: string | undefined, seen: Set<string>) {
  if (cursor) {
    if (seen.has(cursor))
      throw new Error("Repeated Cloudinary pagination cursor");
    seen.add(cursor);
  }
  return cursor;
}

function parseAsset(
  resource: Resource,
  folder: string,
  source: PortfolioSource,
): Asset | undefined {
  const { public_id, secure_url, width, height, version, format } = resource;
  const actualFolder =
    source.mode === "dynamic"
      ? resource.asset_folder
      : (resource.folder ?? public_id?.slice(0, public_id.lastIndexOf("/")));
  if (
    actualFolder !== folder ||
    (resource.status !== undefined && resource.status !== "active") ||
    (resource.access_mode !== undefined && resource.access_mode !== "public") ||
    !public_id ||
    !width ||
    !height ||
    !secure_url ||
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width < 1 ||
    height < 1
  )
    return;

  try {
    const url = new URL(secure_url);
    const expectedPath = `/${source.cloudName}/image/upload/v${version}/${public_id}.${format}`;
    if (
      url.origin !== "https://res.cloudinary.com" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      decodeURIComponent(url.pathname) !== expectedPath
    )
      return;
  } catch {
    return;
  }

  const meta = resource.context?.custom?.alt ?? resource.context?.alt;
  const alt = typeof meta === "string" ? meta.trim() : undefined;
  return {
    id: resource.asset_id || public_id,
    publicId: public_id,
    originalUrl: secure_url,
    width,
    height,
    alt,
  };
}

const featuredLimit = 3;

export async function loadPortfolio(
  source: PortfolioSource,
  cap: number,
): Promise<Portfolio> {
  const paths = new Set<string>();
  const cursors = new Set<string>();
  let cursor: string | undefined;
  do {
    const page = await source.folders(cursor);
    for (const { path } of page.folders) {
      if (/^projects\/[^/]+$/.test(path)) paths.add(path);
    }
    cursor = continuation(page.next_cursor, cursors);
  } while (cursor);

  const categories: Category[] = [];
  const categoryPaths = [...paths]
    .sort()
    .filter((path) => path.toLowerCase() !== "projects/featured");
  const bases = categoryPaths.map((path) =>
    slugBase(path.slice("projects/".length)),
  );
  const uniqueBases = new Set<string>();
  const repeatedBases = new Set<string>(["all"]);
  for (const base of bases) {
    if (uniqueBases.has(base)) repeatedBases.add(base);
    uniqueBases.add(base);
  }

  async function readPhotos(folder: string, limit: number) {
    const images = new Map<string, Asset>();
    const assetCursors = new Set<string>();
    let assetCursor: string | undefined;
    do {
      const page = await source.resources(
        folder,
        limit - images.size,
        assetCursor,
      );
      for (const resource of page.resources) {
        const asset = parseAsset(resource, folder, source);
        if (asset && !images.has(asset.id)) images.set(asset.id, asset);
        if (images.size === limit) break;
      }
      assetCursor = continuation(page.next_cursor, assetCursors);
    } while (assetCursor && images.size < limit);
    return [...images.values()];
  }

  async function readCategory(folder: string, index: number) {
    const images = await readPhotos(folder, cap);
    if (images.length === 0) return;
    const base = bases[index];
    const id = repeatedBases.has(base) ? `${base}-${folderHash(folder)}` : base;
    const name = folder.slice("projects/".length).replace(/[_-]+/g, " ").trim();
    const fallback = name.charAt(0).toLocaleUpperCase() + name.slice(1);
    return {
      id,
      folder,
      labels: {
        en: translations[base]?.en ?? fallback,
        es: translations[base]?.es ?? fallback,
      },
      images,
    };
  }

  // Bound concurrent Admin requests independently of the gallery's folder count.
  const concurrency = 4;
  for (let offset = 0; offset < categoryPaths.length; offset += concurrency) {
    const group = categoryPaths.slice(offset, offset + concurrency);
    const results = await Promise.all(
      group.map((folder, index) => readCategory(folder, offset + index)),
    );
    for (const category of results) {
      if (category) categories.push(category);
    }
  }
  const { featuredFolder } = source;
  const featured = featuredFolder
    ? await readPhotos(featuredFolder, featuredLimit).catch(() => {
        console.warn("Featured Cloudinary photos could not be loaded.");
        return [];
      })
    : [];
  return { categories, featured };
}

export function galleryData(catalog: Category[], locale: Locale): GalleryData {
  const photos: Photo[] = [];
  const keys = new Map<string, number>();
  const categories = catalog.map(({ id, labels, images }) => ({
    id,
    label: labels[locale],
    photos: images.map(({ id: assetId, originalUrl, width, height, alt }) => {
      const existing = keys.get(assetId);
      if (existing !== undefined) return existing;
      const index = photos.length;
      keys.set(assetId, index);
      photos.push({ originalUrl, width, height, alt });
      return index;
    }),
  }));

  const all = new Set<number>();
  const maxLength = Math.max(
    0,
    ...categories.map(({ photos }) => photos.length),
  );
  for (let offset = 0; offset < maxLength; offset++) {
    for (const category of categories) {
      const index = category.photos[offset];
      if (index !== undefined) all.add(index);
    }
  }
  return { photos, all: [...all], categories };
}
