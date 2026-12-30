// Real, unstaged photographs of our own Karachi factory and warehouse. Captions
// say only what the frame shows; bead sacks are stock we pack, not bead making.
export type FacilityPhoto = { src: string; alt: string; title: string; text: string };

export const factoryPhotos: FacilityPhoto[] = [
  {
    src: "/facility/production-floor-sachet-line.webp",
    alt: "Sachet production floor at the DryGelWorld factory in Karachi with sachet-making machines and an operator",
    title: "Sachet line",
    text: "The production floor in Karachi, with an operator at the packing machines.",
  },
  {
    src: "/facility/finished-sachet-inventory.webp",
    alt: "Shelves of bagged and labelled finished silica gel sachets in the DryGelWorld store room",
    title: "Finished sachets",
    text: "Bagged, labelled and shelved by size.",
  },
  {
    src: "/facility/warehouse-aisle-rolls-bags.webp",
    alt: "Warehouse aisle lined with blue fabric rolls and white bagged stock",
    title: "Warehouse",
    text: "Rolls of sachet fabric beside stacked bags of stock.",
  },
];

/** Landing pages that show the photos. */
export const FACTORY_PHOTO_SLUGS: readonly string[] = ["silica-gel-manufacturer", "silica-gel-supplier-karachi"];
