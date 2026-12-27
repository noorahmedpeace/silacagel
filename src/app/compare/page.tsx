import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { comparePages } from "@/lib/compare-data";
import { absoluteUrl, breadcrumbJsonLd, siteName } from "@/lib/seo";
import { defaultAuthorSlug, getAuthor } from "@/lib/authors";
import { seoImages } from "@/lib/seo-images";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Closing, LinkCards, PageShell, Points, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: `Desiccant Comparison Hub | ${siteName}`,
  description:
    "Compare silica gel formats, indicating gel, container desiccants, bulk gel, clay desiccant, molecular sieve, and oxygen absorbers for B2B buying.",
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: `Desiccant Comparison Hub | ${siteName}`,
    description:
      "Side-by-side desiccant comparisons for industrial procurement teams across cargo type, route humidity, and regulatory requirements.",
    url: "/compare",
    type: "website",
    images: [
      {
        url: seoImages.silicaGelVsClay.src,
        width: seoImages.silicaGelVsClay.width,
        height: seoImages.silicaGelVsClay.height,
        alt: seoImages.silicaGelVsClay.alt,
      },
    ],
  },
};

export default function CompareHub() {
  const author = getAuthor(defaultAuthorSlug);

  return (
    <PageShell>
      <PageHero
        scene="vs-silica-gel-vs-clay-vs-molecular-sieve"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Compare", href: "/compare" },
        ]}
        title="Compare desiccants before you order."
        lead={
          <>
            Side-by-side guides for the comparisons procurement teams ask about most: white vs orange{" "}
            <Link href="/silica-gel">silica gel</Link>, indicating vs non-indicating gel, bulk gel vs packets, container
            desiccants vs packets, and materials like clay, molecular sieve, and oxygen absorbers.
          </>
        }
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
          </Link>
          <Link href="/compare/suppliers" className={`${base.button} ${base.ghost}`}>
            Compare suppliers
          </Link>
        </div>
        {author ? (
          <p className={heroStyles.note}>
            Edited by{" "}
            <Link href={`/authors/${author.slug}`} rel="author">
              {author.name}
            </Link>
          </p>
        ) : null}
      </PageHero>

      <Section
        title="Active comparisons"
        intro="Each comparison includes a side-by-side specification table, a decision matrix by buyer scenario, and a buyer FAQ."
      >
        <LinkCards
          items={comparePages.map((page) => ({
            href: `/compare/${page.slug}`,
            title: [page.productA, page.productB, ...(page.productC ? [page.productC] : [])].join(" vs "),
            text: page.description,
          }))}
        />
      </Section>

      <Section tone="white" title="How to use these comparisons">
        <Points
          wide
          points={[
            {
              title: "Identify your failure mode first.",
              text: "Is the cargo damaged by moisture (corrosion, mold, mildew) or by oxidation (rancidity, browning, color loss)? The answer determines which comparison applies.",
            },
            {
              title: "Match the cargo to the decision matrix.",
              text: "Each comparison page has a scenario-by-scenario recommendation. Don't pick by price; pick by documented failure mode.",
            },
            {
              title: "Verify the regulatory match.",
              text: "Pharma and food applications have separate documentation requirements regardless of which desiccant fits. DryGelWorld currently holds ISO 9001:2015 + DMF-free statement; FDA, EU 1935/2004 food-contact, and pharma DMF are not currently held and are honestly disclosed on each comparison page.",
            },
            {
              title: "Request a quote with the right context.",
              text: "The comparison answers narrow the conversation to specifics (format, MOQ, lead time, destination) instead of starting from a generic enquiry.",
            },
          ]}
        />
      </Section>

      <Section
        tone="tint"
        title="Compare suppliers, not just materials"
        intro="See how DryGelWorld compares with major silica gel, specialty chemical, and container moisture-control suppliers on format range, documents, export workflow, and public technical evidence."
      >
        <LinkCards
          items={[
            { href: "/compare/suppliers", title: "Compare suppliers", text: "One page per supplier, with public sources." },
            { href: "/products", title: "Browse product catalog", text: "All twelve products with sizes." },
          ]}
        />
      </Section>

      <Closing
        title="Still uncertain which desiccant fits?"
        text={`The ${siteName} export desk reviews buyer-specific cargo profiles and recommends format, sizing, and documentation scope before quote stage. ISO 9001:2015 certification for silica desiccant and per-shipment SDS + COA are standard.`}
        primary={{ href: "/request-a-quote", label: "Request a recommendation" }}
        secondary={{ href: "/samples", label: "Order free samples" }}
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
                "@id": `${absoluteUrl("/compare")}#hub`,
                name: "Desiccant Buyer Comparison Hub",
                description: metadata.description,
                url: absoluteUrl("/compare"),
                image: absoluteUrl(seoImages.silicaGelVsClay.src),
                inLanguage: "en",
                isPartOf: {
                  "@type": "WebSite",
                  url: absoluteUrl(),
                  name: siteName,
                },
                hasPart: comparePages.map((page) => ({
                  "@type": "Article",
                  headline: page.h1,
                  url: absoluteUrl(`/compare/${page.slug}`),
                  description: page.description,
                })),
              },
              {
                "@type": "ItemList",
                "@id": `${absoluteUrl("/compare")}#list`,
                itemListElement: comparePages.map((page, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: `${page.productA} vs ${page.productB}${page.productC ? ` vs ${page.productC}` : ""}`,
                  url: absoluteUrl(`/compare/${page.slug}`),
                })),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Compare", href: "/compare" },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
