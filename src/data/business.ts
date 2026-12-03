export const businessName = "DATOX Construction";

export type SocialPlatform = "instagram" | "facebook" | "youtube";

export const businessContact: {
  phone?: `+${number}`;
  profiles: readonly { platform: SocialPlatform; url: `https://${string}` }[];
} = { profiles: [] };
