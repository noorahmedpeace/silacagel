import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { absoluteUrl, brandName, breadcrumbJsonLd, siteName } from "@/lib/seo";
import { SampleRequestForm } from "@/components/sample-request-form";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/sections";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";

const pageTitle = "Free Desiccant Samples (Courier Extra) | DryGelWorld Export Desk";
const pageDescription =
  "Request free 200-300 g samples of silica gel sachets, bulk beads or container desiccant before a bulk order. The material is free; you pay the courier.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/samples" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/samples",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function SamplesPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Samples", href: "/samples" },
  ]);

  return (
    <PageShell>
      <PageHero
        size="slim"
        scene="post-paper-vs-tyvek-vs-film-desiccant-sachet-materials"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Samples", href: "/samples" },
        ]}
        title="See the product before you commit to a bulk order."
        lead="Tell us the product and destination. The export desk follows up by email to confirm sample availability, format, and dispatch. For pricing and full documentation on a specific order, use the full export quote form instead."
      >
        <div className={heroStyles.actions}>
          <a href="#sample-form" className={`${base.button} ${base.primary}`}>
            Request samples
          </a>
          <Link href="/products" className={`${base.button} ${base.ghost}`}>
            See all products
          </Link>
        </div>
        <p className={heroStyles.note}>Sample material is free (200 to 300 g). You cover the courier.</p>
      </PageHero>

      <section className={kit.section} aria-label="Request a sample">
        <div className={`${base.wrap} ${kit.split}`}>
          <div className={kit.formCard}>
            <div id="sample-form" style={{ scrollMarginTop: 110 }}>
              <SampleRequestForm />
            </div>
          </div>
          <figure>
            <div className={kit.photo}>
              <Image
                src="/products/format-sachets.webp"
                alt="Plain white silica gel sachets on a table"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
            </div>
            <figcaption className={kit.caption}>
              Name any format: sachets, loose beads, strips or clay. Not sure which?{" "}
              <Link href="/products">See all products</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                name: pageTitle,
                description: pageDescription,
                url: absoluteUrl("/samples"),
                isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName || siteName },
              },
              { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
            ],
          }),
        }}
      />
    </PageShell>
  );
}
