import { seoImages } from "@/lib/seo-images";

export type ProductItem = {
  /** Complete search-result description; without it the page uses summary + priceBand. */
  metaDescription?: string;
  slug: string;
  name: string;
  shortName: string;
  // Buyer-facing H1 when `name` is an internal line name ("Technical Bond
  // Moisture Control") that a search visitor cannot map to what they typed.
  heroTitle?: string;
  // Plain-English label for quote-form dropdowns; the option value stays `name`.
  rfqLabel?: string;
  // Optional keyword-rich meta <title> override. Falls back to
  // `${shortName} | DryGelWorld` when unset.
  metaTitle?: string;
  eyebrow: string;
  summary: string;
  useCaseLine?: string;
  description: string;
  heroImage: string;
  useCases: string[];
  packingOptions: string[];
  leadTime: string;
  priceBand: string;
  featuredSizes: string[];
  colorOptions?: string[];
  sizeOptions?: string[];
  categoryPath?: string[];
  attributes?: Record<string, string>;
  /** Fill the hero frame edge-to-edge with a wide photo (cover) instead of the
      default padded, contained product render. For real lifestyle photography. */
  heroLandscape?: boolean;
  galleryImages?: {
    src: string;
    alt: string;
    label: string;
  }[];
  imageConceptPrompts?: {
    label: string;
    prompt: string;
  }[];
};

export type PriceItem = {
  label: string;
  /** Domestic Pakistan reference price, in PKR per piece. */
  unitPrice: number;
  /**
   * Fixed export reference price, in USD per piece. De-linked from PKR so
   * rupee depreciation does not silently discount international quotes.
   */
  exportUsd: number;
  grams: number;
};

export type PriceGroup = {
  title: string;
  note: string;
  items: PriceItem[];
};

export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "923330223337";
export const displayPhone = process.env.NEXT_PUBLIC_SALES_PHONE_DISPLAY?.trim() || "+92 333 022 3337";
export const phoneHref = process.env.NEXT_PUBLIC_SALES_PHONE_HREF?.trim() || "+923330223337";
export const mainEmail = process.env.NEXT_PUBLIC_MAIN_EMAIL?.trim() || "noorahmedkhan@drygelworld.com";
export const infoEmail = process.env.NEXT_PUBLIC_INFO_EMAIL?.trim() || "info@drygelworld.com";
export const salesEmail = process.env.NEXT_PUBLIC_SALES_EMAIL?.trim() || "sales@drygelworld.com";
export const exportEmail = process.env.NEXT_PUBLIC_EXPORT_EMAIL?.trim() || "export@drygelworld.com";
export const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "support@drygelworld.com";
export const companyCity = process.env.NEXT_PUBLIC_COMPANY_CITY?.trim() || "Karachi";
export const companyCountry = process.env.NEXT_PUBLIC_COMPANY_COUNTRY?.trim() || "Pakistan";
export const serviceArea = process.env.NEXT_PUBLIC_SERVICE_AREA?.trim() || "Worldwide";

// ── Physical location / NAP - single source of truth ────────────────────────
// PRIMARY NAP = the public HEAD OFFICE in Gulshan-e-Iqbal. This is the address
// VERIFIED on the Google Business Profile (with reviews + interactions), so
// schema, contact, footer, about, media-kit, every directory citation AND the
// GBP must all show THIS, identically. Do not let it drift - NAP consistency is
// the local-ranking signal. The manufacturing factory in North Karachi is a
// separate, clearly-labeled secondary location (factoryAddressFull below);
// never substitute it for the primary NAP in citations.
export const companyStreet = "A-488, Block 1, Gulshan-e-Iqbal";
export const companyAddressLocality = "Karachi";
export const companyAddressRegion = "Sindh";
export const companyPostalCode = "74000";
export const companyAddressFull = `${companyStreet}, ${companyAddressLocality}, ${companyAddressRegion} ${companyPostalCode}, ${companyCountry}`;
// = "A-488, Block 1, Gulshan-e-Iqbal, Karachi, Sindh 74000, Pakistan"
// Exact pin of the Google Business Profile, read from its Maps listing on
// 31 Dec 2026. If the profile pin is ever moved, update these to match it.
export const companyGeo = { latitude: 24.9205908, longitude: 67.0829491 };
// The profile itself, by its permanent customer ID, not an address search.
export const googleMapsUrl = "https://www.google.com/maps?cid=16604064144786581931";
export const mapEmbedUrl =
  `https://www.google.com/maps?q=${encodeURIComponent(companyAddressFull)}&output=embed`;
// Owner, 31 Dec 2026: open 24 hours, the same as the Google Business Profile.
// Factory pickup keeps its own hours (seo-landing-pages.ts).
export const openingHoursDisplay = "Open 24 hours, every day";
export const openingHoursDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
// 00:00 to 23:59 is how schema.org hours say "all day" to Google.
export const openingHoursOpen = "00:00";
export const openingHoursClose = "23:59";
// Secondary, clearly-labeled MANUFACTURING FACTORY (NOT the GBP/primary NAP).
export const factoryAddressFull =
  "1 St. 13, North Karachi Industrial Area Sector 6B, New Karachi Town, Karachi, Sindh 75950, Pakistan";
export const factoryMapEmbedUrl =
  `https://www.google.com/maps?q=${encodeURIComponent(factoryAddressFull)}&output=embed`;

export type ContactDepartment = "general" | "sales" | "export" | "support";

export const contactEmailChannels: Array<{
  id: ContactDepartment;
  label: string;
  shortLabel: string;
  email: string;
  purpose: string;
  schemaContactType: string;
  defaultSubject: string;
}> = [
  {
    id: "general",
    label: "General Contact",
    shortLabel: "General",
    email: infoEmail,
    purpose: "Company questions, introductions, and non-urgent requests.",
    schemaContactType: "customer service",
    defaultSubject: "DryGelWorld general inquiry",
  },
  {
    id: "sales",
    label: "Sales Inquiries / Quotations",
    shortLabel: "Sales",
    email: salesEmail,
    purpose: "MOQ, prices, product selection, samples, and repeat orders.",
    schemaContactType: "sales",
    defaultSubject: "DryGelWorld quotation request",
  },
  {
    id: "export",
    label: "Export / International Buyers",
    shortLabel: "Export",
    email: exportEmail,
    purpose: "FOB Karachi quotes, destinations, documents, and logistics.",
    schemaContactType: "export sales",
    defaultSubject: "DryGelWorld export inquiry",
  },
  {
    id: "support",
    label: "Customer Support / Issues",
    shortLabel: "Support",
    email: supportEmail,
    purpose: "Order follow-up, quality concerns, document updates, and claims.",
    schemaContactType: "customer support",
    defaultSubject: "DryGelWorld customer support request",
  },
];

export function getContactEmailChannel(department?: ContactDepartment | string) {
  return contactEmailChannels.find((channel) => channel.id === department) ?? contactEmailChannels[1];
}

// mailto: is not form-encoded (RFC 6068): URLSearchParams turned every space
// into a literal "+", so compose windows opened with the subject
// "DryGelWorld+quotation+request".
export function createMailtoHref(email: string, subject?: string, body?: string) {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return parts.length ? `mailto:${email}?${parts.join("&")}` : `mailto:${email}`;
}

// Sourced PPE lines. Quote forms list them under their own group so a buyer
// looking for "paper sachets" is not reading hair nets in a "silica gel" list.
export const ppeProductSlugs = new Set([
  "powder-free-blue-nitrile-gloves",
  "powdered-nitrile-examination-gloves",
  "hair-nets",
  "beard-covers",
]);

// Indicative USD export reference per product, taken from the published
// priceGroups below (min/max exportUsd of each product's size range). Feeds
// the product page's Offer JSON-LD and stat row, and the RFQ page's price line
// on ?product= arrivals. Only products with a real published price appear;
// PPE, clay, calcium chloride and indicator cards are quote-only on purpose.
export const productIndicativeUsd: Record<string, { lowPrice: number; highPrice: number; offerCount: number }> = {
  "retail-sachets": { lowPrice: 0.00385, highPrice: 0.0154, offerCount: 7 },
  "paper-sachets": { lowPrice: 0.00495, highPrice: 0.0748, offerCount: 6 },
  "bulk-industrial": { lowPrice: 0.0858, highPrice: 2.04, offerCount: 6 },
  "container-strips": { lowPrice: 4.62, highPrice: 21.34, offerCount: 4 },
};

export const productCatalog: ProductItem[] = [
  {
    slug: "retail-sachets",
    metaDescription:
      "Silica gel sachets from 0.5g to 20g for electronics, leather goods and retail packs. Dispatched from Karachi under ISO 9001:2015, with SDS and COA.",
    name: "Silica Gel Sachets 0.5g-20g (Precision Grade)",
    shortName: "Precision Units",
    metaTitle: "Silica Gel Sachets | Retail & Unit-Pack Desiccant",
    eyebrow: "Unit-Level Protection",
    summary:
      "Engineered for sub-package moisture control in electronics, precision engineering, and elite consumer goods.",
    useCaseLine: "Optimal for high-precision components and unit-level packaging.",
    description:
      "Our precision-grade units are designed for integration directly within technical packaging. They are critical for high-end electronics, precision apertures, and luxury leather exports where unit-level integrity is non-negotiable.",
    heroImage: seoImages.silicaGelSachets.src,
    useCases: [
      "Aerospace and semiconductor shielding",
      "High-end footwear and luxury leather",
      "Precision medical instrumentation",
      "Retail-ready electronic sub-assemblies",
    ],
    packingOptions: [
      "Material: breathable paper / technical fiber options",
      "Adsorption Capacity: >32% at 90% RH",
      "Document support: ISO 9001:2015, SDS, COA, DMF-free statement on request",
    ],
    leadTime: "Stock sizes dispatch within 24 hours ex-Karachi; printed private label +5–10 days",
    priceBand: "Tiered by size and carton volume; indicative USD per piece on the price list",
    featuredSizes: ["0.5 gm", "1 gm", "2 gm", "3 gm", "5 gm", "10 gm", "20 gm"],
  },
  {
    slug: "paper-sachets",
    metaDescription:
      "Breathable paper silica gel sachets, 1g to 20g, for export cartons, textiles and machinery parts. Stock leaves Karachi within 24 hours, SDS and COA.",
    name: "Technical Bond Moisture Control",
    shortName: "Technical Bond",
    heroTitle: "Paper silica gel sachets, 1g–20g, factory-direct",
    rfqLabel: "Paper silica gel sachets 1g–20g (Technical Bond)",
    metaTitle: "Paper Silica Gel Sachets | Breathable B2B Packs",
    eyebrow: "Breathable paper sachets · 1g–20g",
    summary:
      "High-efficiency adsorption packs for general industrial cartons and volume inventory management.",
    useCaseLine: "Standard protection for industrial warehousing and scale logistics.",
    description:
      "Technical Bond sachets provide a high-performance balance for general industrial cargo. These are the workhorse of global trade, protecting everything from heavy machinery parts to large-scale textile shipments.",
    heroImage: seoImages.silicaGelSachets.src,
    useCases: [
      "Standard export carton stabilization",
      "Industrial spare parts inventory",
      "Bulk commodity moisture shielding",
      "Distributor and reseller supply chains",
    ],
    packingOptions: [
      "Material: Technical Bond Porous Paper",
      "Pore Size: Optimized for rapid adsorption",
      "Packaging: Dust-free industrial integrity",
    ],
    leadTime: "Stock dispatches within 24 hours ex-Karachi; printed private label +5–10 days after artwork sign-off",
    priceBand: "Tiered by gram size and carton volume; indicative USD per piece on the price list",
    featuredSizes: ["1 gm", "2 gm", "3 gm", "10 gm", "15 gm", "20 gm"],
  },
  {
    slug: "bulk-industrial",
    name: "Enterprise Bulk Logistics Supply",
    shortName: "Enterprise Bulk",
    heroTitle: "Bulk silica gel beads and packs, by the kg",
    rfqLabel: "Bulk silica gel beads and packs, 25g–25kg (by the kg)",
    metaTitle: "Bulk Silica Gel Beads | Drums, Sacks & Jumbo Bags",
    eyebrow: "Bulk formats · 25g packs to 25kg bags",
    summary:
      "High-capacity desiccant formats for warehouse stabilization, industrial lines, and regional distribution hub supply.",
    useCaseLine: "Heavy-duty coverage for expansive industrial and logistics environments.",
    description:
      "Our enterprise bulk range is designed for facility-scale moisture control programs. These high-capacity units are essential for maintaining dry-state integrity in large-scale warehouses and heavy industrial manufacturing zones.",
    heroImage: seoImages.industrialBulk.src,
    useCases: [
      "Facility-wide moisture management",
      "Continuous industrial assembly lines",
      "Regional distribution and hub inventory",
      "Large-bore machinery and infrastructure parts",
    ],
    packingOptions: [
      "Capacities: 25g to 500g high-bore units",
      "Standard: packed and supplied under ISO 9001:2015",
      "Config: Customizable industrial density",
    ],
    leadTime: "Packs ship from stock; loose bulk tonnage lead time confirmed at quote",
    priceBand: "Quoted by kg, pallet, or monthly tonnage; indicative USD per pack on the price list",
    featuredSizes: ["25 grams", "50 grams", "100 grams", "200 grams", "250 grams", "500 grams"],
  },
  {
    slug: "container-strips",
    name: "VoyaSorb Container Strips",
    shortName: "VoyaSorb Strips",
    heroTitle: "Container desiccant hanging strips, 1–5 kg (VoyaSorb)",
    rfqLabel: "Container desiccant hanging strips 1–5 kg (VoyaSorb)",
    // Keyword-first: the opening words of a title tag are the most valuable
    // ranking real estate, and nobody searches the brand name. The brand
    // carries in the H1 and body copy instead.
    metaTitle: "Container Desiccant Strips | 1-5 kg Hanging Cargo Desiccant",
    eyebrow: "VoyaSorb System",
    summary:
      "High-adsorption maritime hanging strips for international container loads, long-haul shipping, and extreme humidity transit.",
    useCaseLine: "Ultimate protection for maritime export and international logistics.",
    description:
      "VoyaSorb Container Strips are the hanging-strip format of our VoyaSorb container desiccant system, engineered for the extreme humidity shifts of maritime transit. They hang inside the container and protect high-value export loads over long-haul oceanic routes, pair them with VoyaSorb Bulk Bags when a cargo needs both hanging and floor-level moisture control.",
    heroImage: seoImages.containerDesiccant.src,
    useCases: [
      "International ocean freight containers",
      "Extreme-humidity logistics routes",
      "Long-haul intermodal cargo transport",
      "High-value export consignment stabilization",
    ],
    packingOptions: [
      "Sizes: 1 kg, 2 kg, 3 kg & 5 kg multi-chamber cargo strips",
      "Seal: Double-welded high-integrity seams",
      "Transit: 60+ Day Adsorption Protection",
    ],
    leadTime: "Aligned with international shipping windows",
    priceBand: "Quoted by route, container volume, and dispatch schedule",
    featuredSizes: ["1 kg strip", "2 kg strip", "3 kg strip", "5 kg strip"],
  },
  {
    slug: "calcium-chloride-container-strip",
    metaDescription:
      "VoyaSorb calcium chloride hanging strips, 1kg to 5kg, for 20ft and 40ft containers on humid sea routes. SDS and COA on request, quoted FOB Karachi.",
    name: "VoyaSorb Calcium Chloride Container Strip",
    rfqLabel: "Calcium chloride container strips (VoyaSorb)",
    shortName: "VoyaSorb CaCl₂ Strip",
    metaTitle: "Calcium Chloride Container Strip | High-Capacity Desiccant",
    eyebrow: "VoyaSorb System",
    summary:
      "High-capacity calcium chloride hanging strips for sea-freight containers, humid routes, and container-rain risk.",
    useCaseLine: "High-uptake hanging strip format for long ocean freight and humid container lanes.",
    description:
      "The high-uptake calcium chloride option in the VoyaSorb container desiccant system. These deliquescent cargo strips are built for high-humidity sea freight: the strip hangs inside the container and converts absorbed moisture into contained brine/gel inside the pouch, making pouch integrity and correct installation important for cargo safety. Choose the calcium chloride strip when the moisture load is heavy; choose VoyaSorb Container Strips (silica gel) for cleaner, dust-free cargo.",
    heroImage: "/products/calcium-chloride-container-strip.webp",
    useCases: [
      "Long-haul ocean freight containers",
      "Humid export routes with container-rain risk",
      "Textiles, furniture, wood, paper, and general cargo",
      "High-moisture-load 20ft and 40ft container programs",
    ],
    packingOptions: [
      "Material: calcium chloride moisture absorber in leak-resistant hanging strip format",
      "Format: multi-chamber strip with hanging tabs / hooks",
      "Application: hang inside shipping container walls before doors are sealed",
      "Document support: SDS and COA on request; certifications confirmed by supplied lot",
    ],
    leadTime: "Quoted by strip weight, route, container size, and dispatch schedule",
    priceBand: "Quote-only cargo item. Pricing depends on strip weight, container plan, destination, and order volume.",
    featuredSizes: ["1 kg strip", "2 kg strip", "3 kg strip", "5 kg strip", "Custom"],
    categoryPath: ["Calcium Chloride", "Container Desiccant", "Hanging Strip"],
    attributes: {
      "Product Type": "Calcium Chloride Container Desiccant Strip",
      Material: "Calcium chloride moisture absorber",
      Format: "Hanging strip / multi-chamber pouch",
      Application: "Shipping container moisture control",
      "Typical Sizes": "1 kg, 2 kg, 3 kg, 5 kg, custom",
      "Use Environment": "Closed sea-freight containers",
      "Document Support": "SDS and COA on request",
    },
  },
  {
    slug: "calcium-chloride-container-bulk",
    metaDescription:
      "VoyaSorb calcium chloride floor bags, 500g to 2kg, for pallets and containers on humid export routes. SDS and COA on request, quoted FOB Karachi.",
    name: "VoyaSorb Calcium Chloride Bulk Bags",
    rfqLabel: "Calcium chloride bulk floor bags (VoyaSorb)",
    shortName: "VoyaSorb CaCl₂ Bags",
    metaTitle: "Calcium Chloride Bulk Bags | Container Moisture Absorber",
    eyebrow: "VoyaSorb System",
    summary:
      "Bulk calcium chloride desiccant bags for container cargo, storage, pallets, and high-humidity export shipments.",
    useCaseLine: "Bulk bag format for cargo-level moisture absorption in containers and storage zones.",
    description:
      "The floor- and pallet-level format of the VoyaSorb container desiccant system. These bulk calcium chloride bags give high moisture uptake in container cargo, warehouse staging, and palletized export loads. They are quote-only because bag size, pouch construction, carton packing, destination, and documentation vary by shipment, use them alongside VoyaSorb hanging strips for full-container coverage.",
    heroImage: "/products/calcium-chloride-container-bulk.webp",
    useCases: [
      "Container cargo moisture absorption",
      "Pallet and warehouse humidity control",
      "Furniture, textiles, wood, paper, and general cargo",
      "High-humidity export lanes and seasonal shipments",
    ],
    packingOptions: [
      "Material: calcium chloride moisture absorber",
      "Format: non-woven / pouch bag format by requirement",
      "Packaging: export cartons or pallet quantities by order",
      "Document support: SDS and COA on request; certifications confirmed by supplied lot",
    ],
    leadTime: "Quoted by bag size, carton volume, route, and dispatch schedule",
    priceBand: "Quote-only B2B item. Pricing depends on bag weight, carton packing, destination, and volume.",
    featuredSizes: ["500 g bag", "1 kg bag", "2 kg bag", "Custom"],
    categoryPath: ["Calcium Chloride", "Container Desiccant", "Bulk Bags"],
    attributes: {
      "Product Type": "Calcium Chloride Bulk Desiccant Bag",
      Material: "Calcium chloride moisture absorber",
      Format: "Bulk bag / pouch",
      Application: "Container cargo and warehouse moisture control",
      "Typical Sizes": "500 g, 1 kg, 2 kg, custom",
      "Use Environment": "Containers, pallets, warehouse staging",
      "Document Support": "SDS and COA on request",
    },
  },
  {
    slug: "powder-free-blue-nitrile-gloves",
    metaDescription:
      "Powder-free blue nitrile examination gloves for medical, pharma, food handling and electronics work, where residue must not reach the product or skin.",
    name: "Powder-Free Nitrile Examination Gloves",
    shortName: "Powder-Free Nitrile Gloves",
    metaTitle: "Powder-Free Nitrile Examination Gloves | DryGelWorld",
    eyebrow: "Nitrile Gloves",
    summary:
      "Powder-free nitrile gloves - the residue-free specification that medical, pharma, food-contact, and electronics buyers default to when donning powder cannot touch the product or the patient.",
    useCaseLine: "The residue-free glove for workflows where powder contamination is a rejection.",
    description:
      "Powder-free is the specification to order when residue matters: no donning powder means nothing transfers to a wound, a tablet line, a food surface, or an electronics assembly. That is why powder-free has become the default for medical examination (the US FDA banned powdered patient-examination gloves in 2017), for pharma and food-contact QA regimes, and for any buyer whose auditor asks what touches the product. The trade-off against the powdered version is donning speed on sweaty, high-turnover shifts - if that is your bottleneck and residue is not a concern, see the powdered nitrile gloves instead.",
    heroImage: "/products/powder-free-nitrile-examination-gloves.webp",
    useCases: [
      "Medical examination and clinics - the powder-free spec most health regulators now expect",
      "Pharma and food processing lines where residue on product fails QA",
      "Laboratory and cleanwork handling where particulate matters",
      "Electronics and coating work where powder transfer marks the workpiece",
    ],
    packingOptions: [
      "Material: nitrile synthetic rubber, latex-free, powder-free",
      "Available colors: blue and black",
      "Surface: textured fingertips for improved wet/dry grip",
      "Cuff: beaded cuff, standard examination length",
      "Packaging: 100 gloves per box; export cartons quoted by volume",
      "Compliance: sourced product; no CE, FDA or EN 455 documents on file",
    ],
    leadTime: "Quoted by size mix, carton volume, and dispatch schedule",
    priceBand: "Quote-only B2B PPE item. Pricing depends on grade, certifications, size mix, and carton volume.",
    featuredSizes: ["XS", "Small", "Medium", "Large", "X-Large"],
    colorOptions: ["Blue", "Black"],
    sizeOptions: ["XS", "Small", "Medium", "Large", "X-Large"],
    categoryPath: ["Disposable Gloves", "Nitrile Gloves", "Powder-Free"],
    attributes: {
      "Product Type": "Examination / Industrial Gloves",
      Material: "Nitrile",
      "Powder Type": "Powder-Free",
      Color: "Blue, Black",
      Sterility: "Non-Sterile",
      Grade: "Industrial use (no medical-device documents on file)",
      Surface: "Textured Fingertips",
      Cuff: "Beaded Cuff, Standard Length",
      "Sizes Available": "XS, Small, Medium, Large, X-Large",
      Packaging: "100 gloves per box",
    },
  },
  {
    slug: "powdered-nitrile-examination-gloves",
    metaDescription:
      "Cornstarch-powdered nitrile gloves that slide on fast for busy industrial shifts. Supplied by the export carton. Not for patient exams in the US.",
    name: "Powdered Nitrile Examination Gloves",
    shortName: "Powdered Nitrile Gloves",
    metaTitle: "Powdered Nitrile Examination Gloves | DryGelWorld",
    eyebrow: "Nitrile Gloves",
    summary:
      "Powdered nitrile gloves - cornstarch-dusted for fast donning on high-turnover industrial shifts where glove changes are constant and residue on the work is not a concern.",
    useCaseLine: "The fast-donning glove for shifts that change gloves every few minutes.",
    description:
      "The cornstarch donning powder is the whole point of this glove: hands slide in fast even when damp, which is what a cleaning crew, a workshop, or a packing floor changing gloves dozens of times per shift actually needs, usually at a lower landed cost than powder-free. The same powder is also its limit - it can transfer to whatever is handled, so buyers in medicine should note the US FDA banned powdered patient-examination gloves in 2017, and product-contact QA regimes generally specify powder-free. If residue on the work matters, order the powder-free version; if donning speed on an industrial floor matters, this is the one.",
    heroImage: "/products/powdered-nitrile-examination-gloves.webp",
    useCases: [
      "Industrial cleaning and maintenance crews with constant glove changes",
      "Workshops and packing floors where damp hands make powder-free gloves slow to don",
      "General PPE programs priced per carton for recurring supply",
      "Markets where powdered examination gloves remain accepted - confirm your regulator before medical use",
    ],
    packingOptions: [
      "Material: nitrile synthetic rubber, latex-free, powdered",
      "Available colors: blue and black",
      "Surface: textured fingertips for improved wet/dry grip",
      "Cuff: beaded cuff, standard examination length",
      "Packaging: 100 gloves per box; export cartons quoted by volume",
      "Compliance: sourced product; no CE, FDA or EN 455 documents on file",
    ],
    leadTime: "Quoted by size mix, carton volume, and dispatch schedule",
    priceBand: "Quote-only B2B PPE item. Pricing depends on grade, certifications, size mix, and carton volume.",
    featuredSizes: ["XS", "Small", "Medium", "Large", "X-Large"],
    colorOptions: ["Blue", "Black"],
    sizeOptions: ["XS", "Small", "Medium", "Large", "X-Large"],
    categoryPath: ["Disposable Gloves", "Nitrile Gloves", "Powdered"],
    attributes: {
      "Product Type": "Examination / Industrial Gloves",
      Material: "Nitrile",
      "Powder Type": "Powdered",
      Color: "Blue, Black",
      Sterility: "Non-Sterile",
      Grade: "Industrial use (no medical-device documents on file)",
      Surface: "Textured Fingertips",
      Cuff: "Beaded Cuff, Standard Length",
      "Sizes Available": "XS, Small, Medium, Large, X-Large",
      Packaging: "100 gloves per box",
    },
  },
  {
    slug: "hair-nets",
    name: "Bouffant Hair Nets for Safety and PPE",
    shortName: "Hair Nets",
    metaTitle: "Bouffant Hair Nets | Food & Factory PPE Supplier",
    eyebrow: "Industrial Safety PPE",
    summary:
      "Disposable bouffant hair nets in green and white for food processing, manufacturing, healthcare, and industrial PPE programs.",
    useCaseLine: "Standard hair-containment PPE for safety-critical workspaces.",
    description:
      "Bouffant hair nets keep loose hair contained during food handling, manufacturing, healthcare, and cleanroom operations. DryGelWorld supplies non-woven polypropylene bouffant nets in 18, 20, 21, and 22 inch diameters, with green for designated zones and white for general use.",
    heroImage: "/products/simple-bouffant-hair-nets.webp",
    useCases: [
      "Food processing and packaging line PPE",
      "Manufacturing and assembly hairshed prevention",
      "Healthcare, pharma, and laboratory hygiene",
      "Foodservice, catering, and hospitality compliance",
    ],
    packingOptions: [
      "Material: non-woven polypropylene (PP) with elasticated edge",
      "Standard sizes: 18\", 20\", 21\", 22\" diameter",
      "Colors stocked: green and white",
      // TODO: confirm real certifications held by the supply source.
      // Food-grade PPE often expects FDA / FSSC 22000 / EU 1935/2004 alignment;
      // do not advertise certs that are not formally held.
      "Document support: discuss compliance requirements per buyer market",
    ],
    leadTime: "Quoted by carton volume and dispatch schedule",
    priceBand: "Export reference from ~USD 0.055 / piece (B2B) · tiered by carton volume",
    featuredSizes: ["18 inch", "20 inch", "21 inch", "22 inch"],
  },
  {
    slug: "beard-covers",
    metaDescription:
      "Disposable non-woven beard covers (beard nets) for food processing, healthcare and manufacturing lines that need facial hair contained. Carton packs.",
    name: "Disposable Beard Covers for Safety and PPE",
    shortName: "Beard Covers",
    metaTitle: "Disposable Beard Covers | Food-Industry PPE",
    eyebrow: "Industrial Safety PPE",
    summary:
      "Disposable beard covers (beard nets) for food handling, manufacturing, healthcare, and other safety-critical workspaces where facial-hair containment is required.",
    useCaseLine: "PPE compliance for facial-hair containment in safety-critical operations.",
    description:
      "Beard covers, also called beard nets or beard guards, contain facial hair during food preparation, manufacturing operations, and healthcare procedures where contamination control matters. DryGelWorld supplies non-woven polypropylene beard covers in standard production sizes, packed by the carton.",
    heroImage: "/products/simple-disposable-beard-covers.webp",
    useCases: [
      "Food processing and bakery handling",
      "Manufacturing and assembly safety programs",
      "Healthcare, pharma, and laboratory hygiene",
      "Foodservice and catering compliance",
    ],
    packingOptions: [
      "Material: non-woven polypropylene with elasticated edge",
      "Carton packs: typical 100 or 1000 pieces per carton",
      // TODO: confirm real certifications. Same caveat as hair nets - do not
      // advertise certs not formally held.
      "Document support: discuss compliance per buyer market",
    ],
    leadTime: "Quoted by carton volume and dispatch schedule",
    priceBand: "Export reference from ~USD 0.04 / piece (B2B) · tiered by carton volume",
    featuredSizes: ["Standard", "Custom"],
  },
  {
    slug: "dry-clay-desiccant",
    name: "Industrial Dry Clay Desiccant",
    shortName: "Dry Clay",
    metaTitle: "Dry Clay Desiccant | Industrial Clay Moisture Absorber",
    eyebrow: "Industrial Clay",
    summary:
      "Activated clay desiccant packs for industrial packaging, durable-goods storage, and cost-sensitive moisture control programs.",
    useCaseLine: "Cost-effective humidity control for less precision-critical industrial cargo.",
    description:
      "Dry clay desiccant uses activated bentonite or montmorillonite to adsorb humidity in industrial packaging, durable goods, and storage applications. It is often supplied alongside silica gel for buyers who need a tiered moisture-protection portfolio across export cartons: clay for cost-sensitive bulk packaging and silica gel for precision or pharma-style packs.",
    heroImage: "/products/industrial-dry-clay-desiccant-packs.webp",
    useCases: [
      "Durable industrial goods packaging",
      "Heavy-machinery and parts storage",
      "Bulk export cartons for cost-sensitive cargo",
      "Tiered moisture programs alongside silica gel",
    ],
    packingOptions: [
      "Material: activated bentonite or montmorillonite clay",
      "Format: sachets, bags, or industrial cartons by requirement",
      "Document support: SDS, COA, DMF-free statement on request",
    ],
    leadTime: "Quoted by format, volume, and dispatch schedule",
    priceBand: "Export reference from ~USD 2.00 / kg packed · tiered by format & volume",
    featuredSizes: ["1 g", "5 g", "10 g", "25 g", "50 g", "Custom"],
  },
  {
    slug: "humidity-indicator-cards",
    name: "Humidity Indicator Cards (HIC)",
    shortName: "Humidity Indicator Cards",
    metaTitle: "Humidity Indicator Cards (HIC) Supplier | MSD Packaging",
    eyebrow: "Humidity Indicator",
    summary:
      "Reversible humidity indicator cards that change colour at set relative-humidity thresholds, for moisture-sensitive electronics, dry-pack, and export QC. Sourced and private-labelled to your specification.",
    useCaseLine: "A visual moisture check that pairs with desiccant inside sealed moisture-barrier packaging.",
    description:
      "Humidity indicator cards are the visual half of a dry pack: the desiccant controls the moisture, the card reports it. A QC operator reads a sealed pack's moisture state from the colour-changing spots without opening it. DryGelWorld sources and private-labels these cards to your specification, in cobalt or cobalt-free (REACH-friendly) chemistry and any spot layout, with compliance confirmed per supplied lot.",
    heroImage: "/products/humidity-indicator-cards-photo.webp",
    heroLandscape: true,
    useCases: [
      "Moisture-sensitive electronics and PCB dry-pack (with desiccant + barrier bag)",
      "Incoming and outgoing QC checks without opening the sealed pack",
      "Export cartons where a visual humidity record supports damage claims",
      "Pharma, optics, and precision goods needing a documented dry state",
    ],
    packingOptions: [
      "Format: reversible spot card; common layouts are single-spot and 3-, 4-, or 6-spot",
      "Thresholds: typical spot points 5, 10, 20, 30, 40, 50, 60% RH, configured to your spec",
      "Chemistry: cobalt-dichloride (blue-to-pink) or cobalt-free (REACH-friendly) on request",
      "Packing: sealed moisture-barrier can or foil bag; count per pack quoted by volume",
      "Standards: JEDEC J-STD-033-style cards available if specified; test reports and compliance confirmed against the supplied lot, not held by DryGelWorld",
      "Pairs with: silica gel or clay desiccant and moisture-barrier (MBB) bags for a full dry pack",
    ],
    leadTime: "Quoted by spot layout, chemistry, pack count, and dispatch schedule",
    priceBand: "Quote-only sourced item. Pricing depends on spot layout, chemistry, pack count, and any standard/compliance requirement.",
    featuredSizes: ["Single-spot", "3-spot", "4-spot", "6-spot", "Custom layout"],
    colorOptions: ["Cobalt (blue-to-pink)", "Cobalt-free (REACH-friendly)"],
    sizeOptions: ["Single-spot", "3-spot", "4-spot", "6-spot", "Custom layout"],
    categoryPath: ["Moisture Control", "Humidity Indicator", "MSD Dry Pack"],
    attributes: {
      "Product Type": "Humidity Indicator Card (reversible)",
      "Reads": "Relative humidity inside a sealed pack",
      "Spot Layouts": "Single-spot, 3-spot, 4-spot, 6-spot, custom",
      "Threshold Points": "5–60% RH, configured to spec",
      Chemistry: "Cobalt-dichloride or cobalt-free (REACH-friendly)",
      Reversible: "Yes, colour returns as humidity falls",
      Packaging: "Sealed moisture-barrier can or foil bag",
      Sourcing: "Sourced / private-label; not manufactured by DryGelWorld",
      Standards: "JEDEC J-STD-033-style available if specified; confirmed per lot",
      "Pairs With": "Desiccant + moisture-barrier bag",
    },
    galleryImages: [
      {
        src: "/products/humidity-indicator-cards-2.webp",
        alt: "Humidity indicator cards fanned beside foil moisture-barrier bags and loose silica gel beads",
        label: "Cards ship alongside desiccant and moisture-barrier bags for a complete dry pack",
      },
    ],
  },
];

// Pricing basis (reviewed 2026-05): domestic = PKR per piece (kept at market
// for Pakistan), export = fixed USD per piece set against India/China/UAE B2B
// ranges so the brand reads premium internationally without rupee erosion.
/**
 * Loose beads sold by weight inside Pakistan, in PKR per kg, before courier
 * and sales tax. The owner approved publishing these on 22 Dec 2026 (rates set
 * 16 Nov 2026). Pakistan only: buyers abroad are quoted in USD, never in these
 * rupee figures. 2-4 mm is the bead size we stock.
 */
export const looseBeadPricesPkr = [
  { label: "White silica gel beads, loose (2-4 mm)", grade: "white", pkrPerKg: 750 },
  { label: "Blue indicating silica gel beads, loose (2-4 mm)", grade: "blue", pkrPerKg: 1000 },
] as const;

export const priceGroups: PriceGroup[] = [
  {
    title: "Small Sizes",
    note: "Compact retail and light packing",
    items: [
      // PKR unitPrice set 2026-08-06 from the owner's written price list plus
      // the 20% uplift he instructed ("sab main 20% barha do"), then a further
      // +10% on 2026-09-29 ("prize list ko 10% increase krdu jitni bhi daale
      // hue"). Sizes absent from the original list (4/5 gm PP, 2/3/5 kg strips)
      // carry the same uplift so one rule moves the whole table. Values under
      // PKR 100 are rounded to two decimals, the rest to whole rupees.
      // exportUsd moved by the same 10% on 2026-09-29 ("in sab parh bhii 10%"),
      // which is the first time the export column has been raised - the +20%
      // round on 6 Aug was domestic only. productIndicativeUsd below is the
      // min/max of this column and was recomputed with it, or the Offer
      // JSON-LD would contradict the table it is generated from.
      // 24 Nov 2026: this group only, PKR +20% ("20% barah du sirf small
      // packets par"), rounded to two decimals. Was 0.92 / 1.19 / 1.32 / 2.05,
      // and the hand-set 3/4/5 gm 2.89 / 3.99 / 4.89 (owner, 30 Sep). The
      // exportUsd column was NOT moved this time, and Paper Sachet and Bulk &
      // Strip are unchanged, so small PP 2 and 3 gm now cost more than paper.
      { label: "0.5 gm", unitPrice: 1.1, exportUsd: 0.00385, grams: 0.5 },
      { label: "1 gm", unitPrice: 1.43, exportUsd: 0.00495, grams: 1 },
      { label: "1 gm XL", unitPrice: 1.58, exportUsd: 0.00572, grams: 1 },
      { label: "2 gm", unitPrice: 2.46, exportUsd: 0.00792, grams: 2 },
      { label: "3 gm", unitPrice: 3.47, exportUsd: 0.0099, grams: 3 },
      { label: "4 gm", unitPrice: 4.79, exportUsd: 0.0121, grams: 4 },
      { label: "5 gm", unitPrice: 5.87, exportUsd: 0.0154, grams: 5 },
    ],
  },
  {
    title: "Paper Sachet",
    note: "Popular sachet range",
    items: [
      { label: "1 gm", unitPrice: 1.45, exportUsd: 0.00495, grams: 1 },
      { label: "2 gm", unitPrice: 2.38, exportUsd: 0.00792, grams: 2 },
      { label: "3 gm", unitPrice: 3.04, exportUsd: 0.0105, grams: 3 },
      { label: "10 gm", unitPrice: 10.56, exportUsd: 0.0319, grams: 10 },
      { label: "15 gm", unitPrice: 17.16, exportUsd: 0.0572, grams: 15 },
      { label: "20 gm", unitPrice: 23.76, exportUsd: 0.0748, grams: 20 },
    ],
  },
  {
    title: "Bulk & Strip",
    note: "Industrial and shipment formats",
    items: [
      { label: "25 grams", unitPrice: 33, exportUsd: 0.0858, grams: 25 },
      { label: "50 grams", unitPrice: 66, exportUsd: 0.171, grams: 50 },
      { label: "100 grams", unitPrice: 132, exportUsd: 0.429, grams: 100 },
      { label: "200 grams", unitPrice: 264, exportUsd: 0.858, grams: 200 },
      { label: "250 grams", unitPrice: 330, exportUsd: 1.04, grams: 250 },
      { label: "500 grams", unitPrice: 660, exportUsd: 2.04, grams: 500 },
      { label: "1 kg strip", unitPrice: 1254, exportUsd: 4.62, grams: 1000 },
      { label: "2 kg strip", unitPrice: 2442, exportUsd: 8.91, grams: 2000 },
      { label: "3 kg strip", unitPrice: 3564, exportUsd: 13.09, grams: 3000 },
      { label: "5 kg strip", unitPrice: 5808, exportUsd: 21.34, grams: 5000 },
    ],
  },
];

// Indicative band applied around the fixed export reference (exportUsd).
// Final quotes move within it on packaging, certification scope, volume,
// payment terms and Incoterm. Every USD price display uses usdBandRange(), so
// /pricing and the landing pages cannot show two figures for one item: the
// sachets page once printed the bare reference ("USD 3.85 per 1,000") while
// /pricing showed "$3.47 to $5.00" for the same 0.5 g sachet.
export const exportUsdBand = { low: 0.9, high: 1.3 } as const;

export function fmtUsdReference(value: number) {
  if (value >= 100) return value.toFixed(0);
  if (value >= 1) return value.toFixed(2);
  return value.toFixed(4);
}

/** "$3.47 to $5.00" for a reference of 3.85 (pass exportUsd x 1000 for per-1,000). */
export function usdBandRange(reference: number) {
  return `$${fmtUsdReference(reference * exportUsdBand.low)} to $${fmtUsdReference(reference * exportUsdBand.high)}`;
}

/** The low end of the band, for "from $3.47" lines. */
export function usdBandFrom(reference: number) {
  return `$${fmtUsdReference(reference * exportUsdBand.low)}`;
}

// ---------------------------------------------------------------------------
// Commercial terms, derived once so no page can contradict another.
//
// Before this existed the site stated its MOQ four ways ("No minimum order
// quantity", "from 100 kg or 100,000 sachets", "Discuss MOQ by carton size",
// "Low MOQ") and its sachet range five ways (0.5g-1kg, 0.5g-100g, 0.5g-500g,
// 0.5g-20g, 0.5g-10g). A procurement manager who reads two of those on one
// page concludes the supplier does not know its own terms.
//
// Confirmed by the owner, 4 Sep 2026: there is genuinely no minimum order,
// and /pricing (priceGroups above) is the complete and correct size list.
// ---------------------------------------------------------------------------

export const moqStatement =
  "No minimum order quantity. Trial and sample quantities are supplied in every format, and the rate improves with volume.";

/** One-line form for spec tables and chips. */
export const moqShort = "No minimum order quantity";

// What is made in Karachi and what is bought in. Owner's brief, 22 Dec 2026:
// "Our business packs and converts sourced silica gel beads into finished
// sachets and strips. Do not falsely claim that we synthesize or chemically
// manufacture raw silica gel beads." The site said "manufacturer since 1983"
// on 100+ pages and, on the Pakistan page, listed clay and calcium chloride as
// sourced - which read as if the silica beads were made in-house. The batch
// COA is the bead producer's mill certificate, not our own test.
/** Full statement, for About, the manufacturer pages, FAQs and llms.txt. */
export const beadSourcingStatement =
  "DryGelWorld manufactures finished desiccant products: silica gel sachets, packs and container strips are filled, sealed and packed at our Karachi facility. " +
  "The silica gel beads themselves (white 2-4 mm and blue indicating 2-4 mm) are sourced from an established bead producer; we do not synthesise silica gel. " +
  "The batch certificate of analysis supplied with an order is the bead producer's certificate, and our ISO 9001:2015 certificate covers the packaging and supply of silica desiccant.";

/** One-line form for spec rows and short answers. */
export const beadSourcingShort =
  "Finished sachets, packs and strips are made in Karachi from sourced silica gel beads; the beads are not synthesised in-house.";

function gramsRange(items: PriceItem[]) {
  const grams = items.map((item) => item.grams);
  return { min: Math.min(...grams), max: Math.max(...grams) };
}

function fmtGrams(grams: number) {
  if (grams >= 1000) return `${grams / 1000}kg`;
  return `${grams % 1 === 0 ? grams : grams.toFixed(1)}g`;
}

const sachetItems = priceGroups
  .filter((group) => group.title === "Small Sizes" || group.title === "Paper Sachet")
  .flatMap((group) => group.items);
const bulkStripItems = priceGroups.filter((group) => group.title === "Bulk & Strip").flatMap((group) => group.items);
const packItems = bulkStripItems.filter((item) => item.grams < 1000);
const stripItems = bulkStripItems.filter((item) => item.grams >= 1000);

const sachetSpan = gramsRange(sachetItems);
const packSpan = gramsRange(packItems);
const stripSpan = gramsRange(stripItems);

/** e.g. "0.5g-20g" - the sachet range actually on the price list. */
export const sachetSizeRange = `${fmtGrams(sachetSpan.min)}-${fmtGrams(sachetSpan.max)}`;
/** e.g. "25g-500g" - carton packs and bags, not sachets. */
export const packSizeRange = `${fmtGrams(packSpan.min)}-${fmtGrams(packSpan.max)}`;
/** e.g. "1kg-5kg" - container hanging strips. */
export const stripSizeRange = `${fmtGrams(stripSpan.min)}-${fmtGrams(stripSpan.max)}`;

/** "Sachets 0.5g-20g, packs 25g-500g, container strips 1kg-5kg" */
export const formatRangeSentence = `Sachets ${sachetSizeRange}, packs ${packSizeRange}, container strips ${stripSizeRange}`;

/** Total published SKUs, for "N formats" claims. */
export const publishedFormatCount = priceGroups.reduce((n, group) => n + group.items.length, 0);

export const priceOptions = priceGroups.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    key: `${group.title}-${item.label}`,
    groupTitle: group.title,
    groupNote: group.note,
  })),
);

export function getProductBySlug(slug: string) {
  return productCatalog.find((product) => product.slug === slug);
}
