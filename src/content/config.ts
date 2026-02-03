import { cldAssetsLoader } from "astro-cloudinary/loaders";
import { defineCollection } from "astro:content";
import { projectNames } from "~/utils/api";

export const collections = Object.fromEntries(
  projectNames.map(folder => [
    folder, 
    defineCollection({
      loader: cldAssetsLoader({
        limit:  import.meta.env.DEV ? 10 : 50,
        tags: true,
        folder: `projects/${folder}`,
      })
    })
  ])
);