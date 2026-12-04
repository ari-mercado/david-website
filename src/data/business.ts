export const businessName = "DATOX Construction";

export type SocialPlatform = "instagram" | "facebook" | "youtube";

export const businessContact: {
  phone?: `+${number}`;
  profiles: readonly { platform: SocialPlatform; url: `https://${string}` }[];
} = {
  phone: "+19496133379",
  profiles: [
    {
      platform: "instagram",
      url: "https://www.instagram.com/datoxremodeling/?hl=en",
    },
    {
      platform: "facebook",
      url: "https://www.facebook.com/people/Datox-Remodeling/61595334525019/",
    },
    {
      platform: "youtube",
      url: "https://www.youtube.com/@Datox-y3v",
    },
  ],
};
