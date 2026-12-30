import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  compactMetaDescription,
  compactMetaTitle,
} from "@/lib/seo";
import { getSupplierComparison, supplierComparisons } from "@/lib/supplier-compare-data";
import { seoImages } from "@/lib/seo-images";
import base from "@/components/catalog/base.module.css";
import { DataTable } from "@/components/site/data-table";
import { sceneFor } from "@/lib/page-scenes";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Cards, Closing, PageShell, Section } from "@/components/site/sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return supplierComparisons.map((comparison) => ({ slug: comparison.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getSupplierComparison(slug);
  if (!comparison) return {};
  // Long supplier names ("Trade Link / Silica Gel Manufacturer") push the
  // suffixed title past the 60-char SERP limit - append it only when it fits,
  // same guard as /compare/[slug].
  // Search Console, 90 days: "absortech alternatives" put this cluster at
  // position 7.7 for 19 impressions and zero clicks. Someone typing
  // "<brand> alternatives" is shopping for a replacement, and the title said
  // "Supplier Comparison", which is not the words they used. Lead with the
  // comparison, close with the word they typed, and only when it fits the
  // 60-character SERP limit.
  const baseTitle = `DryGelWorld vs ${comparison.name}`;
  const withAlternative = `${baseTitle} | ${comparison.name} Alternative`;
  const title =
    withAlternative.length <= 60
      ? withAlternative
      : `${baseTitle} | Supplier Comparison`.length <= 60
        ? `${baseTitle} | Supplier Comparison`
        : compactMetaTitle(baseTitle);
  const description = comparison.metaDescription ?? compactMetaDescription(comparison.summary);
  return {
    title,
    description,
    alternates: { canonical: `/compare/suppliers/${slug}` },
    // openGraph replaces the layout's block wholesale (shallow merge), so
    // images must be re-declared here or the page ships with no og:image.
    openGraph: {
      title,
      description,
      url: `/compare/suppliers/${slug}`,
      type: "article",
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
      title,
      description,
      images: [seoImages.defaultOg.src],
    },
  };
}

export default async function SupplierComparePage({ params }: Props) {
  const { slug } = await params;
  const comparison = getSupplierComparison(slug);
  if (!comparison) notFound();

  return (
    <PageShell>
      <article>
        <PageHero
          size="slim"
          scene={sceneFor(slug)}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Compare", href: "/compare" },
            { name: "Supplier comparisons", href: "/compare/suppliers" },
            { name: comparison.name, href: `/compare/suppliers/${comparison.slug}` },
          ]}
          title={`DryGelWorld vs ${comparison.name}`}
          lead={comparison.summary}
        >
          <div className={heroStyles.actions}>
            <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
              Request a quote
            </Link>
            <Link href="/samples" className={`${base.button} ${base.ghost}`}>
              Get free samples
            </Link>
          </div>
          <p className={heroStyles.note}>
            Public source ({comparison.confidence.toLowerCase()} evidence):{" "}
            <a href={comparison.url} target="_blank" rel="noreferrer">
              {comparison.url}
            </a>
          </p>
        </PageHero>

        <Section
          title="Side-by-side buyer comparison"
          intro="This page compares visible positioning and buying workflow. It does not claim that either supplier is universally better."
        >
          <DataTable
            first="Criterion"
            columns={[comparison.name, "DryGelWorld"]}
            rows={comparison.rows.map((row) => ({ label: row.criterion, values: [row.competitor, row.drygelworld] }))}
          />
        </Section>

        <Section tone="tint" title="Where each one fits">
          <Cards
            points={[
              { title: "Where DryGelWorld fits better", items: comparison.dryGelWorldStrengths },
              { title: `Where ${comparison.name} is stronger`, items: comparison.competitorStrengths },
              { title: "What DryGelWorld should improve", items: comparison.improvementPriorities },
            ]}
          />
        </Section>

        <Closing
          title="Ask both for the same thing."
          text="For a like-for-like decision, ask every supplier for the same grade, particle size, packet or strip weight, packing, MOQ, lead time, destination basis, SDS, COA, and certificate scope."
          primary={{ href: "/request-a-quote", label: "Send DryGelWorld RFQ" }}
          secondary={{ href: "/compare/suppliers", label: "All supplier comparisons" }}
        />
      </article>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `DryGelWorld vs ${comparison.name}`,
            description: comparison.summary,
            url: absoluteUrl(`/compare/suppliers/${slug}`),
            articleSection: "Supplier comparison",
            // Reference the canonical Organization node from the root layout
            // (it carries the logo Google requires for Article rich results).
            publisher: { "@id": `${absoluteUrl()}#organization` },
            mainEntityOfPage: absoluteUrl(`/compare/suppliers/${slug}`),
            citation: comparison.url,
            breadcrumb: breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Compare", href: "/compare" },
              { name: "Supplier comparisons", href: "/compare/suppliers" },
              { name: comparison.name, href: `/compare/suppliers/${slug}` },
            ]),
            // The scrub prevents a "</script>" inside any data string from
            // terminating the inline JSON-LD block (json-ld guide + repo precedent).
          }).replace(/</g, "\\u003c"),
        }}
      />
    </PageShell>
  );
}
