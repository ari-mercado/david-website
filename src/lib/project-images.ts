import type { ProjectImage } from "./project-catalog";

const thumbnailWidths = [320, 480, 640, 960, 1280];

export function galleryThumbnail({ originalUrl, width }: ProjectImage) {
  const widths = new Set(
    thumbnailWidths.map((candidate) => Math.min(candidate, width)),
  );
  const urlForWidth = (size: number) =>
    originalUrl.replace(
      "/image/upload/",
      `/image/upload/c_limit,w_${size},q_auto,f_auto/`,
    );

  return {
    src: urlForWidth(Math.min(640, width)),
    srcset: [...widths]
      .map((size) => `${urlForWidth(size)} ${size}w`)
      .join(", "),
  };
}
