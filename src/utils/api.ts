import { getCollection } from "astro:content";
import { v2 as cloudinary } from "cloudinary";

/**
 * -------------------------
 * Env Setup
 * -------------------------
 */
const cloudName =
  process.env.PUBLIC_CLOUDINARY_CLOUD_NAME ??
  import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME;

const apiKey =
  process.env.PUBLIC_CLOUDINARY_API_KEY ??
  import.meta.env.PUBLIC_CLOUDINARY_API_KEY;

const apiSecret =
  process.env.CLOUDINARY_API_SECRET ??
  import.meta.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  throw new Error("Missing Cloudinary environment variables");
}

/**
 * -------------------------
 * Cloudinary Config
 * -------------------------
 */
cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

/**
 * -------------------------
 * Types (only what we use)
 * -------------------------
 */
interface CloudinaryImage {
  public_id: string;
  url: string;
  width: number;
  height: number;
  tags: string[];
}

export interface ProjectData {
  projectName: string;
  imageData: {
    id: string;
    url: string;
    width: number;
    height: number;
    tags: string[];
  }[];
}

/**
 * -------------------------
 * Get project folder names
 * -------------------------
 */
export async function getProjectNames(): Promise<string[]> {
  const result = await cloudinary.api.sub_folders("projects");
  return result.folders.map((f: any) => f.name);
}

/**
 * -------------------------
 * Get project data
 * -------------------------
 */
export async function getProjectData(
  projectNames: string[]
): Promise<ProjectData[]> {
  return Promise.all(
    projectNames.map(async (projectName) => {
      // 👇 simple workaround (no helper function)
      const entries = await (getCollection as any)(projectName);

      return {
        projectName,
        imageData: entries.map((entry: any) => {
          const data = entry.data as CloudinaryImage;

          return {
            id: data.public_id,
            url: data.url,
            width: data.width,
            height: data.height,
            tags: data.tags,
          };
        }),
      };
    })
  );
}