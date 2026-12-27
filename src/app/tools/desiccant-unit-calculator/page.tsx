import type { Metadata } from "next";
import { absoluteUrl, brandName, breadcrumbJsonLd, siteName } from "@/lib/seo";
import { DinUnitCalculator } from "@/components/din-unit-calculator";
import { PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Cards, Closing, PageShell, Section } from "@/components/site/sections";
import kit from "@/components/site/kit.module.css";

const pageTitle = "DIN 55473 & MIL-D-3464E Desiccant Unit Calculator | DryGelWorld";
const pageDescription =
  "Calculate desiccant units (DIN 55473 / MIL-D-3464E) for sealed barrier packaging. Sizing tool for export cartons, electronics, and ocean freight moisture protection.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/tools/desiccant-unit-calculator" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/tools/desiccant-unit-calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function DesiccantUnitCalculatorPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
    { name: "DIN 55473 Desiccant Unit Calculator", href: "/tools/desiccant-unit-calculator" },
  ]);

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a DIN 55473 Desiccant Unit (U)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A DIN 55473 Desiccant Unit (often written as 'U' or 'T') is the quantity of desiccant that adsorbs at least 6.0 grams of water vapor at 20°C and 40% Relative Humidity (RH), and at least 3.0 grams of water vapor at 20°C and 20% RH. For standard Type A silica gel, one DIN unit corresponds to approximately 32 to 34 grams of active media.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between DIN 55473 and MIL-D-3464E units?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Both DIN 55473 (German standard) and MIL-D-3464E (US Military standard) define a desiccant unit based on the exact same adsorption capacity: 6.0 grams of moisture at 40% RH and 3.0 grams at 20% RH. 1 DIN Unit is functionally equivalent to 1 Mil-Spec Unit.",
        },
      },
      {
        "@type": "Question",
        name: "How is the required desiccant quantity calculated for barrier packaging?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under DIN 55474, the formula is U = (1/a) * (V * b + A * e * W * t), where V is internal air volume, A is packaging surface area, W is water vapor transmission rate (WVTR), t is transit time, e is the destination climate factor, and a is the standard 6.0g unit capacity.",
        },
      },
    ],
  };

  return (
    <PageShell>
      <PageHero
        size="slim"
        scene="electronics"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools" },
          { name: "DIN 55473 Desiccant Unit Calculator", href: "/tools/desiccant-unit-calculator" },
        ]}
        title="DIN 55473 Desiccant Unit Sizing Calculator"
        lead="Enter your enclosure surface area, barrier film transmission rate (WVTR), and ocean transit duration to determine the pouch quantity you need."
      />

      <Section>
        <DinUnitCalculator />
      </Section>

      {/* Quotable definition: DIN 55473 has no Wikipedia article, so a clean
          one-sentence definition here is the retrievable one. The two standards
          genuinely disagree, and stating that plainly is the value. */}
      <Section
        tone="white"
        title="Understanding DIN 55473 & DIN 55474 Sizing Standards"
        intro={
          <>
            One desiccant unit (DU) under DIN 55473 is the quantity of desiccant that adsorbs at least 6 g of water
            vapour at 23&deg;C and 40% relative humidity. The older US Mil-Spec convention (MIL-D-3464) defines a unit at
            20% RH instead, which is why &quot;units&quot; from different suppliers are not interchangeable numbers. This
            calculator works in DIN units and says so.
          </>
        }
      >
        <Cards
          points={[
            { title: "1. Air Enclosure Moisture (V · b)", text: <>The moisture initially trapped inside the ambient air of the barrier envelope at the time of sealing. Standard warehouse air at 25°C and 60% RH holds approximately 14 to 18 g/m³ of water vapor.</> },
            { title: "2. Transmitted Moisture (A · e · W · t)", text: <>The moisture that permeates through the barrier film over time. Aluminum composite foil transmits &lt;0.05 g/m²·d, while standard PE film allows 0.5 to 1.5 g/m²·d depending on thickness and oceanic temperature. Note: The route severity multiplier (e) applied in this calculator is our practical export logistics adjustment for high-temperature maritime transit, distinct from the standard DIN 55474 material ageing coefficient.</> },
            { title: "3. Unit Capacity Standard (a = 6.0g)", text: <>DIN 55473 defines 1 Desiccant Unit (1 U) as the quantity of desiccant that adsorbs at least 6.0 g of water vapour at 40% RH. DryGelWorld packs Type A silica gel sachets and supplies sourced bentonite clay pouches sized against that benchmark. This tool applies the arithmetic set out in that standard; it is not a certification, and DryGelWorld does not hold a DIN 55473 certification.</> },
          ]}
        />
        <p className={kit.prose}>
          When exporting sensitive industrial machinery, pharmaceuticals, or electronics in sealed moisture-barrier bags (MIL-PRF-131 or heavy PE foil), calculating desiccant by guesswork leads to either cargo corrosion or unnecessary packaging cost.
        </p>
      </Section>

      <Questions
        title="Frequently Asked Questions: DIN 55473 Sizing"
        intro="Key standards, unit definitions, and engineering specifications for barrier export packaging."
        faqs={faqSchema.mainEntity.map((item) => ({ question: item.name, answer: item.acceptedAnswer.text }))}
      />

      <Closing
        title="Have your unit count?"
        text="Send it with your bag size and destination. The factory desk replies with a price per pouch."
        primary={{ href: "/request-a-quote", label: "Request a Quote" }}
        secondary={{ href: "/tools", label: "Other calculators" }}
      />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebApplication",
                name: pageTitle,
                description: pageDescription,
                url: absoluteUrl("/tools/desiccant-unit-calculator"),
                applicationCategory: "BusinessApplication",
                operatingSystem: "All",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
                isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName || siteName },
              },
              { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
              faqSchema,
            ],
          }),
        }}
      />
    </PageShell>
  );
}
