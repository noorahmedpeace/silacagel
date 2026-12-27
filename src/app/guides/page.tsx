import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { absoluteUrl, brandName, breadcrumbJsonLd } from "@/lib/seo";
import { seoImages } from "@/lib/seo-images";
import { Closing, LinkCards, PageShell, Section } from "@/components/site/sections";
import { heroStyles, PageHero } from "@/components/site/page-hero";

// Pillar hub aggregating existing content - no new writing, just a single
// canonical entry point for guides, glossary, comparisons, and tools so
// each has a shared parent for crawl/authority consolidation (PRIORITY.md #50).
const resources = [
  {
    href: "/guides/silica-gel-buyer-guide",
    label: "Buyer Guide",
    title: "Industrial Silica Gel Buyer Guide",
    blurb:
      "The definitive procurement reference: sizing, formats, documentation, and how to specify silica gel for an export or industrial program.",
  },
  {
    href: "/guides/desiccant-quantity-guide",
    label: "Quantity Guide",
    title: "Desiccant Quantity Guide",
    blurb:
      "How much desiccant a shipment actually needs - container rain causes, the seven sizing factors, strip vs bag vs sachet formats, placement, and the pre-quote checklist.",
  },
  {
    href: "/guides/desiccant-glossary",
    label: "Glossary",
    title: "Desiccant Glossary A-Z",
    blurb:
      "Defined terms for desiccant and silica gel procurement - adsorption, indicating gel, DIN units, and the vocabulary buyers need to specify correctly.",
  },
  {
    href: "/compare",
    label: "Comparisons",
    title: "Desiccant Buyer Comparison Hub",
    blurb:
      "Side-by-side decision guides: silica gel vs clay, molecular sieve, oxygen absorbers, and other material alternatives by cargo type.",
  },
  {
    href: "/tools",
    label: "Tools",
    title: "Desiccant Calculators & Sizing Tools",
    blurb:
      "Free sizing calculators that turn container or carton dimensions into a recommended desiccant unit count.",
  },
] as const;

const pageTitle = "Silica Gel & Desiccant Buyer Resources";
const pageDescription =
  "One place for silica gel and desiccant buyer guides, the glossary, comparison guides, and sizing calculators - everything needed to specify a program before an RFQ.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/guides",
    type: "website",
    images: [
      {
        url: seoImages.buyerGuideProcess.src,
        width: seoImages.buyerGuideProcess.width,
        height: seoImages.buyerGuideProcess.height,
        alt: seoImages.buyerGuideProcess.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [seoImages.buyerGuideProcess.src],
  },
};

export default function GuidesHubPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Guides", href: "/guides" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: absoluteUrl("/guides"),
        isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName },
      },
      {
        "@type": "ItemList",
        name: "Silica gel and desiccant buyer resources",
        itemListElement: resources.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: absoluteUrl(item.href),
        })),
      },
      { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
    ],
  };

  return (
    <PageShell>
      <PageHero
        scene="post-relative-humidity-and-adsorption-isotherms-explained"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
        ]}
        title="Everything needed to specify a desiccant program before an RFQ."
        lead="Buyer guides, defined terms, side-by-side comparisons, and sizing calculators in one place, written for procurement, packaging, and QA teams evaluating desiccant options."
      >
        <div className={heroStyles.actions}>
          <Link href="/guides/silica-gel-buyer-guide" className={`${base.button} ${base.primary}`}>
            Read the buyer guide
          </Link>
          <Link href="/tools" className={`${base.button} ${base.ghost}`}>
            Open the calculators
          </Link>
        </div>
      </PageHero>

      <Section title="Choose a resource.">
        <LinkCards items={resources.map((item) => ({ href: item.href, title: item.title, text: item.blurb }))} />
      </Section>

      <Closing
        title="Not sure what to specify?"
        text="Send the product, the pack size and the destination. The factory desk replies with a format, a quantity and a price."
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
