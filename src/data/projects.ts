export interface ProjectSummary {
  slug: string;
  title: string;
}

interface ProjectDefinition extends ProjectSummary {
  coverId: string;
  minimumPhotos: number;
}

export const projectDefinitions: readonly ProjectDefinition[] = [
  {
    slug: "ashley_pisos_y_bano",
    title: "Ashley Pisos Y Bano",
    coverId: "IMG_7286_sb04ib",
    minimumPhotos: 29,
  },
  {
    slug: "bano_anaheim",
    title: "Bano Anaheim",
    coverId: "IMG_9338_zimptb",
    minimumPhotos: 25,
  },
  {
    slug: "bano_ashley_bombero",
    title: "Bano Ashley Bombero",
    coverId: "IMG_6240_pnbzpk",
    minimumPhotos: 29,
  },
  {
    slug: "cambio_de_carpeta_y_pintura",
    title: "Cambio De Carpeta Y Pintura",
    coverId: "IMG_3490_c4apqb",
    minimumPhotos: 69,
  },
  {
    slug: "cocina_santa_ana",
    title: "Cocina Santa Ana",
    coverId: "IMG_5786_bimqk7",
    minimumPhotos: 20,
  },
  {
    slug: "laguna_beach_porche",
    title: "Laguna Beach Porche",
    coverId: "IMG_6257_hsbjwx",
    minimumPhotos: 20,
  },
  {
    slug: "laguna_hills_house_remodel",
    title: "Laguna Hills House Remodel",
    coverId: "IMG_9621_jfkv1g",
    minimumPhotos: 83,
  },
  {
    slug: "laguna_niguel_remodel",
    title: "Laguna Niguel Remodel",
    coverId: "PXL_20260113_183637241_or0vfl",
    minimumPhotos: 114,
  },
  {
    slug: "mission_viejo_pared",
    title: "Mission Viejo Pared",
    coverId: "IMG_0106_jpjccr",
    minimumPhotos: 16,
  },
  {
    slug: "pavers",
    title: "Pavers",
    coverId: "IMG_5806_m6nhcd",
    minimumPhotos: 44,
  },
  {
    slug: "pintura_casa_fuera",
    title: "Pintura Casa Fuera",
    coverId: "IMG_2771_dycfxl",
    minimumPhotos: 59,
  },
  {
    slug: "puerta_dana_point",
    title: "Puerta Dana Point",
    coverId: "IMG_9667_braf1j",
    minimumPhotos: 29,
  },
];

export const featuredProjects = [
  {
    label: "kitchen",
    slug: "laguna_hills_house_remodel",
    photoId: "IMG_9621_jfkv1g",
  },
  {
    label: "bathroom",
    slug: "bano_ashley_bombero",
    photoId: "IMG_6295_ula6vt",
  },
  { label: "entry", slug: "mission_viejo_pared", photoId: "IMG_0106_jpjccr" },
  {
    label: "interior",
    slug: "cambio_de_carpeta_y_pintura",
    photoId: "IMG_3464_fj2pnu",
  },
] as const;
