import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, breadcrumbJsonLd, siteName } from "@/lib/seo";
import { whatsappNumber } from "@/lib/product-data";
import { MachineShowcase } from "@/components/machine-showcase";
import { PackagingPlanner } from "@/components/packaging-planner";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { FaqLd, Questions } from "@/components/site/questions";
import { DetailRow, DetailRows } from "@/components/catalog/detail-rows";
import { Beside, Cards, LinkPills, PageShell, Section } from "@/components/site/sections";
import { DataTable } from "@/components/site/data-table";

// HONESTY RULES: ISO 9001:2015 only; no food runs until an SFA-licensed
// premises exists (stated plainly). Published spec envelope is the machine
// class's real capability with honest crimp-clearance limits (~180mm max
// product length). Realistic 30–60 packs/min, not the 250/min marketing max.
// Intent-deflector FAQ included: this page must NOT attract "packing job
// work from home" job-seeker traffic (see research: that query cluster is
// piece-work/job intent, not B2B).

export const metadata: Metadata = {
  title: "Flow Wrap Packing Services, Karachi | Pillow Pack Co-Packing",
  description:
    "Flow wrap and pillow pack contract packing in Karachi: 60-200 mm packs, OPP/BOPP/metalized/printed film, seal and weight QC under ISO 9001:2015.",
  alternates: { canonical: "/flow-wrap-packing-services" },
  keywords: [
    "flow wrap packing services Pakistan",
    "flow wrapping service",
    "pillow pack packing service",
    "HFFS co-packing",
    "horizontal flow wrap Karachi",
    "contract packing for manufacturers",
    "packing job work for manufacturers Karachi",
  ],
  openGraph: {
    title: "Flow Wrap (Pillow Pack) Contract Packing Services in Pakistan | DryGelWorld",
    description:
      "Published machine specs, honest limits, printed or plain film, seal & weight QC, flow wrap co-packing for manufacturers and brands from Karachi.",
    url: "/flow-wrap-packing-services",
    siteName,
    type: "website",
  },
};

const specs = [
  { label: "Pack (cut) length", value: "60–200 mm" },
  { label: "Pack width", value: "25–100 mm" },
  { label: "Product height", value: "up to ~45 mm" },
  { label: "Max practical product length", value: "~180 mm (end-crimp clearance)" },
  { label: "Realistic throughput", value: "30–60 packs/min sustained" },
  { label: "Films", value: "OPP/CPP, BOPP (pearlized/matte/clear), PET/PE, metalized" },
  { label: "Print", value: "Pre-printed brand film (photo-eye registration) or plain" },
  { label: "Coding", value: "In-line date / batch coding available" },
];

const packClasses = [
  {
    title: "Soap bars",
    text: "The classic flow-wrap product, pearlized or printed BOPP, 40 g guest bars to 200 g+ bars. See the dedicated soap packing service page.",
  },
  {
    title: "Dhoop sticks, incense cones & bakhoor",
    text: "Bambooless dhoop (75–125 mm), cones, and sambrani/bakhoor tablets fit the envelope. Honest limit: full-length 8–9\" agarbatti exceeds our 180 mm product maximum, we'll say no rather than jam your product.",
  },
  {
    title: "Cutlery & hospitality kits",
    text: "Napkin + fork + spoon sets for caterers, flight kitchens, and delivery brands, counted, sealed, and boxed.",
  },
  {
    title: "Hardware & fastener kits",
    text: "Carded or boxed screw/fitting kits for flat-pack furniture and hardware traders, sealed against moisture with an optional desiccant insert (our home turf).",
  },
  {
    title: "Sponges, candles & household items",
    text: "Regular-shaped household and personal-care solids within the size envelope, in clear or printed film.",
  },
  {
    title: "Promo packs, cards & leaflet bundles",
    text: "Marketing kits, sample cards, and counted leaflet or card bundles, machine-sealed for distribution.",
  },
];

const faqs = [
  {
    question: "What size products can you flow wrap?",
    answer:
      "Pack length 60–200 mm, pack width 25–100 mm, product height up to ~45 mm. Because the end crimp needs clearance, the practical maximum product length is about 180 mm. Solid, regular-shaped items, single or grouped. If your product exceeds this, we will tell you straight away rather than run it badly.",
  },
  {
    question: "What is your minimum order quantity and how is pricing calculated?",
    answer:
      "Pricing is per-piece or per-1,000 packs plus a one-time setup/changeover charge per run, with film billed separately (yours or ours). MOQ depends on the film: plain stock film starts low, printed reels carry the printer's minimum. State your monthly volume in the form for the realistic figure.",
  },
  {
    question: "Can we supply our own printed film?",
    answer:
      "Yes, heat-sealable OPP/BOPP or laminate reels with an eye-mark for registration. Send the reel spec (web width, core size, film structure) with your inquiry and we confirm compatibility before you commit stock.",
  },
  {
    question: "Do you pack food items like biscuits?",
    answer:
      "Not yet. Food packing requires a Sindh Food Authority-licensed premises, which we are honest about not holding today. Our current lane is non-food solids, soap, incense formats, kits, household goods. If your product is food, tell us anyway: we will say so plainly rather than quote something we should not run.",
  },
  {
    question: "Flow wrap vs premade pouch, which is cheaper for my product?",
    answer:
      "For solid, regular-shaped items at volume, flow wrap from a film reel is usually cheaper per unit than filling premade pouches, and faster. Premade pouches win for loose powders and granules, which our sachet lines handle separately, and for zipper/stand-up retail formats.",
  },
  {
    question: "Do you offer home-based packing work?",
    answer:
      "No. We are a machine co-packing facility serving manufacturers and brands with MOQ-based production runs. We do not offer home-based packing employment or piece-work of any kind.",
  },
];

export default function FlowWrapPackingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absoluteUrl("/flow-wrap-packing-services")}#service`,
        name: "Flow Wrap (Pillow Pack) Contract Packing Services",
        serviceType: "Flow wrap / pillow pack contract packing (HFFS)",
        provider: { "@id": `${absoluteUrl()}#organization` },
        areaServed: ["Pakistan", "Worldwide"],
        description:
          "Horizontal flow-wrap (pillow pack) contract packing for manufacturers and brands: 60–200 mm packs, OPP/BOPP/metalized/printed films, in-line date coding, seal and weight QC under ISO 9001:2015, from Karachi.",
        url: absoluteUrl("/flow-wrap-packing-services"),
      },
      breadcrumbJsonLd([
        { name: "Home", href: "/" },
        { name: "Contract Packaging Services", href: "/contract-packaging-services" },
        { name: "Flow Wrap Packing Services", href: "/flow-wrap-packing-services" },
      ]),
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        scene="line"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Flow Wrap Packing Services", href: "/flow-wrap-packing-services" },
        ]}
        title="Flow wrap (pillow pack) contract packing services in Pakistan."
        lead="Horizontal flow wrapping for manufacturers and brands: your solid product sealed in a printed or plain film envelope, fin seal, crimped ends, date-coded, with per-pack consistency. We publish our specs and our limits."
      >
        <div className={heroStyles.actions}>
          <a href="#packaging-quote" className={`${base.button} ${base.primary}`}>
            Request Flow Wrap Quote
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hello, I want a flow wrap co-packing quote. Product, dimensions, and monthly volume below:",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${base.button} ${base.ghost}`}
          >
            WhatsApp the packing desk
          </a>
        </div>
      </PageHero>

      <Section title="What we flow wrap">
        <Cards points={packClasses} />
      </Section>

      <Beside
        title="Trial run first"
        text="Send samples of your product. We run them before you commit to a volume."
        primary={{ href: "#packaging-quote", label: "Request a quote" }}
        secondary={{ href: "/contact", label: "Contact the desk" }}
      >
        <DetailRows>
          <DetailRow title="What flow wrapping is" answer="A sealed film envelope, also called a pillow pack">
            <p>
              Flow wrap, also called pillow pack or HFFS (horizontal form-fill-seal), forms a film tube around your
              product as it travels on a lug-chain infeed, seals it lengthwise with a fin seal, then crimps and cuts both
              ends. The result is the sealed, tamper-evident pillow pack you see on mainstream retail bars, biscuits, and
              kits worldwide.
            </p>
          </DetailRow>
          <DetailRow title="Published line specifications" answer="Real working numbers, including the limits">
            <p>These are our real working numbers, including the honest limits most packers leave out.</p>
            <DataTable
              inRow
              first="Specification"
              columns={["Our line"]}
              rows={specs.map((s) => ({ label: s.label, values: [s.value] }))}
            />
            <p>
              Throughput is quoted as the sustained rate a fed line actually holds, not the mechanism&apos;s marketing
              maximum. Exact per-product speed is confirmed at the trial run.
            </p>
          </DetailRow>
          <DetailRow
            title={"What we can't flow wrap (and what to do instead)"}
            answer="Long products, loose powders, liquids and food"
          >
            <ul className={kit.bullets}>
          <li>
            <strong>Products longer than ~180 mm</strong>, including full-length 8-9&quot;
            agarbatti sticks. Shorter dhoop, cones, and bakhoor tablets run fine.
          </li>
          <li>
            <strong>Loose powders and granules</strong>, wrong machine class for flow wrap, but our{" "}
            <Link href="/contract-packaging-services">automatic sachet lines</Link> handle exactly
            these.
          </li>
          <li>
            <strong>Liquids, pastes, and gels</strong>, we don&apos;t fill them, and we&apos;ll say
            so instead of quoting badly.
          </li>
          <li>
            <strong>Food items</strong>, pending Sindh Food Authority premises licensing; stated
            honestly above.
          </li>
        </ul>
          </DetailRow>
        </DetailRows>
      </Beside>

      <MachineShowcase
        heading="How the flow-wrap line works"
        intro="How a horizontal flow-wrap line with an infeed conveyor feeds, seals and cuts each pack."
        video="/videos/packaging-line.mp4"
        feature={{
          src: "/images/packaging/contract-packaging-line.webp",
          alt: "Horizontal flow-wrap line with infeed conveyor",
          caption: "Flow-wrap line with lug-chain infeed conveyor",
        }}
        gallery={[
          {
            src: "/images/packaging/new-packaging-machine-wide-shot.webp",
            alt: "Wide shot of the automatic flow-wrap machine",
            caption: "Automatic flow-wrap machine, wide shot",
          },
          {
            src: "/images/packaging/soap-flow-wrap-closeup.webp",
            alt: "Close-up of a finished sealed pillow pack",
            caption: "Finished pillow-pack seal",
          },
        ]}
        stats={[
          { label: "Pack length", value: "60-200 mm" },
          { label: "Product height", value: "up to ~45 mm" },
          { label: "Throughput", value: "30-60 packs/min" },
          { label: "Quality system", value: "ISO 9001:2015" },
        ]}
      />

      <Section tone="tint" title="Plan your run, then send it">
        <PackagingPlanner />
      </Section>

      <Questions title="Flow wrap co-packing FAQs" faqs={faqs} />
      <FaqLd faqs={faqs} />

      <Section title="Related services">
        <LinkPills
          items={[
            { href: "/soap-packing-services", label: "Soap packing and flow-wrapping service" },
            { href: "/contract-packaging-services", label: "All contract packaging services" },
          ]}
        />
      </Section>
    </PageShell>
  );
}
