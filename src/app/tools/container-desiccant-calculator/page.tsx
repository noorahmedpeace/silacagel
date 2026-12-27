import type { Metadata } from "next";
import { ContainerDosageCalculator } from "@/components/container-dosage-calculator";
import {
  AIR_EXCHANGE_PER_DAY,
  CARGO_TYPES,
  CLIMATES,
  CONTAINERS,
  PACKAGING_TYPES,
  WOOD_TYPES,
  WORKING_CAPACITY_G_PER_KG,
} from "@/components/container-dosage-model";
import { absoluteUrl, brandName, breadcrumbJsonLd } from "@/lib/seo";
import { DetailRow, DetailRows } from "@/components/catalog/detail-rows";
import { DataTable } from "@/components/site/data-table";
import { PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Beside, LinkCards, PageShell, Points, Section } from "@/components/site/sections";

const metaTitle = "Container Desiccant Calculator | kg per 20ft & 40ft";
const pageDescription =
  "Free container rain calculator for 20ft and 40ft cargo. Estimate desiccant kg from cargo type, packaging, pallets, transit days, and route humidity.";

export const metadata: Metadata = {
  title: metaTitle,
  description: pageDescription,
  keywords: [
    "container desiccant calculator",
    "container rain calculator",
    "how much desiccant per container",
    "container desiccant dosage",
    "desiccant kg per 20ft container",
    "desiccant kg per 40ft container",
    "container moisture load calculator",
  ],
  alternates: { canonical: "/tools/container-desiccant-calculator" },
  openGraph: {
    title: metaTitle,
    description: pageDescription,
    url: "/tools/container-desiccant-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: pageDescription,
  },
};

const faqs = [
  {
    q: "How much desiccant do I need for a 20ft container?",
    a: "As a planning baseline, a 20ft container needs roughly 1.5-2 kg of container-grade desiccant for low-risk industrial cargo on a ~20-day route, rising to about 3 kg plus carton-level sachets for high-risk cargo such as leather or electronics on humid routes. The calculator adjusts within that band using transit days, route humidity, cargo type, and packaging.",
  },
  {
    q: "How much desiccant for a 40ft container?",
    a: "Around 3-4 kg for low-risk cargo on a 25-30 day route, and 5-6 kg for high-risk or hygroscopic cargo on 30+ day tropical routes. A 40ft high-cube sits slightly higher because of its extra air volume (~76 m3 versus ~68 m3). Voyages beyond about 50 days need sealed liners on top of desiccant.",
  },
  {
    q: "How does this calculator estimate the moisture load?",
    a: "It computes the water vapor sealed into the container's free air at loading (volume x packaging air factor x absolute humidity from temperature and RH), adds daily humid-air leakage through the door seals over the voyage (~0.6% of container volume per day), applies factors for moisture-releasing cargo and for pallet/dunnage wood, and divides the total grams of water by silica gel's ~300 g/kg working capacity to get desiccant kg.",
  },
  {
    q: "Do wooden pallets change how much desiccant I need?",
    a: "Yes. Wood carries its own moisture into the sealed container and releases it as the box heats - undried pallets and dunnage are the classic cause of container rain on loads that were otherwise dry. The calculator applies a planning surcharge for verified kiln-dried pallets and a larger one for air-dried, HT-only, or unknown-moisture wood; plastic pallets or floor-loaded cargo add nothing. Note that an ISPM 15 'HT' stamp certifies heat treatment against pests, not dryness.",
  },
  {
    q: "Which format should I use - hanging strips, bags, or sachets?",
    a: "Hanging strips at the container ceiling are the default for container-level protection because condensation forms at the roof. Bulk desiccant bags suit doses above ~10 kg or floor placement between pallets. Carton-level sachets are an addition, not a substitute: they protect individual boxes on high-risk or hygroscopic cargo while strips handle the container air. The calculator recommends strips first and flags when sachets or liners should be added.",
  },
  {
    q: "Where should container desiccant strips be placed?",
    a: "Hang strips evenly along the container ceiling and upper corrugations so the desiccant sits above the cargo where condensation forms. Even distribution outperforms concentrated placement.",
  },
  {
    q: "How do desiccant kilograms convert to DIN 55473 units?",
    a: "One DIN 55473 unit corresponds to roughly 33 g of silica gel, so 1 kg is about 30 units and a 4 kg container dose is about 120 units. If your buyer's specification is written in units, convert to grams at ~33 g per unit first, then size the strip count - and confirm the quoted units are true DIN 55473 units.",
  },
  {
    q: "Is this calculator a guaranteed dosage?",
    a: "No - it is an estimate for planning. Final allocation depends on exact cargo moisture content, packaging barrier, container condition, and seasonal conditions. DryGelWorld confirms your dosage when preparing the quote.",
  },
];

const assumptions: { parameter: string; value: string; basis: string }[] = [
  {
    parameter: "Container air volumes",
    value: CONTAINERS.map((c) => `${c.label} ~${c.volumeM3} m³`).join(" · "),
    basis: "Standard internal capacities for ISO dry boxes.",
  },
  {
    parameter: "Free-air fraction by packaging",
    value: PACKAGING_TYPES.map((p) => `${p.label} ${Math.round(p.airFraction * 100)}%`).join(" · "),
    basis: "Share of container volume behaving as exchangeable air around the stow.",
  },
  {
    parameter: "Route climate presets",
    value: CLIMATES.map((c) => `${c.shortLabel} ${c.rh}% RH / ${c.tempC}°C`).join(" · "),
    basis: "Typical loading-season conditions; both values are user-adjustable.",
  },
  {
    parameter: "Absolute humidity",
    value: "Magnus saturation formula × RH",
    basis: "Air at 30°C / 80% RH holds ~24 g of water per m³ - a loaded 40ft box seals in close to 1.5 kg.",
  },
  {
    parameter: "Daily air exchange",
    value: `${(AIR_EXCHANGE_PER_DAY * 100).toFixed(1)}% of container volume per day`,
    basis: "Effective leakage of a sound, sealed dry box through door gaskets; scales the load with transit days.",
  },
  {
    parameter: "Cargo moisture factor",
    value: CARGO_TYPES.map((c) => `${c.label.split(" (")[0]} ×${c.factor}`).join(" · "),
    basis: "Hygroscopic cargo (textiles, leather, paper, wood, food) releases moisture as temperature cycles.",
  },
  {
    parameter: "Pallet / wood factor",
    value: WOOD_TYPES.map((w) => `${w.label.split(" (")[0]} ×${w.factor}`).join(" · "),
    basis: "Pallets and dunnage carry their own moisture into the box; undried wood is a major hidden source. Planning multipliers, not laboratory measurements.",
  },
  {
    parameter: "Silica gel working capacity",
    value: `${WORKING_CAPACITY_G_PER_KG} g of water per kg`,
    basis: "Container-grade silica gel adsorbs up to one-third of its weight; 30% is the design value for safety margin.",
  },
  {
    parameter: "Rounding",
    value: "Rounded up to the nearest 0.5 kg, minimum 1 kg",
    basis: "Under-rounding a dosage under-protects the cargo; always round up.",
  },
];

export default function ContainerDosageCalculatorPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools/container-desiccant-calculator" },
    { name: "Container Desiccant Calculator", href: "/tools/container-desiccant-calculator" },
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Container Desiccant Calculator",
        url: absoluteUrl("/tools/container-desiccant-calculator"),
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        description: pageDescription,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@id": `${absoluteUrl()}#organization`, name: brandName },
      },
      {
        "@type": "HowTo",
        name: "How to calculate container desiccant dosage",
        description:
          "Estimate the desiccant kg for a shipping container from its size, cargo type, packaging, pallet wood, transit duration, and route humidity.",
        step: [
          { "@type": "HowToStep", name: "Select container type", text: "Choose 20ft standard, 40ft standard, or 40ft high-cube." },
          { "@type": "HowToStep", name: "Set cargo type", text: "Non-hygroscopic (metal, plastic, glass), mixed, or hygroscopic (textiles, leather, paper, wood, food)." },
          { "@type": "HowToStep", name: "Set packaging", text: "Cartons on pallets, shrink-wrapped, or loose - this sets the exposed air volume." },
          { "@type": "HowToStep", name: "Set pallet / wood presence", text: "No wood, verified kiln-dried pallets, or air-dried/HT-only/unknown wood - wood moisture raises the load." },
          { "@type": "HowToStep", name: "Set transit duration", text: "Slide between 7 and 90 days for your route." },
          { "@type": "HowToStep", name: "Set route climate", text: "Dry/temperate, mixed/seasonal, or tropical/humid - then fine-tune the loading RH and temperature." },
          { "@type": "HowToStep", name: "Read the dosage", text: "Use the recommended kg, strip count, moisture load in litres, and risk level to plan your RFQ - and expand 'Show the math' to see every step." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
    ],
  };

  return (
    <PageShell>
      <PageHero
        size="slim"
        scene="inside"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools" },
          { name: "Container Desiccant Calculator", href: "/tools/container-desiccant-calculator" },
        ]}
        title="Container desiccant calculator."
        lead="Adjust for container size, cargo type, packaging, pallets, transit days, and route humidity, and see the full moisture-load math behind every number."
      />

      <Section>
        <ContainerDosageCalculator />
      </Section>

      <Section
        tone="white"
        title="What moves the dosage."
        intro="The same factors our export desk uses to right-size a container desiccant program."
      >
        <Points
          wide
          points={[
            {
              title: "Air volume sets the baseline",
              text: "20ft, 40ft, and 40ft high-cube hold different air volumes, and cartons, shrink wrap, or loose stow change how much of that air the desiccant must dry.",
            },
            {
              title: "Humidity and days at sea",
              text: "Longer, tropical, cross-equator routes cycle through more condensation events and admit more humid air through the door seals. Both scale the load.",
            },
            {
              title: "Hygroscopic cargo adds moisture",
              text: "Textiles, leather, paper, wood, and food carry their own moisture and release it as temperature cycles, so they need a higher allocation than metal or plastic goods.",
            },
          ]}
        />
      </Section>

      <Beside
        title="Request an export quote"
        text="Send your container size, route, and cargo for a confirmed dosage and price."
        primary={{
          href: "/request-a-quote?product=Silica%20Gel%20Container%20Desiccant%20Strips",
          label: "Request an export quote",
        }}
        secondary={{ href: "/pricing", label: "Desiccant pricing" }}
      >
        <DetailRows>
          <DetailRow title="What is container rain?" answer="Condensation that forms on the steel and drips back onto the cargo">
            <p>
              Container rain is condensation: the air and cargo inside a loaded container carry water, and when the steel
              cools past the dew point at sea, that water films on the ceiling and drips back onto the top tiers. A
              container desiccant calculator sizes the kilograms of desiccant needed to absorb that moisture load before
              it condenses.
            </p>
          </DetailRow>
          <DetailRow title="How this calculator works." answer="Trapped air, door leakage and cargo moisture, divided by 300 g of water per kg">
            <p>
              The calculator estimates the grams of water your container must control, then sizes the desiccant against
              silica gel&apos;s working capacity. Three moisture sources are added together: the water vapor sealed into
              the container&apos;s free air at loading (container volume × packaging air factor × absolute humidity),
              humid air leaking through the door seals over the voyage (about 0.6% of the container volume per day), and
              moisture released by hygroscopic cargo and wooden pallets or dunnage (multipliers of up to 1.2× and 1.15×
              respectively). The total is divided by 300 g of water per kg of silica gel, a working capacity below the
              &quot;one-third of its own weight&quot; maximum, so the recommendation keeps a safety margin, and rounded
              up to the next half kilogram.
            </p>
            <p>
              The output is calibrated to DryGelWorld&apos;s published loading guidance: roughly 1.5-3 kg per 20ft
              container and 3-6 kg per 40ft container depending on route length, humidity, and cargo risk, delivered as
              1 kg or 2 kg strips hung at the ceiling line.
            </p>
            <DataTable
              inRow
              first="Parameter"
              columns={["Value used", "Basis"]}
              rows={assumptions.map((row) => ({ label: row.parameter, values: [row.value, row.basis] }))}
            />
          </DetailRow>
        </DetailRows>
      </Beside>

      <Questions title="Container desiccant FAQ." faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />

      <Section tone="tint" title="Next steps." intro="Move from estimate to a confirmed export quote.">
        <LinkCards
          items={[
            {
              href: "/shipping-container-desiccant-supplier",
              title: "Shipping container desiccant supplier",
              text: "Formats, strip options, and export supply for sealed ocean freight.",
            },
            {
              href: "/blog/container-rain-prevention",
              title: "Container rain prevention",
              text: "How condensation forms inside containers and how to stop it, with the sizing bands this calculator is anchored to.",
            },
            {
              href: "/guides/desiccant-quantity-guide",
              title: "Desiccant quantity guide",
              text: "The full buyer walkthrough behind this tool: formats, placement, and what an export quotation needs.",
            },
            {
              href: "/blog/desiccant-units-explained-din-55473-and-unit-sizing",
              title: "DIN 55473 desiccant units",
              text: "Converting unit-based container specs into silica gel grams and strip counts.",
            },
          ]}
        />
      </Section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </PageShell>
  );
}
