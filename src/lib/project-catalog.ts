import { z } from "astro/zod";
import {
  type ProjectCategory,
  type ProjectSummary,
  projectDefinitions,
} from "~/data/projects";

export interface ProjectImage {
  publicId: string;
  originalUrl: string;
  width: number;
  height: number;
}

export interface Project extends ProjectSummary {
  assetFolder: string;
  cover?: ProjectImage;
  listingPhoto?: ProjectImage;
  images: readonly ProjectImage[];
  categories: readonly ProjectCategory[];
}

interface CloudinarySource {
  cloudName: string;
  listFolders: (cursor?: string) => Promise<unknown>;
  listResources: (folder: string, cursor?: string) => Promise<unknown>;
}

interface Page<T> {
  items: T[];
  nextCursor?: string;
  totalCount?: number;
}

const paginationSchema = z.object({
  next_cursor: z.string().min(1).nullish(),
  total_count: z.number().int().nonnegative().optional(),
});

const folderPage = paginationSchema
  .extend({
    folders: z.array(z.object({ path: z.string().min(1) })),
  })
  .transform(({ folders, next_cursor, total_count }) => ({
    items: folders,
    nextCursor: next_cursor ?? undefined,
    totalCount: total_count,
  }));

const resourcePage = paginationSchema
  .extend({
    resources: z.array(
      z.object({ resource_type: z.string(), type: z.string() }).passthrough(),
    ),
  })
  .transform(({ resources, next_cursor, total_count }) => ({
    items: resources,
    nextCursor: next_cursor ?? undefined,
    totalCount: total_count,
  }));

const photoSchema = z.object({
  asset_folder: z.string(),
  public_id: z.string().min(1),
  secure_url: z.string().url(),
  version: z.number().int().positive(),
  format: z.string().regex(/^[a-z0-9]+$/i),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

async function readPages<T>(
  label: string,
  schema: z.ZodType<Page<T>, z.ZodTypeDef, unknown>,
  loadPage: (cursor?: string) => Promise<unknown>,
): Promise<T[]> {
  const items: T[] = [];
  const seenCursors = new Set<string>();
  let cursor: string | undefined;
  let total: number | undefined;

  do {
    let response: unknown;
    try {
      response = await loadPage(cursor);
    } catch {
      throw new Error(
        `Cloudinary could not read ${label}. Check API access and network connectivity.`,
      );
    }
    const page = schema.safeParse(response);
    if (!page.success) {
      throw new Error(`Cloudinary returned an invalid page for ${label}.`);
    }

    const { items: pageItems, nextCursor, totalCount } = page.data;
    if (totalCount !== undefined) {
      if (total !== undefined && total !== totalCount) {
        throw new Error(
          `Cloudinary reported inconsistent totals for ${label}.`,
        );
      }
      total = totalCount;
    }
    items.push(...pageItems);
    cursor = nextCursor;
    if (cursor) {
      if (seenCursors.has(cursor)) {
        throw new Error(
          `Cloudinary repeated a pagination cursor for ${label}.`,
        );
      }
      seenCursors.add(cursor);
    }
  } while (cursor);

  if (total !== undefined && items.length !== total) {
    throw new Error(
      `Cloudinary returned ${items.length} of ${total} records for ${label}.`,
    );
  }
  return items;
}

function readPhoto(
  resource: unknown,
  cloudName: string,
  folder: string,
): ProjectImage {
  const result = photoSchema.safeParse(resource);
  if (!result.success) {
    throw new Error(
      `Cloudinary returned invalid photo metadata in "${folder}".`,
    );
  }
  const {
    asset_folder,
    public_id,
    secure_url,
    version,
    format,
    width,
    height,
  } = result.data;
  if (asset_folder !== folder) {
    throw new Error(
      `Cloudinary returned a photo from a different folder in "${folder}".`,
    );
  }
  const url = new URL(secure_url);
  const expectedPath = `/${cloudName}/image/upload/v${version}/${public_id}.${format}`;
  let path: string;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    throw new Error(
      `Cloudinary returned an invalid photo URL path in "${folder}".`,
    );
  }
  if (
    url.origin !== "https://res.cloudinary.com" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    path !== expectedPath
  ) {
    throw new Error(
      `Cloudinary returned an unexpected original photo URL in "${folder}".`,
    );
  }
  return { publicId: public_id, originalUrl: secure_url, width, height };
}

export async function loadProjectCatalog(
  source: CloudinarySource,
): Promise<readonly Project[]> {
  const folders = await readPages(
    'folders under "projects"',
    folderPage,
    source.listFolders,
  );
  const folderPaths = new Set(folders.map(({ path }) => path));
  for (const { slug } of projectDefinitions) {
    if (!folderPaths.has(`projects/${slug}`)) {
      throw new Error(
        `Cloudinary project folder "projects/${slug}" is missing.`,
      );
    }
  }

  const projects = await Promise.all(
    projectDefinitions.map(
      async ({
        slug,
        title,
        coverId,
        listingPhotoId,
        minimumPhotos,
        categories,
      }) => {
        const assetFolder = `projects/${slug}`;
        const resources = await readPages(
          `photos in "${assetFolder}"`,
          resourcePage,
          (cursor) => source.listResources(assetFolder, cursor),
        );
        const images = resources
          .filter(
            (resource) =>
              resource.resource_type === "image" && resource.type === "upload",
          )
          .map((resource) =>
            readPhoto(resource, source.cloudName, assetFolder),
          );
        if (images.length < minimumPhotos) {
          throw new Error(
            `Cloudinary returned ${images.length} photos for "${assetFolder}". Expected at least ${minimumPhotos}.`,
          );
        }
        const cover = images.find((image) => image.publicId === coverId);
        if (!cover) {
          throw new Error(
            `Cloudinary cover "${coverId}" is missing from "${assetFolder}".`,
          );
        }
        const listingPhoto = listingPhotoId
          ? images.find((image) => image.publicId === listingPhotoId)
          : cover;
        if (!listingPhoto) {
          throw new Error(
            `Cloudinary listing photo "${listingPhotoId}" is missing from "${assetFolder}".`,
          );
        }
        return {
          slug,
          title,
          assetFolder,
          images,
          cover,
          listingPhoto,
          categories,
        };
      },
    ),
  );

  const seenImages = new Set<string>();
  for (const { assetFolder, images } of projects) {
    for (const { publicId } of images) {
      if (seenImages.has(publicId)) {
        throw new Error(
          `Cloudinary returned duplicate photo "${publicId}" in "${assetFolder}".`,
        );
      }
      seenImages.add(publicId);
    }
  }
  return projects;
}
