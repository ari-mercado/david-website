import { cldAssetsLoader } from "astro-cloudinary/loaders";
import { defineCollection } from "astro:content";
import { getProjectNames } from "~/utils/api";

const projectNames = await getProjectNames();

export const collections = Object.fromEntries(
  projectNames.map(folder => [
    folder,
    defineCollection({
      loader: cldAssetsLoader({
        limit: import.meta.env.DEV ? 20 : undefined,
        tags: true,
        folder: `projects/${folder}`,
      }),
    }),
  ])
);