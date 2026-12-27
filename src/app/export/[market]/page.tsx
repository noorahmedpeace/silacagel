import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, brandName, breadcrumbJsonLd, compactMetaDescription } from "@/lib/seo";
import { getExportMarketSeoImage, withPageImageContext } from "@/lib/seo-images";
import {
  exportHreflangAlternates,
  exportMarketHreflang,
  exportMarkets,
  getExportMarket,
  isExportHreflangMember,
} from "../markets";
import base from "@/components/catalog/base.module.css";
import { DetailRow, DetailRows } from "@/components/catalog/detail-rows";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Beside, LinkPills, PageShell, PhotoSplit, Points, Section } from "@/components/site/sections";
import { whatsappNumber } from "@/lib/product-data";
import type { SceneName } from "@/lib/page-scenes";

type ExportMarketPageProps = {
  params: Promise<{ market: string }>;
};


export function generateStaticParams() {
  return exportMarkets.map((market) => ({ market: market.slug }));
}

export async function generateMetadata({ params }: ExportMarketPageProps): Promise<Metadata> {
  const { market: slug } = await params;
  const market = getExportMarket(slug);

  if (!market) {
    return {};
  }

  const hreflang = exportMarketHreflang(market.slug);
  const heroImage = withPageImageContext(
    getExportMarketSeoImage(market.slug),
    `${market.country} silica gel export supply`,
  );

  // The cluster is built in one place and emitted identically by every member,
  // including /export itself. See exportHreflangAlternates() for why /export
  // had to be added and why Europe is no longer a member - and, being no
  // longer a member, no longer annotates the set either.
  const languages = isExportHreflangMember(market.slug)
    ? exportHreflangAlternates()
    : undefined;
  const metaDescription = compactMetaDescription(market.description);

  return {
    title: `${market.country} Silica Gel Supplier | Export Desiccant Supply`,
    description: metaDescription,
    keywords: [
      `silica gel supplier ${market.country}`,
      `desiccant supplier ${market.country}`,
      `silica gel exporter ${market.country}`,
      `bulk silica gel ${market.country}`,
      `container desiccant ${market.country}`,
    ],
    alternates: {
      canonical: `/export/${market.slug}`,
      languages,
    },
    openGraph: {
      title: `${market.country} Silica Gel Supplier | DryGelWorld`,
      description: metaDescription,
      url: `/export/${market.slug}`,
      images: [
        {
          url: heroImage.src,
          width: heroImage.width,
          height: heroImage.height,
          alt: heroImage.alt,
        },
      ],
      type: "website",
      locale: hreflang.replace("-", "_"),
    },
    twitter: {
      card: "summary_large_image",
      title: `${market.country} Silica Gel Supplier | DryGelWorld`,
      description: metaDescription,
      images: [heroImage.src],
    },
  };
}

export default async function ExportMarketPage({ params }: ExportMarketPageProps) {
  const { market: slug } = await params;
  const market = getExportMarket(slug);

  if (!market) {
    notFound();
  }

  const rfqHref = `/request-a-quote?destination=${encodeURIComponent(market.country)}`;
  // Country names that take "the" in running English ("for the UAE").
  const place = ["UAE", "USA", "United Kingdom", "Philippines"].includes(market.country)
    ? `the ${market.country}`
    : market.country;

  // Deterministic rotation (not random - keeps static generation stable):
  // 5 siblings starting right after this market's position in the list,
  // wrapping around, so every market page cross-links to a varied set
  // instead of every page linking the same first 5 (PRIORITY.md #32).
  const currentIndex = exportMarkets.findIndex((m) => m.slug === market.slug);
  const otherMarkets: typeof exportMarkets = [];
  for (let i = 1; i < exportMarkets.length && otherMarkets.length < 5; i++) {
    otherMarkets.push(exportMarkets[(currentIndex + i) % exportMarkets.length]);
  }

  const blocks = [
    {
      label: "Buyer Types",
      title: `Who this ${market.country} page is built for`,
      items: market.buyerTypes,
    },
    {
      label: "Route Planning",
      title: "Ports, cities, and handover paths",
      items: market.ports,
    },
    {
      label: "Product Formats",
      title: "Formats to include in your RFQ",
      items: market.products,
    },
    {
      label: "Documents",
      title: "Document set to request early",
      items: market.documents,
    },
  ];
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Export", href: "/export" },
    { name: market.country, href: `/export/${market.slug}` },
  ]);
  const breadcrumbGraph = {
    "@type": breadcrumb["@type"],
    itemListElement: breadcrumb.itemListElement,
  };
  const pageUrl = absoluteUrl(`/export/${market.slug}`);
  const heroImage = withPageImageContext(
    getExportMarketSeoImage(market.slug),
    `${market.country} silica gel export supply`,
  );
  const marketJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: market.title,
        description: market.description,
        url: pageUrl,
        image: absoluteUrl(heroImage.src),
        isPartOf: {
          "@type": "WebSite",
          "@id": `${absoluteUrl()}#website`,
          name: brandName,
        },
      },
      {
        "@type": "Service",
        name: `${market.country} silica gel export supply`,
        serviceType: "Industrial desiccant export supply",
        description: market.description,
        image: absoluteUrl(heroImage.src),
        provider: {
          "@type": "Organization",
          "@id": `${absoluteUrl()}#organization`,
          name: brandName,
        },
        areaServed: market.country,
        audience: market.buyerTypes.map((buyer) => ({
          "@type": "BusinessAudience",
          audienceType: buyer,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${market.country} desiccant supply formats`,
          itemListElement: market.products.map((product) => ({
            "@type": "Offer",
            // Modeled as a Service (not a bare Product): a Product node with no
            // offers/price/availability triggers a persistent GSC "invalid item"
            // warning - the exact issue the product pages were fixed to avoid.
            itemOffered: {
              "@type": "Service",
              name: `${product} for ${market.country}`,
              serviceType: "Industrial desiccant procurement",
              category: "Industrial desiccants",
              areaServed: market.country,
            },
          })),
        },
      },
      breadcrumbGraph,
      ...(market.faqs && market.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: market.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <PageShell>
      <PageHero
        scene={slug === "fob-karachi" ? "port" : (`to-${slug}` as SceneName)}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Export", href: "/export" },
          { name: market.country, href: `/export/${market.slug}` },
        ]}
        title={market.title}
        lead={market.description}
      >
        <div className={heroStyles.actions}>
          <Link className={`${base.button} ${base.primary}`} href={rfqHref}>
            Request Export Quote
          </Link>
          <a
            className={`${base.button} ${base.ghost}`}
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Hello, I need a quotation for ${market.country} silica gel supply. Quantity and destination:`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="whatsapp_click"
          >
            WhatsApp
          </a>
        </div>
      </PageHero>

      <PhotoSplit image={heroImage} title="Route note." intro={market.routeNote}>
        <Points
          points={[
            // Every market abroad is quoted FOB Karachi (owner, 13 and 26 Dec
            // 2026). Only the domestic page lists anything else.
            market.incoterms?.[0] === "FOB Karachi"
              ? {
                  title: "FOB Karachi",
                  text: "We deliver the packed order to Karachi Port and handle the export side. Your forwarder arranges the freight, insurance and destination clearance.",
                }
              : {
                  title: "Pickup or road delivery",
                  text: "Orders inside Pakistan are quoted in PKR, with pickup at the Karachi factory or road delivery to your city.",
                },
            { title: "Send better inputs", text: market.rfqTip },
            {
              title: "Use safe document claims",
              text: "ISO 9001:2015, SDS, COA, and DMF-free support can be requested. Extra certification claims should only be shown when valid proof exists.",
            },
          ]}
        />
      </PhotoSplit>

      <Beside
        title={market.slug === "fob-karachi" ? "Request a FOB Karachi quote." : `Request an export quote for ${place}.`}
        text="Send the format, quantity, destination and Incoterms. The export desk returns a documented quote with MOQ, lead time and shipping options."
        primary={{ href: rfqHref, label: "Request Export Quote" }}
        secondary={{ href: "/samples", label: "Order free samples" }}
      >
        <DetailRows>
          <DetailRow
            title="What to confirm before price discussion."
            answer="Format, destination, Incoterms, documents and samples"
          >
            <div className={kit.blocks}>
              {blocks.map((block) => (
                <div key={block.title}>
                  <h3>{block.title}</h3>
                  <ul className={kit.bullets}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </DetailRow>

          {market.moq ? (
            <DetailRow
              title={`${market.country} supply terms.`}
              answer={`Minimum order, lead time and terms for ${market.country} buyers`}
            >
              <div className={kit.blocks}>
                <div>
                  <h3>Minimum order</h3>
                  <p>{market.moq}</p>
                </div>
                {market.leadTime ? (
                  <div>
                    <h3>Production &amp; transit</h3>
                    <p>{market.leadTime}</p>
                  </div>
                ) : null}
                <div>
                  <h3>Terms available</h3>
                  <p>{(market.incoterms ?? []).join(", ")}</p>
                  {market.currency ? <p>{market.currency}</p> : null}
                </div>
                <div>
                  <h3>Container desiccant calculator</h3>
                  <p>
                    Estimate cargo strips before you quote with our{" "}
                    <Link href="/tools/container-desiccant-calculator">container desiccant dosage calculator</Link>.
                  </p>
                </div>
              </div>
            </DetailRow>
          ) : null}

          {market.customs ? (
            <DetailRow
              title={`${market.country} customs & import essentials.`}
              answer="HS code, duty and the papers a customs broker asks for first"
            >
              <p>Duty rates change. Always confirm the live rate in the official tariff database linked below.</p>
              <dl className={kit.facetList}>
                <div>
                  <dt>HS classification</dt>
                  <dd>{market.customs.hsCode}</dd>
                </div>
                <div>
                  <dt>Import duty</dt>
                  <dd>
                    {market.customs.dutyNote}{" "}
                    <a href={market.customs.tariffLookup.href} target="_blank" rel="noopener noreferrer">
                      {market.customs.tariffLookup.label}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Shipping documents</dt>
                  <dd>{market.customs.requiredDocs.join(", ")}</dd>
                </div>
                <div>
                  <dt>Regulatory notes</dt>
                  <dd>
                    {market.customs.regulatoryNotes.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </dd>
                </div>
              </dl>
            </DetailRow>
          ) : null}

          {market.procurementNotes?.length ? (
            <DetailRow
              title={`Buying silica gel for ${place}.`}
              answer="Match the format to the product, the label plan, the port and the inland handover"
            >
              <div className={kit.blocks}>
                {market.procurementNotes.map((note) => (
                  <div key={note.title}>
                    <h3>{note.title}</h3>
                    <p>{note.text}</p>
                  </div>
                ))}
              </div>
            </DetailRow>
          ) : null}
        </DetailRows>
      </Beside>

      {market.faqs && market.faqs.length ? (
        <Questions title={`${market.country} silica gel supply FAQ.`} faqs={market.faqs} />
      ) : null}

      {market.relatedLinks?.length ? (
        <Section tone="tint" title={`Continue planning your ${market.country} order.`}>
          <LinkPills items={market.relatedLinks.map((item) => ({ href: item.href, label: item.description }))} />
        </Section>
      ) : null}

      {otherMarkets.length ? (
        <Section
          tone={market.relatedLinks?.length ? undefined : "tint"}
          title="Other export markets."
          intro="Shipping to more than one destination? Every market page carries its own customs, MOQ, and Incoterms notes."
        >
          <LinkPills
            items={otherMarkets.map((sibling) => ({ href: `/export/${sibling.slug}`, label: sibling.country }))}
          />
        </Section>
      ) : null}

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            marketJsonLd,
          ),
        }}
      />
    </PageShell>
  );
}
