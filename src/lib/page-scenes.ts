import type { HERO_BLUR } from "./hero-pictures";

/**
 * The dark picture behind a page's opening screen: a file in /public/heroes.
 * Most are the site's own photos relit in the site's dark blue; `to-…` are
 * globes and maps laid out in white silica beads, `vs-…` show the materials a
 * comparison page compares, and `post-…` are a blog post's own cover.
 */
export type SceneName = keyof typeof HERO_BLUR;

// Pages that look alike in a menu or a search result each get their own picture.
const OWN: Record<string, SceneName> = {
  // products and suppliers
  "silica-gel": "post-top-10-silica-gel-suppliers-world-pakistan",
  "buy-silica-gel": "rack",
  "silica-gel-manufacturer": "post-desiccant-units-explained-din-55473-and-unit-sizing",
  "silica-gel-supplier": "post-top-10-silica-gel-suppliers-2027",
  "silica-gel-exporter": "port",
  "silica-gel-per-kg": "sacks",
  "silica-gel-beads": "spheres",
  "silica-gel-sachets": "sachets",
  "silica-gel-packets": "post-how-to-choose-silica-gel-packet-size",
  "silica-gel-bags-0-5kg": "sizes",
  "desiccant-bags-supplier": "post-reusable-vs-disposable-desiccants",
  "bulk-silica-gel-desiccant": "bulk",
  "industrial-desiccant-supplier": "post-industrial-packaging-protection-solutions",
  "white-silica-gel": "post-how-silica-gel-is-made-manufacturing-process",
  "non-indicating-silica-gel": "kraft",
  "indicating-silica-gel": "mix",
  "blue-silica-gel-manufacturer": "blue",
  "orange-silica-gel-supplier": "beads",
  "silica-gel-for-transformer-breather": "post-indicating-silica-gel-orange-blue-color-change-guide",
  "clay-desiccant-supplier": "clay",
  "dry-clay-exporter-europe": "to-europe",
  "container-desiccant-strips": "hanging",
  "shipping-container-desiccant-supplier": "post-container-rain-prevention",
  "moisture-absorber-for-shipping": "strips",
  "moisture-absorber-supplier": "post-calcium-chloride-vs-silica-gel-desiccant",
  "electronic-packaging-desiccant": "post-desiccant-placement-best-practices-in-packaging",
  "pharmaceutical-desiccant": "pharma",
  "silica-gel-for-leather-export": "post-silica-gel-for-leather-and-footwear-export",
  "food-grade-silica-gel-supplier": "food",
  "spice-dry-fruit-desiccant-supplier": "post-silica-gel-for-rice-grain-spice-export",
  "grain-storage-desiccant-supplier": "vs-rice-vs-silica-gel",
  "rice-export-container-desiccant": "inside",
  // Pakistan
  "silica-gel-manufacturer-pakistan": "to-pakistan",
  "silica-gel-supplier-karachi": "harbour",
  "silica-gel-supplier-lahore": "to-lahore",
  "silica-gel-supplier-islamabad": "to-islamabad",
  "silica-gel-supplier-faisalabad": "to-faisalabad",
  "silica-gel-supplier-sialkot": "to-sialkot",
  "silica-gel-supplier-multan": "to-multan",
  "silica-gel-supplier-gujranwala": "to-gujranwala",
  "silica-gel-supplier-peshawar": "to-peshawar",
  "silica-gel-supplier-hyderabad": "to-kotri",
  // industries
  "electronics-packaging": "electronics",
  "pharma-packaging": "post-silica-gel-for-pharma-packaging-buyer-guide",
  "leather-footwear-export": "leather",
  "food-packaging": "post-food-grade-silica-gel-procurement-guide",
  "textile-garment-export": "carton",
  "automotive-parts": "vs-desiccant-vs-vci-corrosion-protection",
  "defense-and-ammunition-packaging": "cargo",
  // case studies
  "uae-container-rain-electronics": "to-uae",
  "saudi-bulk-silica-gel-supply": "to-saudi-arabia",
  "pharmaceutical-packaging-desiccants": "pharma",
  "container-export-moisture-protection": "cargo",
  "leather-footwear-export-moisture-control": "leather",
  "electronics-storage-desiccants": "electronics",
  "food-packaging-desiccants": "food",
  "container-desiccant-success-story": "hanging",
  // supplier comparisons
  "drygelworld-vs-clariant": "sizes",
  "drygelworld-vs-w-r-grace": "spheres",
  "drygelworld-vs-multisorb": "cards",
  "drygelworld-vs-absortech": "strips",
  "drygelworld-vs-mitsubishi-gas-chemical": "oxygen",
  "drygelworld-vs-international-silica-gel": "sacks",
  "drygelworld-vs-bouling-desiccants": "kraft",
  "drygelworld-vs-aquablue": "bulk",
  "drygelworld-vs-trade-link-silica-gel": "range",
  // posts without a cover of their own
  "what-is-clay-desiccant-and-how-does-it-work": "clay",
  "what-is-silica-gel-and-how-does-it-work": "spheres",
  "how-to-dry-flowers-with-silica-gel": "jar",
  "silica-gel-for-3d-printer-filament-storage": "kraft",
  "silica-gel-for-camera-gear-and-lenses": "electronics",
  "silica-gel-for-gun-safe-moisture-control": "vs-desiccant-vs-vci-corrosion-protection",
};

/** A page's own picture, or the one its kind of page falls back to. */
export function sceneFor(slug: string, fallback: SceneName = "night"): SceneName {
  return OWN[slug] ?? fallback;
}

export type Air = "beads" | "drops" | "dust";

const DROPS = new Set<SceneName>(["cargo", "hanging", "harbour", "inside", "port", "route", "strips", "yard"]);
const DUST = new Set<SceneName>(["aisle", "covers", "documents", "line", "nets", "packing", "rack", "rolls", "soap"]);

/** What moves in front of a scene: water at sea, dust in a workshop, white
 *  beads elsewhere. Pictures already made of beads keep still air. */
export function airFor(scene: SceneName): Air | null {
  if (/^(to|vs)-/.test(scene)) return null;
  return DROPS.has(scene) ? "drops" : DUST.has(scene) ? "dust" : "beads";
}
