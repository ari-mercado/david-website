export const portfolioSettings = {
  developmentLimit: 20,
  productionLimit: 70,
  phoneBatchSize: 6,
  desktopBatchSize: 12,
  phoneBreakpoint: "(width < 40rem)",
  revalidateSeconds: 10_800,
} as const;

export const portfolioCategoryPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
