import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { absoluteUrl, brandName, breadcrumbJsonLd } from "@/lib/seo";
import { seoImages } from "@/lib/seo-images";
import { Closing, LinkCards, PageShell, Section } from "@/components/site/sections";
import { heroStyles, PageHero } from "@/components/site/page-hero";

// Hub index for /tools/*. Keep in sync with the calculator routes under
// src/app/tools/ as new tools ship (e.g. the DIN 55473 unit calculator).
const tools = [
  {
    slug: "container-desiccant-calculator",
    title: "Container Desiccant Calculator",
    blurb:
      "Size silica gel or clay desiccant by container type, route humidity, and transit time - get a unit count and a prefilled RFQ.",
  },
  {
    slug: "silica-gel-calculator",
    title: "Silica Gel Calculator",
    blurb:
      "Sachet quantity, total desiccant weight, and indicative order value - from a piece count, a carton size, or a kilogram target.",
  },
  {
    slug: "desiccant-unit-calculator",
    title: "DIN 55473 Desiccant Unit Calculator",
    blurb:
      "Calculate standard DIN 55473 / MIL-D-3464E desiccant units (U) and total sachet weight for sealed barrier packaging and ocean export.",
  },
] as const;

const pageTitle = "Desiccant Calculators & Sizing Tools";
const pageDescription =
  "Free silica gel and desiccant sizing tools: container desiccant calculator, DIN 55473 unit calculator and silica gel sachet calculator, with prefilled quotes.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/tools",
    type: "website",
    images: [
      {
        url: seoImages.desiccantSizing.src,
        width: seoImages.desiccantSizing.width,
        height: seoImages.desiccantSizing.height,
        alt: seoImages.desiccantSizing.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [seoImages.desiccantSizing.src],
  },
};

export default function ToolsHubPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: absoluteUrl("/tools"),
        isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName },
      },
      {
        "@type": "ItemList",
        name: "Desiccant sizing and calculation tools",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: absoluteUrl(`/tools/${tool.slug}`),
        })),
      },
      { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
    ],
  };

  return (
    <PageShell>
      <PageHero
        scene="carton"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools" },
        ]}
        title="Size your desiccant requirement before you request a quote."
        lead="Free sizing tools for export and packaging teams. Enter your container, cargo, or carton details to get a unit count, then send the result straight into an RFQ."
      >
        <div className={heroStyles.actions}>
          <Link href="/tools/container-desiccant-calculator" className={`${base.button} ${base.primary}`}>
            Container calculator
          </Link>
          <Link href="/tools/silica-gel-calculator" className={`${base.button} ${base.ghost}`}>
            Carton calculator
          </Link>
        </div>
      </PageHero>

      <Section title="Choose a calculator."
        intro="Each tool takes your inputs and outputs a recommended desiccant unit count, with a direct path into a quote request."
      >
        <LinkCards items={tools.map((item) => ({ href: `/tools/${item.slug}`, title: item.title, text: item.blurb }))} />
      </Section>

      <Closing
        title="Have your number?"
        text="Send it with your pack size and destination. The factory desk replies with a price."
        primary={{ href: "/request-a-quote", label: "Request a Quote" }}
        secondary={{ href: "/samples", label: "Order free samples" }}
      />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
    </PageShell>
  );
}
