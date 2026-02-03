import { getCollection } from "astro:content";
import { v2 as cloudinary } from "cloudinary";

const cloudName =
  process.env.PUBLIC_CLOUDINARY_CLOUD_NAME ?? import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME;
const apiKey =
  process.env.PUBLIC_CLOUDINARY_API_KEY ?? import.meta.env.PUBLIC_CLOUDINARY_API_KEY;
const apiSecret =
  process.env.CLOUDINARY_API_SECRET ?? import.meta.env.CLOUDINARY_API_SECRET;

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



// const projectNamesForDev = [
//   // "ashley_pisos_y_bano",
//   // "bano_anaheim",
//   // "bano_ashley_bombero",
//   // "cambio_de_carpeta_y_pintura",
//   // "cocina_santa_ana",
//   // "laguna_beach_porche",
//   // "laguna_hills_house_remodel",
//   // "laguna_niguel_remodel",
//   // "mission_viejo_pared",
//   "pavers",
//   // "pintura_casa_fuera",
//   // "puerta_dana_point",
// ];
// const paverImages = [
//   {
//     id: 'IMG_7055_jfsr22',
//     data: {
//       asset_id: '941400bade1c9566dc15c862165b0d43',
//       public_id: 'IMG_7055_jfsr22',
//       format: 'jpg',
//       version: 1769033954,
//       resource_type: 'image',
//       type: 'upload',
//       created_at: '2026-01-21T22:19:14Z',
//       bytes: 2470633,
//       width: 3024,
//       height: 4032,
//       asset_folder: 'projects/pavers',
//       display_name: 'IMG_7055_jfsr22',
//       url: 'http://res.cloudinary.com/diabmd0ln/image/upload/v1769033954/IMG_7055_jfsr22.jpg',
//       secure_url: 'https://res.cloudinary.com/diabmd0ln/image/upload/v1769033954/IMG_7055_jfsr22.jpg',
//       tags: []
//     },
//     digest: 'e115fd245a2ab8e5',
//     collection: 'pavers'
//   },
//   {
//     id: 'IMG_5808_k7rmh1',
//     data: {
//       asset_id: 'd75e19030a6c3dc732636b80d11a44b5',
//       public_id: 'IMG_5808_k7rmh1',
//       format: 'jpg',
//       version: 1769033949,
//       resource_type: 'image',
//       type: 'upload',
//       created_at: '2026-01-21T22:19:09Z',
//       bytes: 4683737,
//       width: 3024,
//       height: 4032,
//       asset_folder: 'projects/pavers',
//       display_name: 'IMG_5808_k7rmh1',
//       url: 'http://res.cloudinary.com/diabmd0ln/image/upload/v1769033949/IMG_5808_k7rmh1.jpg',
//       secure_url: 'https://res.cloudinary.com/diabmd0ln/image/upload/v1769033949/IMG_5808_k7rmh1.jpg',
//       tags: []
//     },
//     digest: 'e2d5c523f802872b',
//     collection: 'pavers'
//   },
//   {
//     id: 'IMG_5807_sa7g6a',
//     data: {
//       asset_id: '44efbc2edd4615d7c0d05fa583e2fa94',
//       public_id: 'IMG_5807_sa7g6a',
//       format: 'jpg',
//       version: 1769033943,
//       resource_type: 'image',
//       type: 'upload',
//       created_at: '2026-01-21T22:19:03Z',
//       bytes: 3711661,
//       width: 3024,
//       height: 4032,
//       asset_folder: 'projects/pavers',
//       display_name: 'IMG_5807_sa7g6a',
//       url: 'http://res.cloudinary.com/diabmd0ln/image/upload/v1769033943/IMG_5807_sa7g6a.jpg',
//       secure_url: 'https://res.cloudinary.com/diabmd0ln/image/upload/v1769033943/IMG_5807_sa7g6a.jpg',
//       tags: []
//     },
//     digest: '964d8d5e1691558f',
//     collection: 'pavers'
//   }
// ];

// const foo = [];

// export const processDataForDev = (projectNames, paverImages) => {
//   for (const projectName of projectNames) {
//     const result = paverImages;
//     foo.push({
//       projectName,
//       imageData: result.map(imageData => ({
//         id: imageData.data.public_id,
//         url: imageData.data.url,
//         width: imageData.data.width,
//         height: imageData.data.height,
//         tags: imageData.data.tags
//       } ))
//     })
//   }
//   return foo
// };