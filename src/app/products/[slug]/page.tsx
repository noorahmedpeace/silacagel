import type { Metadata } from "next";
import { notFound } from "next/navigation";
import base from "@/components/catalog/base.module.css";
import { ProductDetail } from "@/components/catalog/product-detail";
import { productSpecJsonLd } from "@/components/product-spec-table";
import { RevealRoot } from "@/components/ui/reveal-root";
import { getProductBySlug, productCatalog } from "@/lib/product-data";
import { productFaqs, productOfferPricing } from "@/lib/product-page-data";
import { getProductSpec } from "@/lib/product-spec";
import {
  absoluteUrl,
  brandName,
  breadcrumbJsonLd,
  compactMetaDescription,
  priceValidFrom,
  priceValidUntil,
} from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return productCatalog.map((product) => ({
    slug: product.slug,
  }));
}

function compactProductDescription(product: { summary: string; priceBand: string; metaDescription?: string }) {
  if (product.metaDescription) return product.metaDescription;

  const base = `${product.summary} ${product.priceBand}.`;

  if (base.length <= 155) return base;
  if (product.summary.length <= 155) return product.summary;

  return compactMetaDescription(product.summary, 155);
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Dry Gel World",
    };
  }

  const title = product.metaTitle ?? `${product.shortName} | DryGelWorld`;
  const description = compactProductDescription(product);

  return {
    title,
    description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.heroImage,
          width: 1600,
          height: 900,
          alt: `${product.name} - ${product.summary}`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.heroImage],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const faqs = productFaqs[product.slug] ?? [];
  const offerPricing = productOfferPricing[product.slug];
  const productSpec = getProductSpec(product.slug);

  return (
    <RevealRoot className={base.shell}>
      <main>
        <ProductDetail product={product} />
      </main>
      {productSpec ? (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              productSpecJsonLd(product.name, productSpec, absoluteUrl(`/products/${product.slug}`)),
            ).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              // Product + Offer using the SAME indicative export prices
              // already published on the homepage/buy pages. A single Offer
              // with a concrete `price` (the indicative "from"/low unit price)
              // is emitted instead of an AggregateOffer: Google's merchant-
              // listing validator requires `price`/`priceSpecification.price`
              // and rejects an AggregateOffer's lowPrice/highPrice with
              // "Either 'price' or 'priceSpecification.price' should be
              // specified (in 'offers')". priceValidUntil is included so the
              // offer is not flagged as stale. review & aggregateRating are
              // intentionally omitted (none exist yet). Only products with a
              // real published price get a node; quote-only PPE/clay are
              // skipped so no invented price is ever emitted.
              ...(offerPricing
                ? [
                    {
                      "@type": "Product",
                      "@id": `${absoluteUrl(`/products/${product.slug}`)}#product`,
                      name: product.name,
                      description: product.summary,
                      image: absoluteUrl(product.heroImage),
                      category: "Industrial silica gel desiccant",
                      material: "Amorphous silicon dioxide (silica gel)",
                      brand: { "@type": "Brand", name: brandName },
                      manufacturer: { "@id": `${absoluteUrl()}#organization` },
                      offers: {
                        "@type": "Offer",
                        price: offerPricing.lowPrice,
                        priceCurrency: "USD",
                        validFrom: priceValidFrom(),
                        priceValidUntil: priceValidUntil(),
                        availability: "https://schema.org/InStock",
                        seller: { "@id": `${absoluteUrl()}#organization` },
                      },
                    },
                  ]
                : []),
              ...(faqs.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      "@id": `${absoluteUrl(`/products/${product.slug}`)}#faq`,
                      mainEntity: faqs.map((item) => ({
                        "@type": "Question",
                        name: item.q,
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: item.a,
                        },
                      })),
                    },
                  ]
                : []),
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Products", href: "/products" },
                { name: product.name, href: `/products/${product.slug}` },
              ]),
            ],
          }),
        }}
      />
    </RevealRoot>
  );
}
