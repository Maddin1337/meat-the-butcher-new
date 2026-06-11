// IDs der Galerie-Bilder (Dateien liegen unter /gallery/image-{id}.webp)
export const GALLERY_IDS = [
  1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28,
  29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52,
  53, 54, 55, 56, 57,
];

export const galleryImage = (id: number) => `/gallery/image-${id}.webp`;
export const galleryThumb = (id: number) => `/gallery/thumbnails/image-${id}.webp`;
export const galleryAlt = (id: number, i: number) => {
  const variants = [
    `Catering Euskirchen - BBQ Event ${id} - Meat The Butcher`,
    `BBQ Catering in Euskirchen - Event ${id} - Meat The Butcher`,
    `Grill Catering Euskirchen - BBQ Event ${id} - Meat The Butcher`,
    `Event Catering Euskirchen - BBQ ${id} - Meat The Butcher`,
    `Catering Service Euskirchen - BBQ Event ${id} - Meat The Butcher`,
  ];
  return variants[i % variants.length];
};
