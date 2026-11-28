/*
 * Two buyer pages written by hand for searches that had no page of their own
 * (research of 27 Nov 2026, reports/DryGelWorld authority and top 20 plan.md):
 *
 *   /silica-gel-exporter  - was a 301 to /silica-gel-manufacturer, so US
 *                           "silica gel exporter" (a weak results page of
 *                           2024-25 exact-match domains) had nothing to rank.
 *   /silica-gel-sachets   - was a 404, while US "silica gel sachets
 *                           manufacturer" already ranked #13 through
 *                           /private-label alone.
 *
 * They are built as plain SeoLandingPage objects, NOT through
 * keywordClusterPage(), so their spec rows, buying steps and intros are their
 * own instead of the shared boilerplate that makes the manufacturer, supplier,
 * container and packets pages read as near-copies.
 *
 * HONESTY DISCIPLINE: only ISO 9001:2015 (cert. 9101225) and a DMF-free
 * statement are claimed. No food-grade, FDA, halal or REACH claim, and no
 * untested composition claim such as "no cobalt" for the white sachets (say
 * what the fill is, not what it lacks). Orange indicating gel is not stock: it
 * is arranged on request for larger orders (owner, 28 Nov 2026), so these
 * pages do not offer it. Beads in stock are 2-4 mm (owner, 6 Sep 2026).
 * Samples are 200-300 g, material free, courier paid by the buyer. Payment
 * terms are the owner's standing 50/50 (6 Nov 2026). Stock dispatch within 24
 * hours is the owner's figure (25 Jul 2026); 7-15 days is the export-run
 * figure the market pages already use. Every USD figure comes from priceGroups
 * through usdBandRange, the same band /pricing prints.
 */

import type { SeoLandingPage } from "./seo-landing-pages";
import {
  moqStatement,
  packSizeRange,
  priceGroups,
  sachetSizeRange,
  stripSizeRange,
  usdBandFrom,
  usdBandRange,
} from "./product-data";

const sachetGroups = priceGroups.filter(
  (group) => group.title === "Small Sizes" || group.title === "Paper Sachet",
);
const sachetItems = sachetGroups.flatMap((group) =>
  group.items.map((item) => ({ ...item, material: group.title === "Paper Sachet" ? "paper" : "PP" })),
);
// A renamed price group would otherwise print "USD Infinity" on a live page;
// failing the build is the better outcome (a test also guards this).
if (sachetItems.length === 0) {
  throw new Error("seo-landing-pages-export: no sachet price groups found in priceGroups");
}
const cheapestSachet = sachetItems.reduce((lo, item) => (item.exportUsd < lo.exportUsd ? item : lo));
const dearestSachet = sachetItems.reduce((hi, item) => (item.exportUsd > hi.exportUsd ? item : hi));
const stripOneKg = priceGroups
  .find((group) => group.title === "Bulk & Strip")
  ?.items.find((item) => item.grams === 1000);

const gramsLabel = (label: string) => label.replace(/\bgm\b/, "g");

function usdPerThousand(exportUsd: number) {
  return usdBandRange(exportUsd * 1000);
}

function sachetUse(grams: number, label: string) {
  if (/XL/i.test(label)) return "1 g in a larger envelope";
  if (grams <= 0.5) return "Vials, very small bottles, jewellery and watch boxes";
  if (grams <= 1) return "Pill bottles, accessory pouches, small retail boxes";
  if (grams <= 2) return "Medium retail boxes, accessories, small leather goods";
  if (grams <= 3) return "Shoe boxes, small electronics, tool and parts packs";
  if (grams <= 5) return "Shoe and leather-goods boxes, garment cartons, instrument cases";
  if (grams <= 10) return "Master cartons, equipment cases, textile cartons";
  return "Large master cartons, machinery parts, bulky export cartons";
}

const sachetPriceRows: NonNullable<SeoLandingPage["comparison"]>["rows"] = sachetItems.map((item) => ({
  label: gramsLabel(item.label),
  values: [
    item.material === "paper" ? "Paper" : "PP",
    usdPerThousand(item.exportUsd),
    sachetUse(item.grams, item.label),
  ] as [string, string, string],
}));

const sachetSizeList = sachetGroups
  .map(
    (group) =>
      `${group.title === "Paper Sachet" ? "paper" : "PP"} sachets in ${group.items.map((item) => gramsLabel(item.label)).join(", ")}`,
  )
  .join(", and ");

export const silicaGelExporterPage: SeoLandingPage = {
  slug: "silica-gel-exporter",
  title: "Silica Gel Exporter in Pakistan | FOB Karachi, USD Prices",
  metaDescription:
    "Silica gel exporter in Karachi for importers: sachets, packs, container strips, beads. USD prices, FOB Karachi, no minimum order, ISO 9001:2015, SDS, COA.",
  kicker: "Silica gel exporter",
  h1: "Silica gel exporter for importers and distributors.",
  lead:
    "DryGelWorld, the export brand of Kamran Enterprises in Karachi, ships silica gel sachets, carton packs, container strips and loose beads to buyers abroad. Quotes come in US dollars, FOB Karachi unless you ask for EXW or CIF, with no minimum order, and every shipment carries an SDS, a batch COA and a DMF-free statement.",
  searchIntent:
    "For importers, distributors and packaging buyers outside Pakistan who need a desiccant source with export paperwork, a dollar price and a fixed port of loading.",
  primaryCta: "Request Export Quote",
  secondaryCta: "See the USD price list",
  secondaryHref: "/pricing",
  proofPoints: [
    "Prices in USD, FOB Karachi",
    "No minimum order",
    "ISO 9001:2015 (cert. 9101225)",
    "SDS, batch COA, DMF-free statement",
  ],
  heroImage: {
    src: "/facility/warehouse-aisle-rolls-bags.webp",
    alt: "Bagged silica gel stock and rolls of sachet fabric in the DryGelWorld warehouse, Karachi",
    caption: "Bead stock and sachet fabric in the Karachi warehouse.",
    chips: ["FOB Karachi", "USD quotes", "No minimum order", "Export documents"],
  },
  fitTitle: "What we export",
  fitItems: [
    {
      label: "Unit and carton packs",
      title: `Sachets ${sachetSizeRange} and packs ${packSizeRange}`,
      text: "For packagers, distributors, and garment, leather, electronics and pharma secondary packing lines. Plain sachets carry a 'Do not eat' warning; private-label printing is available on any size.",
    },
    {
      label: "Sea freight",
      title: `Container strips ${stripSizeRange}`,
      text: "Hanging strips for 20 ft and 40 ft containers against container rain. The number per container depends on the route, the loading month and the cargo, so size it with the container calculator before you order.",
    },
    {
      label: "Repackers",
      title: "Loose beads by the kilogram",
      text: "White non-indicating beads, 2-4 mm, in lined bags for distributors who fill their own sachets. Blue indicating gel is available in bulk; its colour comes from cobalt(II) chloride, which is restricted in the EU.",
    },
  ],
  specsTitle: "Export terms at a glance",
  specsIntro: "The terms importers ask about before a first order, stated once so the quote has no surprises.",
  specs: [
    {
      label: "Price basis",
      value: "US dollars per piece, per 1,000 or per kg. FOB Karachi by default; EXW factory and CIF your port on request.",
    },
    {
      label: "Reference prices",
      value: `Indicative ex-factory bands from the price list, before freight: sachets from ${usdBandFrom(cheapestSachet.exportUsd * 1000)} per 1,000 (${gramsLabel(cheapestSachet.label)} ${cheapestSachet.material})${stripOneKg ? `; a 1 kg container strip ${usdBandRange(stripOneKg.exportUsd)} each` : ""}. Volume, print and Incoterm set the firm quote.`,
    },
    { label: "Minimum order", value: moqStatement },
    {
      label: "Samples",
      value: "200-300 g of the exact product. The material is free; the courier is paid by the buyer.",
    },
    { label: "Payment terms", value: "50% advance with the purchase order, 50% before dispatch." },
    {
      label: "Lead time",
      value: "Stock sizes dispatch within 24 hours. Larger export runs are cargo-ready 7-15 days after specification sign-off; printed private label adds 5-10 days after artwork approval.",
    },
    { label: "Port of loading", value: "Karachi Port or Port Qasim, Pakistan." },
    { label: "HS code", value: "2811.22 (silicon dioxide). Confirm the national suffix with your customs broker." },
    {
      label: "Shipping documents",
      value: "Commercial invoice, packing list, bill of lading and Certificate of Origin, plus the SDS, batch COA, ISO 9001:2015 certificate and DMF-free statement.",
    },
    {
      label: "Certifications",
      value: "ISO 9001:2015 (QMEC Group Intl, cert. 9101225) and a DMF-free statement. FDA, food-contact, halal and REACH registration are not held.",
    },
  ],
  buyerGuide: {
    title: "What importers check with a Pakistani supplier",
    intro:
      "Four questions worth settling before price.",
    sections: [
      {
        label: "Paperwork",
        title: "Will the documents match the product?",
        text: "The SDS and DMF-free statement are published and can be downloaded before you enquire. A batch COA is issued for the lot you receive, and the Certificate of Origin is issued per shipment.",
      },
      {
        label: "REACH",
        title: "Is the gel REACH-registered?",
        text: "No. DryGelWorld does not hold a REACH registration. EU and UK importers should check whether their volume and use need one before ordering, and say so in the enquiry.",
      },
      {
        label: "Indicating gel",
        title: "Blue gel and the EU",
        text: "Blue indicating gel contains cobalt(II) chloride, which is restricted in the EU. Buyers shipping to the EU or the UK usually choose white non-indicating gel, which contains no indicator.",
      },
      {
        label: "Quality",
        title: "What does ISO 9001:2015 cover?",
        text: "Certificate 9101225, issued by QMEC Group Intl and valid to December 2028, covers the packaging and supply of silica desiccant. A scan is on the documents page.",
      },
    ],
  },
  sizeGuide: {
    title: "Sea transit from Karachi",
    intro:
      "Approximate sailing times from Karachi. Your forwarder confirms the actual sailing; the length of the voyage and the loading month set how much container desiccant the cargo needs.",
    rows: [
      {
        size: "UAE · Jebel Ali",
        bestFor: "About 3-5 days at sea",
        buyerNote: "Short, but a container loaded in Karachi's monsoon months (June-September) still condenses on its first cool night.",
      },
      {
        size: "Saudi Arabia · Jeddah, Dammam",
        bestFor: "About 6-9 days at sea",
        buyerNote: "The Red Sea and the Gulf are warm and humid, so bagged and carton cargo still needs container strips.",
      },
      {
        size: "East Africa · Mombasa, Dar es Salaam",
        bestFor: "About 10-16 days at sea",
        buyerNote: "One of the shortest long-haul lanes from Karachi; plan strips by cargo and season.",
      },
      {
        size: "Europe · Rotterdam, Antwerp, Hamburg",
        bestFor: "About 24-32 days at sea",
        buyerNote: "A long voyage through several climate zones; size strips with the container calculator.",
      },
      {
        size: "United Kingdom · Felixstowe, Southampton",
        bestFor: "About 25-30 days at sea",
        buyerNote: "Raise REACH and post-Brexit paperwork before agreeing terms.",
      },
      {
        size: "USA · East Coast ports",
        bestFor: "About 30-40 days at sea",
        buyerNote: "The longest common lane; carton sachets plus container strips are the usual pairing.",
      },
    ],
  },
  comparison: {
    title: "EXW, FOB or CIF",
    intro: "FOB Karachi is the default quote. This is who does what under each term.",
    columns: ["EXW Karachi factory", "FOB Karachi", "CIF your port"],
    rows: [
      {
        label: "Who books the sea freight",
        values: ["You, through your forwarder", "You, through your forwarder", "We do, to your named port"],
      },
      {
        label: "Who moves the goods to the port",
        values: ["Your forwarder collects at the plant", "We deliver to Karachi Port or Port Qasim", "We do"],
      },
      {
        label: "Who clears Pakistan export customs",
        values: ["Your forwarder", "We do", "We do"],
      },
      {
        label: "Best for",
        values: [
          "Buyers whose forwarder already consolidates in Karachi",
          "Most importers with their own forwarder",
          "First orders where you want one landed price to the port",
        ],
      },
    ],
  },
  quoteChecklist: {
    title: "Send these for an export quote",
    formTitle: "Export quote",
    intro: "With these six details the reply comes back as one USD quote, without a round of questions first.",
    defaultProduct: "Silica gel export order",
    items: [
      "Product and size: sachet grams, pack size, strip weight or loose beads",
      "Quantity per order and the expected monthly or yearly volume",
      "Destination country and port",
      "Incoterm: EXW Karachi, FOB Karachi or CIF your port",
      "Plain or private-label printed, with artwork if printed",
      "Documents your customs or customer needs beyond the standard set",
    ],
  },
  contentBlock: {
    heading: "Country pages, prices and documents",
    parts: [
      { text: "Port, customs and transit notes for each market are on the " },
      { href: "/export", label: "export country pages" },
      { text: ", including the " },
      { href: "/export/fob-karachi", label: "FOB Karachi page" },
      { text: " for buyers who already run their own freight. Reference USD prices for every size are on the " },
      { href: "/pricing", label: "price list" },
      { text: ", sachet sizes and prices per 1,000 are on the " },
      { href: "/silica-gel-sachets", label: "silica gel sachets page" },
      { text: ", the SDS, TDS and DMF-free statement can be downloaded from the " },
      { href: "/documentation", label: "documents page" },
      { text: ", and the " },
      { href: "/tools/container-desiccant-calculator", label: "container desiccant calculator" },
      { text: " sizes strips by route and loading month." },
    ],
  },
  buyingTitle: "How a first export order runs",
  buyingIntro: "Four steps from enquiry to bill of lading.",
  buyingSteps: [
    {
      title: "Quote",
      text: "Send the six details above. The reply is one USD quote with the price basis, lead time and payment terms on it.",
    },
    {
      title: "Sample",
      text: "200-300 g of the exact product goes by courier. The material is free; you pay the courier.",
    },
    {
      title: "Order",
      text: "A purchase order with 50% advance books the run. Printed sachets start after you approve the artwork proof.",
    },
    {
      title: "Dispatch",
      text: "The balance is paid before dispatch. Goods are delivered to Karachi Port or Port Qasim, cleared for export, and the documents follow.",
    },
  ],
  relatedLinks: [
    { label: "Export country pages", href: "/export" },
    { label: "FOB Karachi quotes", href: "/export/fob-karachi" },
    { label: "Silica gel sachets, 0.5 g-20 g", href: "/silica-gel-sachets" },
    { label: "Shipping container desiccant", href: "/shipping-container-desiccant-supplier" },
    { label: "Silica gel by the kg", href: "/silica-gel-per-kg" },
    { label: "USD price list", href: "/pricing" },
    { label: "Documents: SDS, TDS, ISO", href: "/documentation" },
    { label: "Silica gel manufacturer", href: "/silica-gel-manufacturer" },
  ],
  faqs: [
    {
      question: "Is DryGelWorld a silica gel exporter?",
      answer:
        "Yes. DryGelWorld is the export brand of Kamran Enterprises, Karachi, in the silica gel desiccant business since 1983. It exports sachets, carton packs, container strips and loose beads on FOB Karachi, EXW and CIF terms.",
    },
    {
      question: "Do you quote in US dollars?",
      answer:
        "Yes. Export quotes are in US dollars, FOB Karachi unless you ask for EXW factory or CIF your port. Reference prices for every sachet, pack and strip size are published on the price list.",
    },
    {
      question: "What is the minimum order for export?",
      answer:
        "There is no minimum order quantity. A trial quantity of any format can be shipped first, and the per-unit price improves as the volume grows.",
    },
    {
      question: "Can I get a sample before I order?",
      answer:
        "Yes. A sample is 200-300 g of the exact product. The material is free and the buyer pays the courier.",
    },
    {
      question: "What are your payment terms?",
      answer: "50% advance with the purchase order and 50% before dispatch.",
    },
    {
      question: "What is the HS code for silica gel?",
      answer:
        "Silica gel desiccant is classified under HS 2811.22 (silicon dioxide). National suffixes differ, so confirm the full code with your customs broker.",
    },
    {
      question: "Which port do you ship from, and how long is the voyage?",
      answer:
        "Goods load at Karachi Port or Port Qasim. Approximate sailing times: Jebel Ali 3-5 days, Jeddah 6-9 days, Mombasa 10-16 days, Rotterdam or Hamburg 24-32 days, Felixstowe 25-30 days, and the US East Coast 30-40 days. Your forwarder confirms the sailing.",
    },
    {
      question: "Which certifications do you hold?",
      answer:
        "ISO 9001:2015 (QMEC Group Intl, certificate 9101225, valid to December 2028) and a DMF-free statement. FDA, food-contact, halal and REACH registration are not held.",
    },
    {
      question: "Can you export blue indicating silica gel?",
      answer:
        "Yes, in bulk. Its colour comes from cobalt(II) chloride, which is restricted in the EU, so buyers shipping to the EU or the UK usually order white non-indicating gel instead.",
    },
  ],
};

export const silicaGelSachetsPage: SeoLandingPage = {
  slug: "silica-gel-sachets",
  title: "Silica Gel Sachets Manufacturer | 0.5-20 g, USD Prices",
  metaDescription:
    "Silica gel sachets in PP and paper, half a gram to 20 g, filled and packed in Karachi. USD prices per 1,000, no minimum order, private label, SDS and COA.",
  kicker: "Silica gel sachets",
  h1: "Silica gel sachets, 0.5 g to 20 g.",
  lead: `Sachets are filled, sealed and packed on our own line in North Karachi and sold by the thousand to packagers, distributors and exporters. Indicative US dollar prices per 1,000 are listed below, in the same bands as the price list, from ${usdBandFrom(cheapestSachet.exportUsd * 1000)}. There is no minimum order, and a 200-300 g sample of any size can go out first.`,
  searchIntent:
    "For buyers choosing a sachet size and material for unit packs, cartons or a private-label programme, who want a price per 1,000 before asking for a quote.",
  primaryCta: "Request Sachet Quote",
  secondaryCta: "Full price list",
  secondaryHref: "/pricing",
  proofPoints: [
    `${sachetSizeRange}, PP and paper`,
    `From ${usdBandFrom(cheapestSachet.exportUsd * 1000)} per 1,000`,
    "No minimum order",
    "Private-label printing",
  ],
  heroImage: {
    src: "/facility/finished-sachet-inventory.webp",
    alt: "Bags of finished silica gel sachets on shelves at DryGelWorld in Karachi, each bag marked with size and piece count",
    caption: "Finished sachets, bagged by size and piece count, waiting to be cartoned.",
    chips: [sachetSizeRange, "PP and paper", "Private label", "Export"],
  },
  fitTitle: "Which sachet goes where",
  fitItems: [
    {
      label: "Unit packs",
      title: "0.5 g-3 g inside each product box",
      text: "Pill bottles, accessory pouches, watch and jewellery boxes, small electronics and shoe boxes. One sachet per sealed pack is the usual start.",
    },
    {
      label: "Cartons",
      title: "5 g-20 g in the master carton",
      text: "Garment, leather, textile and machinery-part cartons. Exporters often pair small sachets in each unit box with a larger one in the carton.",
    },
    {
      label: "Private label",
      title: "Your brand on any size",
      text: "Logo, warning text in the languages you need, and lot codes. Printed runs add 5-10 days after you approve the artwork proof.",
    },
  ],
  specsTitle: "Sachet specifications",
  specsIntro: "What is fixed for every sachet, and what is set when you order.",
  specs: [
    {
      label: "Sizes",
      value: sachetGroups
        .map((group) => `${group.title === "Paper Sachet" ? "Paper" : "PP"}: ${group.items.map((item) => item.label.replace(/\bgm\b/, "g")).join(", ")}`)
        .join(". "),
    },
    { label: "Fill", value: "White non-indicating silica gel beads, 2-4 mm, amorphous silicon dioxide (CAS 7631-86-9)." },
    { label: "Adsorption", value: "Up to about 33% of its own weight in water vapour at 25 °C and 90% RH." },
    { label: "Printing", value: "'Do not eat' warning as standard. Private-label print on request." },
    { label: "Packing", value: "Bagged by size and piece count, then packed in cartons for local delivery or export." },
    { label: "Minimum order", value: moqStatement },
    {
      label: "Lead time",
      value: "Stock sizes dispatch within 24 hours. Printed runs add 5-10 days after artwork approval.",
    },
    { label: "Shelf life", value: "24-36 months in the sealed pack." },
    {
      label: "Documents",
      value: "SDS and DMF-free statement published; batch COA per order; ISO 9001:2015 certificate 9101225. No food-contact or FDA certification is held.",
    },
  ],
  buyerGuide: {
    title: "PP or paper, plain or printed",
    intro: "The beads inside are the same in every sachet. The outer and the print are what you choose.",
    sections: [
      {
        label: "PP sachets",
        title: "The small sizes, 0.5 g-5 g",
        text: "PP sachets cover the smallest sizes on the price list, from 0.5 g to 5 g, including a 1 g XL envelope.",
      },
      {
        label: "Paper sachets",
        title: "1 g-20 g in breathable paper",
        text: "Paper runs from 1 g up to the 20 g carton sachet, so it covers the master-carton sizes as well as the small ones.",
      },
      {
        label: "Safety",
        title: "White gel, DMF-free",
        text: "Standard sachets are filled with white non-indicating gel, 2-4 mm beads, and a DMF-free statement goes with every order. The beads are inert but not food, so each sachet carries a 'Do not eat' warning.",
      },
    ],
  },
  sizeGuide: {
    title: "Choosing the fill weight",
    intro:
      "Start from the volume of the sealed pack and the length of the journey. The silica gel calculator gives a figure for your own pack.",
    rows: [
      {
        size: "0.5 g-1 g",
        bestFor: "Sealed packs up to about 0.01 m³",
        buyerNote: "A 20 × 20 × 25 cm box with a good barrier. Use two, or step up, for humid sea lanes of three weeks or more.",
      },
      {
        size: "2 g-3 g",
        bestFor: "Medium retail boxes and shoe boxes",
        buyerNote: "Step up here when the pack is larger than a shoe box or the product takes up moisture itself.",
      },
      {
        size: "5 g",
        bestFor: "Leather goods, footwear and garment cartons",
        buyerNote: "Shoe and leather-goods boxes usually take 2 g-5 g; master cartons step up to 10 g or more.",
      },
      {
        size: "10 g-20 g",
        bestFor: "Master cartons and equipment cases",
        buyerNote: "Carton-level protection, often alongside 1 g sachets in each unit box.",
      },
    ],
  },
  comparison: {
    title: "Reference prices in US dollars",
    intro:
      "Indicative ex-factory USD per 1,000 sachets, the same bands as the price list, before freight. Quantity, printing and the Incoterm set the firm quote within the band.",
    firstColumnLabel: "Size",
    columns: ["Material", "USD per 1,000", "Typical use"],
    rows: sachetPriceRows,
  },
  quoteChecklist: {
    title: "Send these for a sachet quote",
    formTitle: "Sachet quote",
    intro: "Five details turn a price-list reference into a firm quote.",
    defaultProduct: "Silica gel sachets",
    items: [
      "Size in grams, and PP or paper",
      "Quantity per order and per month",
      "Plain, or printed with your artwork",
      "Destination country and Incoterm (EXW, FOB Karachi or CIF)",
      "What the sachet protects, so the size can be checked",
    ],
  },
  contentBlock: {
    heading: "Size pages, product sheets and printing",
    parts: [
      { text: "Each common size has its own page with dosage and uses: " },
      { href: "/1g-silica-gel-sachets", label: "1 g" },
      { text: ", " },
      { href: "/2g-silica-gel-sachets", label: "2 g" },
      { text: ", " },
      { href: "/5g-silica-gel-sachets", label: "5 g" },
      { text: " and " },
      { href: "/10g-silica-gel-sachets", label: "10 g sachets" },
      { text: ". The product sheets for " },
      { href: "/products/retail-sachets", label: "small unit sachets" },
      { text: " and " },
      { href: "/products/paper-sachets", label: "paper sachets" },
      { text: " carry the full specification, " },
      { href: "/private-label", label: "private-label printing" },
      { text: " explains artwork and proofs, and buyers abroad will find ports and paperwork on the " },
      { href: "/silica-gel-exporter", label: "export page" },
      { text: "." },
    ],
  },
  buyingTitle: "How to order sachets",
  buyingIntro: "Most buyers test a sample in their own pack before the first carton order.",
  buyingSteps: [
    {
      title: "Pick size and material",
      text: "Use the table above or the calculator. If you are unsure, send what the sachet protects and the pack size.",
    },
    {
      title: "Test a sample",
      text: "200-300 g of the size you chose. The sachets are free; the courier is paid by you.",
    },
    {
      title: "Confirm and pay",
      text: "50% advance with the purchase order, 50% before dispatch. Printed runs start after the artwork proof is approved.",
    },
    {
      title: "Dispatch",
      text: "Stock sizes leave within 24 hours, bagged by count and cartoned, with the SDS, COA and DMF-free statement.",
    },
  ],
  relatedLinks: [
    { label: "USD price list", href: "/pricing" },
    { label: "Silica gel calculator", href: "/tools/silica-gel-calculator" },
    { label: "Private-label sachets", href: "/private-label" },
    { label: "Silica gel exporter", href: "/silica-gel-exporter" },
    { label: "1g silica gel sachets", href: "/1g-silica-gel-sachets" },
    { label: "5g silica gel sachets", href: "/5g-silica-gel-sachets" },
    { label: "Small unit sachets (product sheet)", href: "/products/retail-sachets" },
    { label: "Paper sachets (product sheet)", href: "/products/paper-sachets" },
  ],
  faqs: [
    {
      question: "What sizes of silica gel sachets do you make?",
      answer: `${sachetSizeRange}: ${sachetSizeList}. Larger ${packSizeRange} packs and ${stripSizeRange} container strips are on the price list too.`,
    },
    {
      question: "How much do silica gel sachets cost?",
      answer: `Indicative ex-factory prices run from ${usdPerThousand(cheapestSachet.exportUsd)} per 1,000 for ${gramsLabel(cheapestSachet.label)} ${cheapestSachet.material} to ${usdPerThousand(dearestSachet.exportUsd)} per 1,000 for ${gramsLabel(dearestSachet.label)} ${dearestSachet.material}, before freight, the same bands as the price list. Quantity, printing and the Incoterm set the firm price.`,
    },
    {
      question: "What is the minimum order?",
      answer: "There is no minimum order quantity. Trial quantities of any size are supplied, and the rate improves with volume.",
    },
    {
      question: "Can the sachets be printed with our brand?",
      answer:
        "Yes. Your logo, warning text in the languages you need, and lot codes can be printed on any size. Printed runs add 5-10 days after you approve the artwork proof.",
    },
    {
      question: "How many sachets do I need per pack?",
      answer:
        "As a start, one 1 g sachet per sealed pack up to about 0.01 m³ with a good barrier. Larger packs, products that take up moisture, card-only packaging or sea lanes of three weeks or more need more gel. The silica gel calculator gives a figure for your pack.",
    },
    {
      question: "Are the sachets food grade or FDA approved?",
      answer:
        "No such certification is held. DryGelWorld holds ISO 9001:2015 and issues an SDS, a batch COA and a DMF-free statement. Buyers who need food-contact or FDA paperwork should not rely on these sachets for that purpose.",
    },
    {
      question: "Which gel is inside the sachets?",
      answer:
        "White non-indicating silica gel, 2-4 mm beads, with no colour indicator. Blue indicating gel contains cobalt(II) chloride; it is a separate product and is named as such on any quote.",
    },
    {
      question: "Can you ship sachets abroad?",
      answer:
        "Yes. Sachets ship worldwide from Karachi Port or Port Qasim on FOB, EXW or CIF terms, quoted in US dollars. Ports, transit times and paperwork are on the export page.",
    },
  ],
};
