import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { absoluteUrl, breadcrumbJsonLd, siteName } from "@/lib/seo";
import { seoImages } from "@/lib/seo-images";
import { supplierComparisons } from "@/lib/supplier-compare-data";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Closing, LinkCards, PageShell, Section } from "@/components/site/sections";

// "Supplier Comparisons" is not what buyers type. The queries that reach this
// cluster are "<brand> alternatives" and "best <product> suppliers", so the
// title carries both words a shopper actually uses.
const pageTitle = "Silica Gel & Desiccant Supplier Alternatives Compared";
const pageDescription =
  "DryGelWorld compared with Clariant, W. R. Grace, Multisorb, Absortech and other desiccant suppliers: formats, MOQ, documents and what each one is best at.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/compare/suppliers" },
  // Without an openGraph block this page inherits the homepage og:title -
  // shared links would tell a different story than the <title>.
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/compare/suppliers",
    type: "website",
    images: [
      {
        url: seoImages.defaultOg.src,
        width: seoImages.defaultOg.width,
        height: seoImages.defaultOg.height,
        alt: seoImages.defaultOg.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [seoImages.defaultOg.src],
  },
};

export default function SupplierCompareHub() {
  return (
    <PageShell>
      <PageHero
        scene="jar"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Compare", href: "/compare" },
          { name: "Supplier comparisons", href: "/compare/suppliers" },
        ]}
        title="Compare silica gel suppliers before you place the RFQ."
        lead="A practical comparison of product scope, documentation, export workflow, container expertise, and public evidence. No supplier is best for every application; use the page that matches your cargo and buying requirement."
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
          </Link>
          <Link href="/documentation" className={`${base.button} ${base.ghost}`}>
            Open the documents
          </Link>
        </div>
        <p className={heroStyles.note}>
          Comparisons use publicly visible supplier pages checked on August 12, 2026. Prices, capacities, certifications,
          and stock must still be confirmed in writing before an order.
        </p>
      </PageHero>

      <Section title="Supplier matchups">
        <LinkCards
          items={supplierComparisons.map((comparison) => ({
            href: `/compare/suppliers/${comparison.slug}`,
            title: `DryGelWorld vs ${comparison.name}`,
            text: `Best for: ${comparison.bestFor.replace(/\.$/, "")}. ${comparison.region}, ${comparison.category}. Public evidence: ${comparison.confidence.toLowerCase()}.`,
          }))}
        />
      </Section>

      <Section
        tone="white"
        title="What this comparison is designed to answer"
        intro="Which supplier is a better fit for your format, quantity, destination, documentation, and moisture-risk profile? Use the detailed pages to separate direct competitors from adjacent specialty-chemical companies, then request like-for-like quotations from the same specification."
      />

      <Closing
        title="Need a quote rather than a comparison?"
        text="Send the product format, weight or quantity, packing, destination, Incoterm, and required documents to the DryGelWorld export desk."
        primary={{ href: "/request-a-quote", label: "Request a quote" }}
        secondary={{ href: "/compare", label: "Compare materials" }}
      />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${absoluteUrl("/compare/suppliers")}#hub`,
                name: "Silica Gel Supplier Comparison Hub",
                description: metadata.description,
                url: absoluteUrl("/compare/suppliers"),
                isPartOf: { "@type": "WebSite", name: siteName, url: absoluteUrl() },
              },
              {
                "@type": "ItemList",
                itemListElement: supplierComparisons.map((comparison, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: `DryGelWorld vs ${comparison.name}`,
                  url: absoluteUrl(`/compare/suppliers/${comparison.slug}`),
                })),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Compare", href: "/compare" },
                { name: "Supplier comparisons", href: "/compare/suppliers" },
              ]),
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}
