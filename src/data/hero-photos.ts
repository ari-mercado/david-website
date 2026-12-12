import type { Photo } from "~/lib/portfolio-catalog";

// Exact Cloudinary display names in the top-level featured asset folder.
// Public IDs and versions are intentionally pinned to this composition.
export const heroPhotos = [
  {
    name: "hero-1",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184299/Copy_of_IMG_7295_wp0fni.jpg",
    width: 3024,
    height: 4032,
  },
  {
    name: "hero-2",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184198/Copy_of_IMG_0106_pf13xb.jpg",
    width: 3024,
    height: 4032,
  },
  {
    name: "hero-3",
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1769184287/Copy_of_IMG_7275_ndgwbm.jpg",
    width: 3024,
    height: 4032,
  },
] as const satisfies readonly (Photo & { name: string })[];
