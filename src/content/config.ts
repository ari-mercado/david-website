import { cldAssetsLoader } from "astro-cloudinary/loaders";
import { formatList } from "astro/runtime/server/render/util.js";
import { defineCollection } from "astro:content";
import { format } from "sharp";

export const collections = {
  assets: defineCollection({
    loader: cldAssetsLoader({
      limit: 12,
      folder: 'Projects/cocina_santa_ana',
    })
  })
}