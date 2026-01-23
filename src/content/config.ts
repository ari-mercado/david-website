import { cldAssetsLoader } from "astro-cloudinary/loaders";
import { defineCollection } from "astro:content";

// export const collections = {
//   assets: defineCollection({
//     loader: cldAssetsLoader({
//       limit: 12,
//       folder: 'projects/ashley_pisos_y_bano',
//     })
//   })
// }

export const projectFolders = [
  "ashley_pisos_y_bano",
  "bano_anaheim",
  "bano_ashley_bombero",
  "cambio_de_carpeta_y_pintura",
  "cocina_santa_ana",
  "laguna_beach_porche",
  "laguna_hills_house_remodel",
  "laguna_niguel_remodel",
  "mission_viejo_pared",
  "pavers",
  "pintura_casa_fuera",
  "puerta_dana_point",
];

export const collections = Object.fromEntries(
  projectFolders.map(folder => [
    folder, 
    defineCollection({
      loader: cldAssetsLoader({
        limit: 12,
        folder: `projects/${folder}`,
      })
    })
  ])
);