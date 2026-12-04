import { getSecret } from "astro:env/server";
import { v2 as cloudinary } from "cloudinary";
import { type ProjectSummary, projectDefinitions } from "~/data/projects";
import { loadProjectCatalog, type Project } from "./project-catalog";

const pageSize = 50;
export const projectPhotosEnabled = false;
let catalog: Promise<readonly Project[]> | undefined;

export interface ProjectDetailData {
  project: Project;
  projects: readonly ProjectSummary[];
}

async function fetchCatalog() {
  if (!projectPhotosEnabled) {
    return projectDefinitions.map(({ slug, title, categories }) => ({
      slug,
      title,
      categories,
      assetFolder: `projects/${slug}`,
      images: [],
    }));
  }

  const cloudName =
    getSecret("CLOUDINARY_CLOUD_NAME") ||
    getSecret("PUBLIC_CLOUDINARY_CLOUD_NAME");
  const key =
    getSecret("CLOUDINARY_API_KEY") || getSecret("PUBLIC_CLOUDINARY_API_KEY");
  const secret = getSecret("CLOUDINARY_API_SECRET");
  if (!cloudName || !key || !secret) {
    throw new Error(
      "Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET for the Astro build.",
    );
  }

  const options = {
    cloud_name: cloudName,
    api_key: key,
    api_secret: secret,
    max_results: pageSize,
  };
  return loadProjectCatalog({
    cloudName,
    listFolders: (cursor) =>
      cloudinary.api.sub_folders("projects", {
        ...options,
        next_cursor: cursor,
      }),
    listResources: (folder, cursor) =>
      cloudinary.api.resources_by_asset_folder(folder, {
        ...options,
        next_cursor: cursor,
      }),
  });
}

export function getProjectCatalog() {
  catalog ??= fetchCatalog().catch((error: unknown) => {
    catalog = undefined;
    throw error;
  });
  return catalog;
}

export async function getProjectStaticPaths() {
  const catalog = await getProjectCatalog();
  const projects = catalog.map(({ slug, title }) => ({ slug, title }));

  return catalog.map((project) => ({
    params: { projects: project.slug },
    props: { project, projects } satisfies ProjectDetailData,
  }));
}
