/*
 * Page content for /products/[slug] that is not part of the catalogue entry:
 * procurement rows, related reading, questions, documents and the picture and
 * facts at the top of each page. Keyed by product slug.
 */
import { productIndicativeUsd } from "@/lib/product-data";

type SkuRow = { size: string; material: string; fit: string; pack: string };
type PageLink = { label: string; href: string };
type ProcurementDetail = {
  moq: string;
  sample: string;
  documents: string[];
  skuRows: SkuRow[];
  packaging: string[];
  related: PageLink[];
};

export const procurementDetails: Record<string, ProcurementDetail> = {
  "retail-sachets": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample packs available before bulk confirmation",
    documents: ["ISO 9001:2015", "SDS", "COA", "DMF-free statement"],
    skuRows: [
      { size: "0.5g", material: "Breathable paper / technical fiber", fit: "Pharma bottles, small electronics, precision packs", pack: "Carton-packed by requirement" },
      { size: "1g-3g", material: "Breathable paper sachet", fit: "Unit packaging, accessories, retail cartons", pack: "Bulk cartons / private label discussion" },
      { size: "5g-10g", material: "Low-dust sachet format", fit: "Larger cartons, leather, electronics, tools", pack: "Repeat procurement packs" },
    ],
    packaging: ["Plain sachet", "Warning text review", "Carton labeling", "Private-label discussion"],
    related: [
      { label: "1g silica gel sachets", href: "/1g-silica-gel-sachets" },
      { label: "5g silica gel sachets", href: "/5g-silica-gel-sachets" },
      { label: "Electronics case study", href: "/case-studies" },
      { label: "USA export page", href: "/export/usa" },
      { label: "Document hub", href: "/documentation" },
    ],
  },
  "paper-sachets": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Request samples by gram size and packaging material",
    documents: ["ISO 9001:2015", "SDS", "COA", "DMF-free statement"],
    skuRows: [
      { size: "1g-3g", material: "Technical bond porous paper", fit: "General cartons, light packaging, stock protection", pack: "Carton quantities" },
      { size: "10g-20g", material: "Porous paper sachet", fit: "Industrial cartons, textiles, warehouse stock", pack: "Bulk cartons / buyer label" },
      { size: "Custom", material: "Paper or non-woven option", fit: "Distributor and OEM packaging", pack: "Private-label program" },
    ],
    packaging: ["Technical bond paper", "Non-woven option", "Bulk carton supply", "Distributor labeling"],
    related: [
      { label: "Leather export case", href: "/case-studies" },
      { label: "UAE export page", href: "/export/uae" },
      { label: "Private label", href: "/private-label" },
    ],
  },
  "bulk-industrial": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Bulk bead and bag samples can be discussed before contract supply",
    documents: ["ISO 9001:2015", "SDS", "COA", "DMF-free statement"],
    skuRows: [
      { size: "25g-100g", material: "Woven / non-woven bead bag", fit: "Carton and warehouse moisture control", pack: "Bulk cartons" },
      { size: "250g-500g", material: "Larger desiccant bag", fit: "Export cartons, storage, industrial packs", pack: "Carton / pallet planning" },
      { size: "25kg loose", material: "Bulk silica gel beads", fit: "Repackers, distributors, industrial users", pack: "Bagged bulk supply" },
    ],
    packaging: ["25kg loose bags", "250g / 500g packs", "Pallet planning", "Recurring distributor supply"],
    related: [
      { label: "FOB Karachi", href: "/export/fob-karachi" },
      { label: "Documents", href: "/documentation" },
      { label: "Bulk silica gel supply", href: "/bulk-silica-gel-desiccant" },
    ],
  },
  "container-strips": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Route and container details recommended before sample planning",
    documents: ["ISO 9001:2015", "SDS", "COA", "DMF-free statement"],
    skuRows: [
      { size: "1kg", material: "Multi-chamber cargo strip", fit: "Cartons, smaller loads, shorter routes", pack: "Pallet / carton supply" },
      { size: "2kg-3kg", material: "Cargo strip format", fit: "20ft / 40ft planning by route risk", pack: "Shipment-based quote" },
      { size: "5kg", material: "High-capacity strip", fit: "Long-haul sea freight and humid routes", pack: "Container program" },
    ],
    packaging: ["1kg-5kg strips", "Hanging / strip layout", "Pallet quantities", "FOB Karachi export"],
    related: [
      { label: "Maritime case study", href: "/case-studies" },
      { label: "Saudi export page", href: "/export/saudi-arabia" },
      { label: "Qatar export page", href: "/export/qatar" },
    ],
  },
  "calcium-chloride-container-strip": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample strips can be discussed after confirming route, container size, and cargo type",
    documents: ["SDS", "COA", "Lot documents on request"],
    skuRows: [
      { size: "1kg", material: "Calcium chloride hanging strip", fit: "20ft containers, shorter routes, moderate humidity", pack: "Carton / pallet supply" },
      { size: "2kg-3kg", material: "Multi-chamber calcium chloride strip", fit: "20ft / 40ft sea freight planning", pack: "Shipment-based quote" },
      { size: "5kg / custom", material: "High-capacity hanging strip", fit: "Long-haul humid routes and high-moisture cargo", pack: "Container program" },
    ],
    packaging: ["1kg-5kg hanging strips", "Multi-chamber pouch", "Carton / pallet quantities", "FOB Karachi export"],
    related: [
      { label: "Calcium chloride bulk bags", href: "/products/calcium-chloride-container-bulk" },
      { label: "Silica gel vs calcium chloride", href: "/compare/silica-gel-vs-calcium-chloride-container-desiccant" },
      { label: "Shipping container desiccant supplier", href: "/shipping-container-desiccant-supplier" },
    ],
  },
  "calcium-chloride-container-bulk": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample bags can be discussed after confirming target size and cargo application",
    documents: ["SDS", "COA", "Lot documents on request"],
    skuRows: [
      { size: "500g", material: "Calcium chloride pouch bag", fit: "Pallets, cartons, and smaller cargo zones", pack: "Carton quantities" },
      { size: "1kg", material: "Calcium chloride bulk bag", fit: "Container cargo and warehouse staging", pack: "Export cartons / pallets" },
      { size: "2kg / custom", material: "High-capacity calcium chloride bag", fit: "High-humidity storage and sea-freight programs", pack: "Shipment-based quote" },
    ],
    packaging: ["500g-2kg bag formats", "Non-woven / pouch construction by requirement", "Export cartons", "Private-label discussion"],
    related: [
      { label: "Calcium chloride container strips", href: "/products/calcium-chloride-container-strip" },
      { label: "Container desiccant strips", href: "/products/container-strips" },
      { label: "Document hub", href: "/documentation" },
    ],
  },
  "dry-clay-desiccant": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample packs available; confirm size and packaging format before bulk planning",
    documents: ["Sourced product", "SDS", "COA", "DMF-free statement"],
    skuRows: [
      { size: "1g-5g", material: "Activated clay sachet", fit: "Industrial cartons, durable goods, cost-tier packaging", pack: "Carton quantities" },
      { size: "10g-25g", material: "Activated clay bag", fit: "Industrial parts, storage, larger cargo", pack: "Bulk cartons" },
      { size: "50g+ / custom", material: "Industrial clay desiccant pack", fit: "Heavy machinery, durable goods, oversized cargo", pack: "Custom packaging by requirement" },
    ],
    packaging: ["Sachet format", "Industrial bag", "Bulk cartons", "Custom format on request"],
    related: [
      { label: "Silica gel vs clay comparison", href: "/blog/silica-gel-vs-clay-desiccant" },
      { label: "Bulk silica gel", href: "/bulk-silica-gel-desiccant" },
      { label: "Document hub", href: "/documentation" },
    ],
  },
  "humidity-indicator-cards": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample cards can be discussed after confirming spot layout, chemistry, and any standard",
    documents: ["SDS", "COA (per lot)", "Standard / REACH test report if specified, per lot"],
    skuRows: [
      { size: "Single-spot", material: "Cobalt or cobalt-free indicator card", fit: "One critical RH threshold (e.g. 60%)", pack: "Sealed can / foil bag" },
      { size: "3-spot / 4-spot", material: "Reversible indicator card", fit: "MSD electronics dry-pack and QC checks", pack: "Sealed can / foil bag" },
      { size: "6-spot", material: "Reversible card, 10-60% RH", fit: "Full-range humidity read for precision goods", pack: "Sealed can / foil bag" },
      { size: "Custom layout", material: "Cobalt-free (REACH-friendly) on request", fit: "Buyer-specific thresholds and print", pack: "Custom pack count" },
    ],
    packaging: ["Sealed moisture-barrier can", "Foil / MBB bag", "Count per pack by requirement", "Private-label print discussion"],
    related: [
      { label: "Cobalt-free vs blue indicating gel", href: "/blog/cobalt-free-orange-vs-blue-indicating-silica-gel-safety" },
      { label: "Desiccant for electronics packaging", href: "/blog/desiccant-for-electronics-packaging" },
      { label: "Document hub", href: "/documentation" },
    ],
  },
  "hair-nets": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample packs available; confirm size, color, and material on request",
    documents: ["Sourced product", "Not covered by DryGelWorld's ISO 9001:2015 scope"],
    skuRows: [
      { size: "18\" diameter", material: "Non-woven polypropylene with elasticated edge", fit: "Standard production line PPE", pack: "Cartons of 100 or 1000" },
      { size: "20\"-22\" diameter", material: "Non-woven polypropylene with elasticated edge", fit: "General industrial / food / healthcare PPE", pack: "Cartons of 100 or 1000" },
      { size: "Custom diameter / color", material: "Non-woven polypropylene", fit: "Brand-specific or zone-coded production", pack: "Custom packaging by requirement" },
    ],
    packaging: ["Standard carton 100 ct", "Bulk carton 1000 ct", "Green and white (stocked)", "Private label discussion"],
    related: [
      { label: "Beard covers", href: "/products/beard-covers" },
      { label: "Food industry PPE blog", href: "/blog/why-hair-nets-matter-in-food-export" },
      { label: "Document hub", href: "/documentation" },
    ],
  },
  "powder-free-blue-nitrile-gloves": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample box available on request; confirm size, grade, and document requirement first",
    documents: ["Sourced product", "No CE, FDA, EN 455 or ASTM D6319 documents on file", "Inspection certificate on request"],
    skuRows: [
      { size: "XS / Small", material: "Blue or black powder-free nitrile", fit: "Clinics, labs, food handling, and small-hand users", pack: "100 gloves per box; export cartons by order" },
      { size: "Medium / Large", material: "Powder-free nitrile with textured fingertips", fit: "General medical, lab, factory, cleaning, and inspection workflows", pack: "100 gloves per box; carton volume quoted" },
      { size: "X-Large", material: "Blue or black powder-free nitrile, beaded cuff", fit: "Industrial users and larger-hand PPE programs", pack: "100 gloves per box; bulk cartons on request" },
    ],
    packaging: ["Blue / black color options", "100 gloves per box", "Ambidextrous single-use gloves", "Carton-packed for B2B supply", "Private-label box/carton discussion"],
    related: [
      { label: "Powdered nitrile gloves", href: "/products/powdered-nitrile-examination-gloves" },
      { label: "Latex gloves (on request)", href: "/request-a-quote?product=Latex%20gloves" },
      { label: "Vinyl gloves (on request)", href: "/request-a-quote?product=Vinyl%20gloves" },
    ],
  },
  "powdered-nitrile-examination-gloves": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample box available on request; confirm size, grade, powder preference, and document requirement first",
    documents: ["Sourced product", "No CE, FDA, EN 455 or ASTM D6319 documents on file", "Inspection certificate on request"],
    skuRows: [
      { size: "XS / Small", material: "Blue or black powdered nitrile", fit: "Clinics, labs, cleaning, and small-hand users where powdered gloves are accepted", pack: "100 gloves per box; export cartons by order" },
      { size: "Medium / Large", material: "Powdered nitrile with textured fingertips", fit: "General medical, lab, factory, cleaning, and inspection workflows", pack: "100 gloves per box; carton volume quoted" },
      { size: "X-Large", material: "Blue or black powdered nitrile, beaded cuff", fit: "Industrial users and larger-hand PPE programs", pack: "100 gloves per box; bulk cartons on request" },
    ],
    packaging: ["Blue / black color options", "100 gloves per box", "Ambidextrous single-use gloves", "Carton-packed for B2B supply", "Private-label box/carton discussion"],
    related: [
      { label: "Powder-free nitrile gloves", href: "/products/powder-free-blue-nitrile-gloves" },
      { label: "Latex gloves (on request)", href: "/request-a-quote?product=Latex%20gloves" },
      { label: "Vinyl gloves (on request)", href: "/request-a-quote?product=Vinyl%20gloves" },
    ],
  },
  "beard-covers": {
    moq: "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.",
    sample: "Sample packs available on request",
    documents: ["Sourced product", "Not covered by DryGelWorld's ISO 9001:2015 scope"],
    skuRows: [
      { size: "Standard", material: "Non-woven polypropylene with elasticated edge", fit: "Food handling, healthcare, manufacturing", pack: "Cartons of 100 or 1000" },
      { size: "Custom", material: "Non-woven polypropylene", fit: "Brand-specific production", pack: "Custom packaging by requirement" },
    ],
    packaging: ["Standard carton 100 ct", "Bulk carton 1000 ct", "Color options on request", "Private label discussion"],
    related: [
      { label: "Hair nets", href: "/products/hair-nets" },
      { label: "Document hub", href: "/documentation" },
    ],
  },
};

// Related-content map for each product slug. Builds entity-based
// internal linking from products → blogs/comparison/industry so the
// topical authority cluster around each product slug is connected
// from both ends (products linking out; blogs linking in via clusters).
type ProductCluster = {
  guides: PageLink[];
  compare?: PageLink;
  industry?: PageLink;
};
export const productClusters: Record<string, ProductCluster> = {
  "retail-sachets": {
    guides: [
      { label: "How to choose silica gel packet size", href: "/blog/how-to-choose-silica-gel-packet-size" },
      { label: "Desiccant for electronics packaging", href: "/blog/desiccant-for-electronics-packaging" },
      { label: "Private-label silica gel packets guide", href: "/blog/private-label-silica-gel-packets-guide" },
    ],
    compare: { label: "Silica gel vs oxygen absorber", href: "/compare/silica-gel-vs-oxygen-absorber" },
    industry: { label: "Electronics packaging", href: "/industries/electronics-packaging" },
  },
  "paper-sachets": {
    guides: [
      { label: "How to prevent moisture in export cartons", href: "/blog/how-to-prevent-moisture-in-export-cartons" },
      { label: "Silica gel for leather and footwear export", href: "/blog/silica-gel-for-leather-and-footwear-export" },
      { label: "Silica gel SDS and COA requirements", href: "/blog/silica-gel-sds-coa-requirements-for-buyers" },
    ],
    compare: { label: "Silica gel vs clay desiccant", href: "/compare/silica-gel-vs-clay-desiccant" },
    industry: { label: "Leather and footwear export", href: "/industries/leather-footwear-export" },
  },
  "bulk-industrial": {
    guides: [
      { label: "Silica gel bulk pricing factors", href: "/blog/silica-gel-bulk-pricing-factors-for-exporters" },
      { label: "Bulk silica gel supplier checklist", href: "/blog/bulk-silica-gel-supplier-checklist" },
      { label: "Can you reuse silica gel?", href: "/blog/can-you-reuse-silica-gel" },
    ],
    compare: { label: "Silica gel vs molecular sieve", href: "/compare/silica-gel-vs-molecular-sieve" },
  },
  "container-strips": {
    guides: [
      { label: "Best desiccant for shipping containers", href: "/blog/best-desiccant-for-shipping-containers" },
      { label: "Container rain prevention", href: "/blog/container-rain-prevention" },
      { label: "How exporters protect cargo from humidity", href: "/blog/how-exporters-protect-cargo-from-humidity" },
    ],
    compare: { label: "Silica gel vs clay desiccant", href: "/compare/silica-gel-vs-clay-desiccant" },
    industry: { label: "Shipping container desiccant supplier", href: "/shipping-container-desiccant-supplier" },
  },
  "calcium-chloride-container-strip": {
    guides: [
      { label: "Best desiccant for shipping containers", href: "/blog/best-desiccant-for-shipping-containers" },
      { label: "Container rain prevention", href: "/blog/container-rain-prevention" },
      { label: "How exporters protect cargo from humidity", href: "/blog/how-exporters-protect-cargo-from-humidity" },
    ],
    compare: { label: "Silica gel vs calcium chloride", href: "/compare/silica-gel-vs-calcium-chloride-container-desiccant" },
    industry: { label: "Shipping container desiccant supplier", href: "/shipping-container-desiccant-supplier" },
  },
  "calcium-chloride-container-bulk": {
    guides: [
      { label: "Container rain prevention", href: "/blog/container-rain-prevention" },
      { label: "Best desiccant for shipping containers", href: "/blog/best-desiccant-for-shipping-containers" },
      { label: "Industrial packaging protection solutions", href: "/blog/industrial-packaging-protection-solutions" },
    ],
    compare: { label: "Silica gel vs calcium chloride", href: "/compare/silica-gel-vs-calcium-chloride-container-desiccant" },
    industry: { label: "Shipping container desiccant supplier", href: "/shipping-container-desiccant-supplier" },
  },
  "dry-clay-desiccant": {
    guides: [
      { label: "Silica gel vs clay desiccant", href: "/compare/silica-gel-vs-clay-desiccant" },
      { label: "Container desiccant vs silica gel", href: "/blog/container-desiccant-vs-silica-gel" },
      { label: "Industrial packaging protection solutions", href: "/blog/industrial-packaging-protection-solutions" },
      { label: "Desiccant bags supplier", href: "/desiccant-bags-supplier" },
    ],
    compare: { label: "Silica gel vs clay desiccant", href: "/compare/silica-gel-vs-clay-desiccant" },
  },
  "powder-free-blue-nitrile-gloves": {
    guides: [
      { label: "PPE products for factories", href: "/blog/ppe-products-for-factories" },
      { label: "Why hair nets matter in food export", href: "/blog/why-hair-nets-matter-in-food-export" },
      { label: "Importance of beard covers in manufacturing", href: "/blog/importance-of-beard-covers-in-manufacturing" },
    ],
    industry: { label: "Food packaging hygiene", href: "/industries/food-packaging" },
  },
  "powdered-nitrile-examination-gloves": {
    guides: [
      { label: "PPE products for factories", href: "/blog/ppe-products-for-factories" },
      { label: "Why hair nets matter in food export", href: "/blog/why-hair-nets-matter-in-food-export" },
      { label: "Importance of beard covers in manufacturing", href: "/blog/importance-of-beard-covers-in-manufacturing" },
    ],
    industry: { label: "Food packaging hygiene", href: "/industries/food-packaging" },
  },
  "hair-nets": {
    guides: [
      { label: "Why hair nets matter in food export", href: "/blog/why-hair-nets-matter-in-food-export" },
      { label: "PPE products for factories", href: "/blog/ppe-products-for-factories" },
    ],
    industry: { label: "Food packaging", href: "/industries/food-packaging" },
  },
  "beard-covers": {
    guides: [
      { label: "Importance of beard covers in manufacturing", href: "/blog/importance-of-beard-covers-in-manufacturing" },
      { label: "PPE products for factories", href: "/blog/ppe-products-for-factories" },
    ],
    industry: { label: "Food packaging", href: "/industries/food-packaging" },
  },
};

// FAQs per product slug. Visible on the page AND emitted as FAQPage
// JSON-LD so Google can render the FAQ rich result on commercial-intent
// queries (e.g. "silica gel sachet MOQ", "container desiccant lead time").
export const productFaqs: Record<string, { q: string; a: string }[]> = {
  "retail-sachets": [
    {
      q: "What is the minimum order quantity for retail silica gel sachets?",
      a: "There is no minimum order quantity. Every format, from 0.5 g sachets to 5 kg container strips, can be supplied as a trial or sample quantity first, and the per-unit rate improves as volume grows. Send the format, quantity, and destination and the quote comes back on that basis.",
    },
    {
      q: "Which compliance documents are provided with retail sachets?",
      a: "Each export shipment ships under DryGelWorld's ISO 9001:2015 certification for packaging and supply of silica desiccant, with a Safety Data Sheet (SDS) per shipment, a Certificate of Analysis (COA) where required, and a DMF-free statement on request. FDA, JEDEC, and food-contact certifications are not currently held.",
    },
    {
      q: "Can sachets be printed with our private label?",
      a: "Yes - non-woven and Tyvek-style sachets accept private-label print for distributor branding, multilingual warning text, and SKU codes. Minimum print runs are agreed with the export desk to fit the buyer's monthly volume.",
    },
    {
      q: "How long is the lead time for retail silica gel sachet orders?",
      a: "Stock sizes dispatch within 24 hours of confirmation. Private-label print runs add 5-10 days for plate set-up and approval, and larger export runs are cargo-ready 7-15 days after specification sign-off.",
    },
  ],
  "paper-sachets": [
    {
      q: "What sizes of paper silica gel sachets are available?",
      a: "Paper silica gel sachets are produced in 1g, 2g, 3g, 5g, 10g, and 20g, with 25g-500g packs for larger loads. The material is technical bond porous paper with a non-woven option for larger formats. Size depends on carton volume and target moisture load.",
    },
    {
      q: "What is the shelf life of a sealed paper silica gel sachet?",
      a: "Sealed paper sachets in their factory outer pouch retain full adsorption capacity for 24-36 months at standard warehouse temperature and humidity. Once removed from the outer pouch, exposure should be limited to a few hours before insertion into the buyer's final packaging.",
    },
    {
      q: "Can paper sachets be regenerated or reused?",
      a: "Silica gel itself is regenerable by heating at 120-150 degrees Celsius, but the breathable paper outer is single-use. In packaging applications, paper sachets are treated as consumables and replaced with each shipment cycle.",
    },
    {
      q: "Do paper sachets meet pharmaceutical packaging requirements?",
      a: "Paper sachets ship under DryGelWorld's ISO 9001:2015 certification for packaging and supply of silica desiccant, with SDS, COA, and a DMF-free statement on request. Buyers requiring FDA Drug Master File, REACH, or specific pharmacopoeia compliance should confirm regional requirements with the export desk before order placement.",
    },
  ],
  "bulk-industrial": [
    {
      q: "What is the typical MOQ for bulk industrial silica gel?",
      a: "There is no minimum order quantity. Every format, from 0.5 g sachets to 5 kg container strips, can be supplied as a trial or sample quantity first, and the per-unit rate improves as volume grows. Send the format, quantity, and destination and the quote comes back on that basis.",
    },
    {
      q: "How is bulk silica gel packaged for ocean freight?",
      a: "Standard export packaging is 25kg or 50kg paper bags inside cartons, 200kg drums, or 1000kg jumbo bags depending on warehouse handling. All packaging is sealed for ocean freight and labelled per the destination port's customs requirement.",
    },
    {
      q: "Can bulk silica gel be regenerated after use?",
      a: "Yes - industrial silica gel beads are fully regenerable by heating at 120-150 degrees Celsius for 2-4 hours, depending on bead size. Reactivation restores most adsorption capacity, making bulk silica gel suitable for closed-system industrial applications that reuse the desiccant.",
    },
    {
      q: "What pore sizes and bead grades are available in bulk?",
      a: "Bulk silica gel ships in standard Type A (medium pore, 2-5mm beads) for general moisture protection and Type B options for specific industrial uses. Indicating silica gel (orange or blue) is also available for visual saturation tracking. Confirm grade requirement at quote stage.",
    },
  ],
  "container-strips": [
    {
      q: "How many container desiccant strips are needed per shipping container?",
      a: "Typical loading is 6-10 strips per 20-foot container and 10-16 strips per 40-foot container, depending on cargo type and route humidity. Higher-humidity routes (transpacific, equatorial) and moisture-sensitive cargo (leather, electronics, pharma) need the upper end of the range.",
    },
    {
      q: "How are container desiccant strips installed?",
      a: "Strips are hung from the inside corrugations of the container or attached to vertical posts using built-in hooks or adhesive. Installation takes 5-10 minutes per container and should be done immediately before doors are sealed. The strips begin absorbing moisture as soon as they're hung.",
    },
    {
      q: "What is the active absorption capacity of one container strip?",
      a: "A standard 1kg silica gel container strip adsorbs up to roughly one-third of its weight in moisture under typical ocean freight humidity (RH 75-90%). Specific gel formulations and routes affect total uptake - performance data sheets are available at quote stage.",
    },
    {
      q: "Are container strips reusable after a single voyage?",
      a: "Container desiccant strips are designed as single-voyage consumables. Strips reach near-saturation by the end of a 25-35 day ocean voyage and are removed and disposed of with the cargo. Regenerable bulk silica gel is the right product for closed-loop reuse.",
    },
  ],
  "calcium-chloride-container-strip": [
    {
      q: "When should buyers choose calcium chloride container strips?",
      a: "Calcium chloride strips are useful on humid, long-haul sea-freight routes where high moisture uptake is needed at container level. They are deliquescent, so absorbed water becomes contained brine or gel inside the pouch; pouch quality and correct hanging installation matter.",
    },
    {
      q: "How are calcium chloride container strips installed?",
      a: "The strips are hung from container corrugations, rails, or approved fixing points before the doors are sealed. They should not be placed where cargo can crush, puncture, or tear the pouch during transit.",
    },
    {
      q: "What sizes are available?",
      a: "Common sizes include 1kg, 2kg, 3kg, and 5kg hanging strips. Final strip count depends on container size, route humidity, cargo moisture, transit duration, and loading density.",
    },
    {
      q: "Are calcium chloride strips the same as silica gel strips?",
      a: "No. Calcium chloride absorbs moisture and can turn it into contained liquid/brine, while silica gel adsorbs moisture and remains a dry solid. Calcium chloride offers high uptake in humid containers; silica gel is preferred where dry-solid handling near sensitive cargo is important.",
    },
  ],
  "calcium-chloride-container-bulk": [
    {
      q: "What are calcium chloride bulk desiccant bags used for?",
      a: "They are used for cargo-level moisture absorption in containers, pallets, warehouse staging, and high-humidity export shipments where a larger bag format is preferred over a hanging strip.",
    },
    {
      q: "What bag sizes are available?",
      a: "Common sizes include 500g, 1kg, and 2kg bags, with custom sizes quoted by requirement. Bag construction, carton packing, and pouch integrity are confirmed before final quotation.",
    },
    {
      q: "Can calcium chloride bags be placed directly with cargo?",
      a: "They should be positioned so the pouch cannot be crushed, punctured, or exposed to sharp cargo edges. Because calcium chloride is deliquescent, containment integrity is important near sensitive goods.",
    },
    {
      q: "What documents are available?",
      a: "SDS and COA can be requested at quotation stage. Any market-specific certifications or test reports should be confirmed against the exact supplied lot before order confirmation.",
    },
  ],
  "dry-clay-desiccant": [
    {
      q: "What is the difference between dry clay desiccant and silica gel?",
      a: "Dry clay desiccant (montmorillonite/bentonite) is a naturally occurring mineral that adsorbs moisture at a lower cost per kg than silica gel, but has a lower total capacity (around 25% by weight versus silica gel's 30-40%). Clay is preferred for cost-sensitive bulk shipments and applications under 50 degrees Celsius.",
    },
    {
      q: "When should buyers choose clay desiccant over silica gel?",
      a: "Clay desiccant is the right choice for high-volume export cargo, container loadings, and warehouse stock protection where unit cost matters more than peak capacity. Silica gel remains the standard for pharma, electronics, and high-value precision packaging where maximum adsorption per gram is required.",
    },
    {
      q: "Is dry clay desiccant FDA or food-grade certified?",
      a: "DryGelWorld's clay desiccant is a sourced product and ships with SDS and COA. FDA food-contact and pharma-grade certifications are not currently held. Buyers needing those certifications for direct food or pharmaceutical contact should specify the requirement at quote stage.",
    },
    {
      q: "What packaging is available for dry clay desiccant?",
      a: "Clay desiccant is supplied in paper and non-woven sachets from 1 g to 50 g, plus container strips and bulk bags. Printed private-label runs carry a minimum.",
    },
  ],
  "powder-free-blue-nitrile-gloves": [
    {
      q: "Are these nitrile gloves powder-free and latex-free?",
      a: "Yes. The product is specified as powder-free nitrile and latex-free, with blue and black color options. Buyers should confirm the final material declaration and test documents for the selected lot before regulated use.",
    },
    {
      q: "Are the gloves medical grade?",
      a: "These are sourced gloves. No CE, FDA, EN 455 or ASTM D6319 documents are on file, so they should not be bought for regulated medical use on our paperwork.",
    },
    {
      q: "What sizes and packaging are available?",
      a: "Standard sizes are XS, Small, Medium, Large, and X-Large. Packaging is typically 100 gloves per box, with export cartons quoted by size mix, destination, and recurring volume.",
    },
    {
      q: "Can DryGelWorld supply related gloves?",
      a: "Powdered nitrile gloves, latex gloves, and vinyl gloves can be discussed as related PPE sourcing requests. Availability, documents, packaging, and pricing are confirmed at quote stage.",
    },
  ],
  "powdered-nitrile-examination-gloves": [
    {
      q: "Are these nitrile gloves powdered and latex-free?",
      a: "Yes. The product is specified as powdered nitrile and latex-free, with blue and black color options. Buyers should confirm whether powdered gloves are accepted in their target market and workflow before ordering.",
    },
    {
      q: "Are the gloves medical grade?",
      a: "These are sourced gloves. No CE, FDA, EN 455 or ASTM D6319 documents are on file, so they should not be bought for regulated medical use on our paperwork.",
    },
    {
      q: "What sizes and packaging are available?",
      a: "Standard sizes are XS, Small, Medium, Large, and X-Large. Packaging is typically 100 gloves per box, with export cartons quoted by size mix, destination, and recurring volume.",
    },
    {
      q: "Can DryGelWorld supply powder-free gloves too?",
      a: "Yes. Powder-free nitrile examination gloves are listed separately and can be quoted alongside latex gloves, vinyl gloves, and other PPE sourcing requests.",
    },
  ],
  "hair-nets": [
    {
      q: "What sizes of bouffant hair nets are available?",
      a: "Standard sizes are 18-inch, 20-inch, 21-inch, and 22-inch diameter, with custom diameters available for specific production environments. All sizes use non-woven polypropylene with an elasticated edge designed for full hair containment.",
    },
    {
      q: "What is the minimum order quantity for hair nets?",
      a: "Hair nets are quoted by carton (100 count or 1000 count) with monthly volume agreements for recurring industrial buyers. There is no minimum order quantity; only printed private-label runs carry a minimum.",
    },
    {
      q: "Are color-coded hair nets available for zone-based hygiene compliance?",
      a: "Yes - green and white hair nets are stocked for zone-based production hygiene (food, pharma, electronics). Other colors are quoted on request, and only printed private-label runs carry a minimum.",
    },
    {
      q: "Which industries use bouffant hair nets from DryGelWorld?",
      a: "Hair nets are supplied to food processing, pharmaceutical manufacturing, electronics assembly, healthcare, and general industrial production where personnel hair containment is required. Hair nets are sourced PPE, and DryGelWorld's ISO 9001:2015 scope covers silica desiccant, not PPE; FDA food-contact certification is not held.",
    },
  ],
  "beard-covers": [
    {
      q: "What size of disposable beard cover does DryGelWorld supply?",
      a: "Standard disposable beard covers fit most production environments, with custom sizing available for specific industries. The material is non-woven polypropylene with an elasticated edge to fully contain facial hair during food, pharma, electronics, or industrial production.",
    },
    {
      q: "How are beard covers packaged for export?",
      a: "Beard covers ship in cartons of 100 or 1000, with bulk monthly carton agreements for recurring industrial buyers. There is no minimum order quantity; other colors are quoted on request, and only printed private-label runs carry a minimum.",
    },
    {
      q: "Are beard covers required for food production environments?",
      a: "Many food safety standards (BRC, HACCP, regional food production codes) require facial hair containment in production zones. Beard covers meet that requirement in combination with bouffant hair nets. Specific national or buyer-side compliance requirements should be confirmed with the export desk.",
    },
    {
      q: "Can beard covers be supplied in matching colors with hair nets?",
      a: "White is the stocked color. Other colors to match a hair net zone-coding system for food, pharma, electronics, and general industrial production are quoted on request, and matched orders ship together to simplify zone enforcement.",
    },
  ],
  // Each answer restates what this page's own specification says.
  "humidity-indicator-cards": [
    {
      q: "How do you read a humidity indicator card?",
      a: "Each spot is marked with a relative-humidity threshold and changes colour as the humidity inside the pack crosses it. On cobalt cards the spots go from blue (dry) to pink (humid). You read the card through the sealed pack without opening it.",
    },
    {
      q: "Are humidity indicator cards reversible?",
      a: "Yes. The cards are reversible, so the colour returns as humidity falls.",
    },
    {
      q: "Can I order cobalt-free humidity indicator cards?",
      a: "Yes. Cards are sourced in cobalt-dichloride (blue-to-pink) or cobalt-free, REACH-friendly chemistry. Test reports are confirmed against the supplied lot and are not held by DryGelWorld.",
    },
    {
      q: "What HS code applies to humidity indicator cards?",
      a: "They are commonly classified under 3822.90 or 4823.90. Confirm the classification with your customs broker before shipment.",
    },
  ],
};

// Indicative USD price ranges per silica gel product. One table, shared with
// the RFQ page's ?product= price line, so the two can never disagree; it
// lives in product-data.ts next to the priceGroups it is derived from.
export const productOfferPricing = productIndicativeUsd;

// Un-gated technical documents per product, by document-registry id. ONLY real,
// applicable files are listed: these are all silica gel products, so the silica
// SDS/TDS/material-COA/DMF-free plus the company ISO genuinely apply, and the
// product-specific spec sheet is added where one exists. Calcium chloride, clay,
// PPE and indicator cards are intentionally absent (no chemistry-specific file
// exists for them), so their pages keep the "documents on request" hub routing
// rather than surfacing an unrelated silica document. Batch COAs stay per-order.
export const productDocuments: Record<string, string[]> = {
  "retail-sachets": ["sds-silica-gel", "tds-silica-gel", "coa-white-bead-2-4mm", "dmf-free-statement", "iso-9001"],
  "paper-sachets": ["sds-silica-gel", "tds-silica-gel", "spec-paper-sachets", "coa-white-bead-2-4mm", "dmf-free-statement", "iso-9001"],
  "bulk-industrial": ["sds-silica-gel", "tds-silica-gel", "coa-white-bead-2-4mm", "dmf-free-statement", "iso-9001"],
  "container-strips": ["sds-silica-gel", "tds-silica-gel", "spec-container-strips", "dmf-free-statement", "iso-9001"],
};

/** The wording buyers search for, where the internal short name is a line name. */
export const productPlainNames: Record<string, string> = {
  "retail-sachets": "silica gel sachets",
  "paper-sachets": "paper silica gel sachets",
  "bulk-industrial": "bulk silica gel",
  "container-strips": "container desiccant strips",
};

/** Three things a buyer asks first, each taken from the product's own data. */
export const productFacts: Record<string, { value: string; label: string }[]> = {
  "retail-sachets": [
    { value: "24 hours", label: "dispatch from stock" },
    { value: "Up to 33%", label: "of its own weight in water" },
    { value: "USD 0.00385", label: "lowest price per sachet" },
  ],
  "paper-sachets": [
    { value: "24 hours", label: "dispatch from stock" },
    { value: "Up to 33%", label: "of its own weight in water" },
    { value: "USD 0.00495", label: "lowest price per sachet" },
  ],
  "bulk-industrial": [
    { value: "No minimum", label: "order quantity" },
    { value: "Up to 33%", label: "of its own weight in water" },
    { value: "USD 0.0858", label: "lowest price per pack" },
  ],
  "container-strips": [
    { value: "60+ days", label: "adsorption in transit" },
    { value: "Up to 33%", label: "of its own weight in water" },
    { value: "USD 4.62", label: "lowest price per strip" },
  ],
  "calcium-chloride-container-strip": [
    { value: "1 to 5 kg", label: "strip weights" },
    { value: "No minimum", label: "order quantity" },
    { value: "Price on quote", label: "by route and strip weight" },
  ],
  "calcium-chloride-container-bulk": [
    { value: "500 g to 2 kg", label: "bag weights" },
    { value: "No minimum", label: "order quantity" },
    { value: "Price on quote", label: "by bag weight and volume" },
  ],
  "powder-free-blue-nitrile-gloves": [
    { value: "100 gloves", label: "per box" },
    { value: "No minimum", label: "order quantity" },
    { value: "Price on quote", label: "by size mix and volume" },
  ],
  "powdered-nitrile-examination-gloves": [
    { value: "100 gloves", label: "per box" },
    { value: "No minimum", label: "order quantity" },
    { value: "Price on quote", label: "by size mix and volume" },
  ],
  "hair-nets": [
    { value: "18 to 22 inch", label: "diameters" },
    { value: "100 or 1,000", label: "pieces per carton" },
    { value: "USD 0.055", label: "export reference per piece" },
  ],
  "beard-covers": [
    { value: "100 or 1,000", label: "pieces per carton" },
    { value: "No minimum", label: "order quantity" },
    { value: "USD 0.04", label: "export reference per piece" },
  ],
  "dry-clay-desiccant": [
    { value: "Up to 25%", label: "of its own weight in water" },
    { value: "No minimum", label: "order quantity" },
    { value: "USD 2.00", label: "export reference per kg, packed" },
  ],
  "humidity-indicator-cards": [
    { value: "5 to 60% RH", label: "threshold points" },
    { value: "Reversible", label: "colour returns as humidity falls" },
    { value: "No minimum", label: "order quantity" },
  ],
};

export type PanelPicture = {
  src: string;
  alt: string;
  /** Show the whole picture on white instead of filling the panel. */
  contain?: boolean;
  /** Focal point when the picture fills the panel. */
  position?: string;
};

/** The large picture beside each product. A second one shows while the sizes
 *  or packaging row is open. */
export const productPanelPictures: Record<string, PanelPicture[]> = {
  "retail-sachets": [
    { src: "/products/white-nonindicating-clean-sachets.webp", alt: "White silica gel sachets beside a circuit board and loose beads" },
    { src: "/products/procurement-checks-silica-sachets.webp", alt: "" },
  ],
  "paper-sachets": [
    { src: "/products/real-kraft-bond.webp", alt: "Kraft paper silica gel sachets in three sizes with a bowl of beads", position: "62% 50%" },
  ],
  "bulk-industrial": [
    { src: "/products/real-bulk-supply.webp", alt: "Silica gel packs of 25, 50, 100 and 200 grams", position: "50% 50%" },
    { src: "/products/premium-bulk-supply.webp", alt: "", position: "58% 50%" },
  ],
  "container-strips": [
    { src: "/products/real-cargo-strips.webp", alt: "Desiccant strip hanging in a loaded container beside cargo sacks", position: "78% 50%" },
    { src: "/products/premium-cargo-strips.webp", alt: "", position: "82% 50%" },
  ],
  "calcium-chloride-container-strip": [
    { src: "/products/calcium-chloride-container-strip.webp", alt: "White calcium chloride strip hanging on a container wall", position: "42% 50%" },
  ],
  "calcium-chloride-container-bulk": [
    { src: "/products/calcium-chloride-container-bulk.webp", alt: "Calcium chloride desiccant bags stacked on a pallet", position: "48% 50%" },
  ],
  "powder-free-blue-nitrile-gloves": [
    { src: "/products/detail/powder-free-nitrile-examination-gloves.webp", alt: "Box of powder-free nitrile examination gloves with a blue glove", contain: true },
  ],
  "powdered-nitrile-examination-gloves": [
    { src: "/products/detail/powdered-nitrile-examination-gloves.webp", alt: "Box of powdered nitrile examination gloves with a blue glove", contain: true },
  ],
  "hair-nets": [
    { src: "/products/simple-bouffant-hair-nets.webp", alt: "Stack of white bouffant hair nets" },
  ],
  "beard-covers": [
    { src: "/products/simple-disposable-beard-covers.webp", alt: "Stack of white disposable beard covers" },
  ],
  "dry-clay-desiccant": [
    { src: "/products/detail/industrial-dry-clay-desiccant-packs.webp", alt: "Kraft and white dry clay desiccant packs with loose clay granules", contain: true },
  ],
  "humidity-indicator-cards": [
    { src: "/products/humidity-indicator-cards-2.webp", alt: "Humidity indicator cards fanned beside foil moisture-barrier bags and loose silica gel beads", position: "38% 50%" },
  ],
};
