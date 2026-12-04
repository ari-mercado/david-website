import type { Photo } from "~/lib/portfolio-catalog";

// Versioned delivery URLs from the public portfolio collections.
export const homePhotos = {
  kitchen: {
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1796377340/IMG_5785_q8bfrh.jpg",
    width: 3024,
    height: 4032,
  },
  bathroom: {
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1796377091/IMG_9050_f4nxc0.jpg",
    width: 3024,
    height: 4032,
  },
  entry: {
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1796378348/IMG_9664_eq2cgs.jpg",
    width: 3024,
    height: 4032,
  },
  interior: {
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1796380105/IMG_9609_uburiq.jpg",
    width: 4032,
    height: 3024,
  },
  about: {
    originalUrl:
      "https://res.cloudinary.com/diabmd0ln/image/upload/v1796379398/IMG_7289_tt8swi.jpg",
    width: 4032,
    height: 3024,
  },
} satisfies Record<
  "kitchen" | "bathroom" | "entry" | "interior" | "about",
  Photo
>;
