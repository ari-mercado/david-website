import type { Photo } from "./portfolio-catalog";

export function photoUrl(photo: Photo, width: number) {
  return photo.originalUrl.replace(
    "/image/upload/",
    `/image/upload/c_limit,w_${Math.min(photo.width, width)},q_auto,f_auto/`,
  );
}

export function photoSources(
  photo: Photo,
  candidates: readonly number[] = [240, 360, 520, 720, 1024, 1440],
) {
  const widths = new Set(
    candidates.map((width) => Math.min(width, photo.width)),
  );
  return [...widths]
    .map((width) => `${photoUrl(photo, width)} ${width}w`)
    .join(", ");
}

export function photoRatio(photo: Photo) {
  // Narrow the layout ratio for panoramas and very tall photos. Contain the
  // image inside its reserved tile so every edge remains visible.
  return Math.min(4, Math.max(0.42, photo.width / photo.height));
}

export function layoutPortfolio(
  photos: Photo[],
  width: number,
  gap: number,
  viewportWidth = width,
) {
  const phone = viewportWidth < 640;
  const tablet = viewportWidth < 1024;
  const idealHeight = phone
    ? width * 0.52
    : tablet
      ? width * 0.31
      : Math.max(240, width * 0.19);

  const tiles = justifyPhotos(photos, width, idealHeight, gap, {
    maxPhotos: phone ? 2 : tablet ? 3 : width < 1600 ? 4 : 5,
    minimumTileWidth: phone ? width * 0.28 : Math.min(200, width * 0.22),
    fillLastRow: phone,
    balanceLastRow: true,
  });

  if (viewportWidth < 992) return tiles;
  return tiles.map((tile) => ({
    ...tile,
    height: Math.max(44, tile.height * 0.9),
  }));
}

export function justifyPhotos(
  photos: Photo[],
  width: number,
  idealHeight: number,
  gap: number,
  {
    maxPhotos = Infinity,
    minimumTileWidth = 0,
    fillLastRow = false,
    balanceLastRow = false,
  } = {},
) {
  const rows: number[][] = [];
  let ratios: number[] = [];
  let total = 0;

  function finish() {
    rows.push(ratios);
    ratios = [];
    total = 0;
  }

  for (const photo of photos) {
    const ratio = photoRatio(photo);
    const sharedHeight = (width - gap * ratios.length) / (total + ratio);
    if (
      ratios.length &&
      sharedHeight * Math.min(ratio, ...ratios) < minimumTileWidth
    ) {
      finish();
    }
    ratios.push(ratio);
    total += ratio;
    if (
      ratios.length >= maxPhotos ||
      total * idealHeight + gap * (ratios.length - 1) >= width
    ) {
      finish();
    }
  }
  if (ratios.length) finish();

  const last = rows.at(-1);
  const previous = rows.at(-2);
  let balancedLastRow = false;
  if (
    balanceLastRow &&
    last?.length === 1 &&
    previous &&
    previous.length > 2 &&
    width / last[0] > idealHeight * 1.15
  ) {
    const ratio = previous[previous.length - 1];
    const sharedWidth =
      ((width - gap) * Math.min(last[0], ratio)) / (last[0] + ratio);
    if (sharedWidth >= minimumTileWidth) {
      previous.pop();
      last.unshift(ratio);
      balancedLastRow = true;
    }
  }

  return rows.flatMap((row, index) => {
    const available = width - gap * (row.length - 1);
    const total = row.reduce((sum, ratio) => sum + ratio, 0);
    const fit = available / total;
    const fill =
      index < rows.length - 1 ||
      fillLastRow ||
      balancedLastRow ||
      row.length >= maxPhotos ||
      fit <= idealHeight * (balanceLastRow && row.length > 1 ? 1.55 : 1.15);
    const height = Math.max(44, fill ? fit : Math.min(idealHeight, fit));
    const minimumWidth = Math.min(50, available / row.length);
    const totalWidth = Math.min(
      available,
      Math.max(total * height, minimumWidth * row.length),
    );
    const narrow = row.some(
      (ratio) => Math.min(fit, height) * ratio < minimumWidth,
    );

    return row.map((ratio) => ({
      width: narrow
        ? minimumWidth +
          ((totalWidth - minimumWidth * row.length) * ratio) / total
        : (totalWidth * ratio) / total,
      height,
    }));
  });
}
