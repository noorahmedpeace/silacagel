// Visible PKR price tables for the Pakistan landing pages.
//
// Why this exists (SEO audit, 22 Dec 2026): the pages Google shows for
// "silica gel price in pakistan" (/silica-gel-manufacturer-pakistan, position
// ~6.6) and "silica gel packets" (/silica-gel-packets) promised "PKR pricing"
// in their titles and snippets but printed no rupee figure at all - the only
// prices sat on /pricing and inside one Roman Urdu FAQ answer. A searcher who
// typed "price" landed on a page without one.
//
// Every figure here is read from priceGroups, the owner's published price
// list that /pricing already prints, so the tables cannot drift from /pricing
// and no new price is introduced. Per-1,000 and per-kg columns are arithmetic
// on the same per-piece figure.
import { looseBeadPricesPkr, priceGroups, usdBandRange, type PriceItem } from "./product-data";

export function formatPkr(value: number) {
  // Sachets are priced in paisa: show decimals below PKR 100, whole rupees
  // above, matching the /pricing table.
  const decimals = value < 100 ? 2 : 0;
  return `PKR ${value.toLocaleString("en-PK", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export const pakistanPriceColumns: [string, string, string] = [
  "Price per piece",
  "Per 1,000 pieces",
  "Works out per kg of gel",
];

export type PakistanPriceRow = { label: string; values: [string, string, string] };

function formatLabel(groupTitle: string, item: PriceItem) {
  const size = item.label.replace(/\s*gm\b/, " g").replace(/\s*grams\b/, " g");
  if (groupTitle === "Small Sizes") return `${size} PP sachet`;
  if (groupTitle === "Paper Sachet") return `${size} paper sachet`;
  return item.grams >= 1000 ? `${size.replace(/ strip$/, "")} container strip` : `${size} bulk pack`;
}

function toRow(groupTitle: string, item: PriceItem): PakistanPriceRow {
  // Per-1,000 only means something for sachets a packer buys by the thousand.
  const perThousand = item.grams < 25 ? formatPkr(item.unitPrice * 1000) : "Sold per piece";
  const perKg = `PKR ${Math.round((item.unitPrice / item.grams) * 1000).toLocaleString("en-PK")}`;
  return { label: formatLabel(groupTitle, item), values: [formatPkr(item.unitPrice), perThousand, perKg] };
}

/** Every priced item, in /pricing order, optionally filtered. */
export function pakistanPriceRows(
  include: (groupTitle: string, item: PriceItem) => boolean = () => true,
): PakistanPriceRow[] {
  return priceGroups.flatMap((group) =>
    group.items.filter((item) => include(group.title, item)).map((item) => toRow(group.title, item)),
  );
}

function describe(item: PriceItem) {
  if (item.grams >= 1000) return `${item.grams / 1000} kg strip`;
  return item.grams >= 25 ? `${item.grams} g pack` : `${item.grams} g sachet`;
}

/**
 * "PKR 1.10 for a 0.5 g sachet to PKR 5,808 for a 5 kg strip" over the
 * filtered items, for search snippets: competitors' snippets show a rupee
 * figure (Daraz, packinginnovation.com, dryondesiccants.com) and ours did not.
 */
export function pakistanPriceSpanFor(
  include: (groupTitle: string, item: PriceItem) => boolean = () => true,
) {
  const items = priceGroups.flatMap((group) => group.items.filter((item) => include(group.title, item)));
  if (items.length === 0) return "";
  const cheapest = items.reduce((a, b) => (b.unitPrice < a.unitPrice ? b : a));
  const dearest = items.reduce((a, b) => (b.unitPrice > a.unitPrice ? b : a));
  return `${formatPkr(cheapest.unitPrice)} for a ${describe(cheapest)} to ${formatPkr(dearest.unitPrice)} for a ${describe(dearest)}`;
}

export const pakistanPriceSpan = pakistanPriceSpanFor();

// "white PKR 750 per kg, blue PKR 1,000 per kg": the loose-bead rates the
// owner approved for publishing (22 Dec 2026), Pakistan only.
export const looseBeadSpan = looseBeadPricesPkr
  .map((bead) => `${bead.grade} ${formatPkr(bead.pkrPerKg)} per kg`)
  .join(", ");

export const pakistanPriceBasis =
  "Reference prices for buyers in Pakistan, per piece, from the published DryGelWorld price list (revised November 2026). " +
  "Sales tax, delivery and printed packaging are extra, larger quantities are quoted lower, and there is no minimum order. " +
  `Loose beads (2-4 mm) are sold by weight: ${looseBeadSpan}. Export buyers are quoted in USD, FOB Karachi.`;

/** Low / high / count of the same filtered items, for the AggregateOffer JSON-LD. */
export function pakistanPriceStats(
  include: (groupTitle: string, item: PriceItem) => boolean = () => true,
) {
  const prices = priceGroups.flatMap((group) =>
    group.items.filter((item) => include(group.title, item)).map((item) => item.unitPrice),
  );
  return { low: Math.min(...prices), high: Math.max(...prices), count: prices.length };
}

// Per-kg span of the packed bulk formats (25 g packs to 5 kg strips), e.g.
// "PKR 1,162 to PKR 1,320 per kg", for the /silica-gel-per-kg snippet.
const bulkPerKg = priceGroups
  .filter((group) => group.title === "Bulk & Strip")
  .flatMap((group) => group.items)
  .map((item) => Math.round((item.unitPrice / item.grams) * 1000));
export const packedPerKgSpan = bulkPerKg.length
  ? `PKR ${Math.min(...bulkPerKg).toLocaleString("en-PK")} to PKR ${Math.max(...bulkPerKg).toLocaleString("en-PK")} per kg`
  : "";

// The /silica-gel-per-kg table: loose beads by weight first, then the packed
// bulk formats with the per-kg figure each works out to. Its own columns,
// because a loose kilogram has no "price per piece".
export const perKgPriceColumns: [string, string, string] = ["Price", "Sold as", "Works out per kg"];

export function perKgPriceRows(): PakistanPriceRow[] {
  const loose = looseBeadPricesPkr.map((bead) => ({
    label: bead.label,
    values: [formatPkr(bead.pkrPerKg), "Per kg, loose beads", formatPkr(bead.pkrPerKg)] as [string, string, string],
  }));
  const packed = priceGroups
    .filter((group) => group.title === "Bulk & Strip")
    .flatMap((group) =>
      group.items.map((item) => ({
        label: formatLabel(group.title, item),
        values: [
          formatPkr(item.unitPrice),
          item.grams >= 1000 ? "Per strip" : "Per pack",
          `PKR ${Math.round((item.unitPrice / item.grams) * 1000).toLocaleString("en-PK")}`,
        ] as [string, string, string],
      })),
    );
  return [...loose, ...packed];
}

/** Offer span for the per-kg page: a 1 kg loose bag is a sellable unit too. */
export function perKgPriceStats() {
  const packed = pakistanPriceStats((group) => group === "Bulk & Strip");
  const loose = looseBeadPricesPkr.map((bead) => bead.pkrPerKg);
  return {
    low: Math.min(packed.low, ...loose),
    high: Math.max(packed.high, ...loose),
    count: packed.count + loose.length,
  };
}


// One colour each (29 Dec 2026): /blue-silica-gel-manufacturer and
// /white-silica-gel were the pages meant for "blue / white silica gel price"
// but printed no rupee figure, so Google had nothing to show for a price search.
const looseByGrade = (grade: (typeof looseBeadPricesPkr)[number]["grade"]) =>
  looseBeadPricesPkr.find((bead) => bead.grade === grade)!;
export const blueBeadPrice = formatPkr(looseByGrade("blue").pkrPerKg);
export const whiteBeadPrice = formatPkr(looseByGrade("white").pkrPerKg);

export const blueGelPriceColumns: [string, string, string] = ["Price per kg", "Sold as", "Colour, dry to wet"];

export function blueGelPriceRows(): PakistanPriceRow[] {
  return [
    { label: looseByGrade("blue").label, values: [blueBeadPrice, "By the kilo, from 1 kg", "Blue to pink"] },
    { label: looseByGrade("white").label, values: [whiteBeadPrice, "By the kilo, from 1 kg", "No colour change"] },
    { label: "Orange indicating beads, cobalt-free", values: ["On request", "Larger orders only", "Orange to green"] },
  ];
}

/** Blue only: the white and orange rows are there to compare, not to sell as blue gel. */
export function blueGelPriceStats() {
  const price = looseByGrade("blue").pkrPerKg;
  return { low: price, high: price, count: 1 };
}

export function whiteGelPriceRows(): PakistanPriceRow[] {
  return perKgPriceRows().filter((row) => row.label !== looseByGrade("blue").label);
}

export function whiteGelPriceStats() {
  const packed = pakistanPriceStats((group) => group === "Bulk & Strip");
  const loose = looseByGrade("white").pkrPerKg;
  return { low: Math.min(packed.low, loose), high: Math.max(packed.high, loose), count: packed.count + 1 };
}

// The /buy-silica-gel table. That page answers "where can I buy silica gel"
// for a shopper in Pakistan and an importer abroad at once, so it shows the
// rupee price and the export band side by side for the sizes people ask for
// first. Loose-bead rupee rates are for Pakistan only; no dollar rate is
// published for loose beads, so that cell says how to get one.
export const buyPriceColumns: [string, string, string] = ["Price in Pakistan", "Export price, USD", "Sold as"];

function isBuyPick(groupTitle: string, item: PriceItem) {
  if (groupTitle === "Small Sizes") return [0.5, 1, 2, 5].includes(item.grams) && !item.label.includes("XL");
  if (groupTitle === "Paper Sachet") return [1, 10].includes(item.grams);
  return [50, 100, 500, 1000].includes(item.grams);
}

export function buyPriceRows(): PakistanPriceRow[] {
  const loose = looseBeadPricesPkr.map((bead) => ({
    label: bead.label,
    values: [`${formatPkr(bead.pkrPerKg)} per kg`, "Quoted FOB Karachi", "By the kilo"] as [string, string, string],
  }));
  const packed = priceGroups.flatMap((group) =>
    group.items
      .filter((item) => isBuyPick(group.title, item))
      .map((item) => {
        const sachet = item.grams < 25;
        return {
          label: formatLabel(group.title, item),
          values: [
            `${formatPkr(item.unitPrice)} each`,
            sachet ? `${usdBandRange(item.exportUsd * 1000)} per 1,000` : `${usdBandRange(item.exportUsd)} each`,
            sachet ? "Sachets, by the piece or carton" : item.grams >= 1000 ? "Hanging strip" : "Bulk pack",
          ] as [string, string, string],
        };
      }),
  );
  return [...loose, ...packed];
}

export function buyPriceStats() {
  const packed = pakistanPriceStats(isBuyPick);
  const loose = looseBeadPricesPkr.map((bead) => bead.pkrPerKg);
  return {
    low: Math.min(packed.low, ...loose),
    high: Math.max(packed.high, ...loose),
    count: packed.count + loose.length,
  };
}

const cheapestPkr = Math.min(...priceGroups.flatMap((group) => group.items.map((item) => item.unitPrice)));
/** "PKR 1.10" and "PKR 750", for snippets and the buy panel in the guides. */
export const pakistanPriceFrom = formatPkr(cheapestPkr);
export const looseBeadFrom = formatPkr(Math.min(...looseBeadPricesPkr.map((bead) => bead.pkrPerKg)));
