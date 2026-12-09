import type { Photo } from "~/lib/portfolio-catalog";

export const homePhotos = {
  // Curated from the top-level Featured folder and paired with portfolio filters.
  kitchen: {
    categoryId: "kitchens",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184306/Copy_of_IMG_7300_mxam3k.jpg",
    width: 3024,
    height: 4032,
  },
  bathroom: {
    categoryId: "bathrooms",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184254/Copy_of_IMG_7207_mhi6ph.jpg",
    width: 3024,
    height: 4032,
  },
  entry: {
    categoryId: "laminate-flooring",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184293/Copy_of_IMG_7294_khdoqx.jpg",
    width: 4032,
    height: 3024,
  },
  interior: {
    categoryId: "house-remodel",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184299/Copy_of_IMG_7295_wp0fni.jpg",
    width: 3024,
    height: 4032,
  },
  about: {
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1796379398/IMG_7289_tt8swi.jpg",
    width: 4032,
    height: 3024,
  },
} satisfies Record<
  "kitchen" | "bathroom" | "entry" | "interior",
  Photo & { categoryId: string }
> & { about: Photo };
