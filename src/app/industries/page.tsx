import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, brandName, breadcrumbJsonLd } from "@/lib/seo";
import { getIndustrySeoImage, withPageImageContext } from "@/lib/seo-images";
import base from "@/components/catalog/base.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { PageShell, PictureCards, Section } from "@/components/site/sections";

// Hub index for the /industries/[industry] cluster. Mirrors the slugs in
// industries/[industry]/page.tsx - keep both in sync if industries are added.
// `slug` picks the card image; `href` overrides the link where the industry
// page itself is a 301 source. /industries/container-shipping redirects to the
// supplier page since 5 Nov 2026, so its card links there directly instead of
// sending every click (and the ItemList below) through a redirect.
const industries: ReadonlyArray<{ slug: string; title: string; blurb: string; href?: string }> = [
  {
    slug: "container-shipping",
    href: "/shipping-container-desiccant-supplier",
    title: "Container Shipping & Ocean Freight",
    blurb:
      "Container desiccant strips and bulk silica gel for sealed 20ft/40ft ocean freight and condensation cycling.",
  },
  {
    slug: "electronics-packaging",
    title: "Electronics Packaging",
    blurb:
      "Moisture protection for circuit boards, batteries, and precision assemblies in storage and export cartons.",
  },
  {
    slug: "pharma-packaging",
    title: "Pharmaceutical Packaging",
    blurb:
      "Documentation-ready desiccant supply for pharma and healthcare cartons, with SDS, COA, and DMF-free support.",
  },
  {
    slug: "leather-footwear-export",
    title: "Leather & Footwear Export",
    blurb:
      "Reduce mold, odor, and finish damage in footwear, garments, and leather goods on long-haul routes.",
  },
  {
    slug: "textile-garment-export",
    title: "Textile & Garment Export",
    blurb:
      "Prevent mildew, dye migration, and musty-odor claims in fabric and garment export cartons.",
  },
  {
    slug: "food-packaging",
    title: "Food Packaging",
    blurb:
      "Moisture-control support for dry goods, snacks, and spice exporters with buyer-led documentation.",
  },
  {
    slug: "automotive-parts",
    title: "Automotive Parts Export",
    blurb:
      "Rust and condensation protection for exported bearings, electronics, and metal automotive components.",
  },
  {
    slug: "defense-and-ammunition-packaging",
    title: "Defense & Ammunition Packaging",
    blurb:
      "Corrosion and condensation control for defense components, ammunition, and military spare parts - MIL/DIN unit counts quoted to buyer spec.",
  },
];

function industryHref(industry: (typeof industries)[number]) {
  return industry.href ?? `/industries/${industry.slug}`;
}

const pageTitle = "Industries We Serve - Silica Gel & Desiccant Applications";
const pageDescription =
  "Industry-specific silica gel and desiccant moisture protection for shipping, electronics, pharma, leather, textiles, and food packaging exporters.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/industries" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/industries",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function IndustriesHubPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: absoluteUrl("/industries"),
        isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName },
      },
      {
        "@type": "ItemList",
        name: "Desiccant moisture control applications by industry",
        itemListElement: industries.map((industry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: industry.title,
          url: absoluteUrl(industryHref(industry)),
        })),
      },
      { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
    ],
  };

  return (
    <PageShell>
      <PageHero
        scene="label"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
        ]}
        title="Silica gel and desiccant moisture protection, by industry."
        lead={
          <>
            Industry-matched <Link href="/buy-silica-gel">silica gel</Link> and desiccant formats for exporters and
            manufacturers worldwide. Choose your application to see its moisture risks, formats and documents.
          </>
        }
      >
        <div className={heroStyles.actions}>
          <Link className={`${base.button} ${base.primary}`} href="/request-a-quote">
            Request Export Quote
          </Link>
        </div>
      </PageHero>

      <Section
        title="Choose your industry."
        intro="Each page covers the failure modes, sachet or container formats, dosage guidance, and documents most relevant to that sector."
      >
        <PictureCards
          items={industries.map((industry) => ({
            href: industryHref(industry),
            title: industry.title,
            text: industry.blurb,
            image: withPageImageContext(
              getIndustrySeoImage(industry.slug),
              `${industry.title} silica gel desiccant application`,
            ),
          }))}
        />
      </Section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
    </PageShell>
  );
}
