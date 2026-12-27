import { productCatalog, whatsappNumber, type ProductItem } from "@/lib/product-data";

export const GROUPS = ["Silica Gel", "Container & Cargo", "Clay", "Indicators", "Safety PPE"] as const;
export type Group = (typeof GROUPS)[number];

type Entry = {
  slug: string;
  group: Group;
  image: string;
  alt: string;
  /** "whole" keeps the full picture in view; "square" suits the PPE pack shots. */
  frame?: "whole" | "square";
};

// Display order: what most buyers come for first, sourced PPE last.
const ENTRIES: Entry[] = [
  {
    slug: "retail-sachets",
    group: "Silica Gel",
    image: "/products/catalog-white-nonindicating.webp",
    alt: "White silica gel sachets beside a circuit board and loose beads",
  },
  {
    slug: "paper-sachets",
    group: "Silica Gel",
    image: "/products/catalog-kraft-indicating.webp",
    alt: "Kraft paper silica gel sachets in three sizes with a bowl of beads",
  },
  {
    slug: "bulk-industrial",
    group: "Silica Gel",
    image: "/products/catalog-bulk-supply.webp",
    alt: "Silica gel packs of 25, 50, 100 and 200 grams",
  },
  {
    slug: "dry-clay-desiccant",
    group: "Clay",
    image: "/products/industrial-dry-clay-desiccant-packs.webp",
    alt: "Kraft and white dry clay desiccant packs with loose clay granules",
    frame: "whole",
  },
  {
    slug: "humidity-indicator-cards",
    group: "Indicators",
    image: "/products/humidity-indicator-cards-photo.webp",
    alt: "Six-spot humidity indicator card in a dry pack",
  },
  {
    slug: "container-strips",
    group: "Container & Cargo",
    image: "/products/catalog-cargo-strips.webp",
    alt: "Desiccant strip hanging in a loaded container beside cargo sacks",
  },
  {
    slug: "calcium-chloride-container-strip",
    group: "Container & Cargo",
    image: "/products/calcium-chloride-container-strip.webp",
    alt: "White calcium chloride strip hanging on a container wall",
  },
  {
    slug: "calcium-chloride-container-bulk",
    group: "Container & Cargo",
    image: "/products/calcium-chloride-container-bulk.webp",
    alt: "Calcium chloride desiccant bags stacked on a pallet",
  },
  {
    slug: "powder-free-blue-nitrile-gloves",
    group: "Safety PPE",
    image: "/products/powder-free-nitrile-examination-gloves.webp",
    alt: "Box of powder-free nitrile examination gloves with a blue glove",
    frame: "square",
  },
  {
    slug: "powdered-nitrile-examination-gloves",
    group: "Safety PPE",
    image: "/products/powdered-nitrile-examination-gloves.webp",
    alt: "Box of powdered nitrile examination gloves with a blue glove",
    frame: "square",
  },
  {
    slug: "hair-nets",
    group: "Safety PPE",
    image: "/products/simple-bouffant-hair-nets.webp",
    alt: "Stack of white bouffant hair nets",
    frame: "square",
  },
  {
    slug: "beard-covers",
    group: "Safety PPE",
    image: "/products/simple-disposable-beard-covers.webp",
    alt: "Stack of white disposable beard covers",
    frame: "square",
  },
];

export type CatalogueEntry = Entry & { product: ProductItem };

// A product added to the catalogue but not placed above still gets a card, so
// nothing can drop off this page by omission.
const placed = new Set(ENTRIES.map((entry) => entry.slug));
export const catalogueEntries: CatalogueEntry[] = [
  ...ENTRIES,
  ...productCatalog
    .filter((product) => !placed.has(product.slug))
    .map((product): Entry => ({ slug: product.slug, group: "Silica Gel", image: product.heroImage, alt: product.name })),
].flatMap((entry) => {
  const product = productCatalog.find((item) => item.slug === entry.slug);
  return product ? [{ ...entry, product }] : [];
});

export function whatsappLink(lines: string[]): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
