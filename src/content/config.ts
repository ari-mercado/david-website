import { cldAssetsLoader } from "astro-cloudinary/loaders";
import { defineCollection } from "astro:content";
import { projectNames } from "~/utils/api";

export const collections = Object.fromEntries(
  projectNames.map(folder => [
    folder, 
    defineCollection({
      loader: cldAssetsLoader({
        limit: 10,
        tags: true,
        folder: `projects/${folder}`,
      })
    })
  ])
);