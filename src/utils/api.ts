import { getCollection } from "astro:content";
import { v2 as cloudinary } from "cloudinary";

const cloudName: string | undefined =
  process.env.PUBLIC_CLOUDINARY_CLOUD_NAME ??
  import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME;

const apiKey: string | undefined =
  process.env.PUBLIC_CLOUDINARY_API_KEY ??
  import.meta.env.PUBLIC_CLOUDINARY_API_KEY;

const apiSecret: string | undefined =
  process.env.CLOUDINARY_API_SECRET ??
  import.meta.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  throw new Error("Missing Cloudinary environment variables");
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

export async function getProjectNames() {
  if (!apiSecret) {
    throw new Error("Missing CLOUDINARY_API_SECRET at build time");
  }
  const { folders } = await cloudinary.api.sub_folders("projects");
  return folders.map((f) => f.name);
}

export async function getProjectData(projectNames: string[]) {
  const projectData: any[] = [];

  for (const projectName of projectNames) {
    const result = await getCollection(projectName as any);
    projectData.push({
      projectName,
      imageData: result.map((imageData: any) => ({
        id: imageData.data.public_id,
        url: imageData.data.url,
        width: imageData.data.width,
        height: imageData.data.height,
        tags: imageData.data.tags,
      })),
    });
  }

  return projectData;
}
