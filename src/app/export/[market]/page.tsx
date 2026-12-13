import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, brandName, breadcrumbJsonLd, compactMetaDescription } from "@/lib/seo";
import { getExportMarketSeoImage, withPageImageContext } from "@/lib/seo-images";
import styles from "../../strategy-pages.module.css";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MobileQuoteBand } from "@/components/mobile-quote-band";
import {
  exportHreflangAlternates,
  exportMarketHreflang,
  exportMarkets,
  getExportMarket,
  isExportHreflangMember,
} from "../markets";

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
    <main className={styles.page}>
      <section className={styles.hero}>
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Export", href: "/export" },
            { name: market.country, href: `/export/${market.slug}` },
          ]}
        />
        <span className={styles.kicker}>Export Market / {market.country}</span>
        <h1>{market.title}</h1>
        <p>{market.description}</p>
        <Link className={styles.cta} href={rfqHref}>Request Export Quote</Link>

        {/* Mobile only, inside the hero so it lands in the first screen (see
            the landing template for the measurement). No PKR figure: this
            page's buyer pays in USD and a rupee anchor is not their price. */}
        <MobileQuoteBand quoteHref={rfqHref} subject={`${market.country} silica gel supply`} />

      </section>


      <figure className={styles.articleVisual}>
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          title={heroImage.title}
          fill
          className={styles.articleVisualImage}
          sizes="(max-width: 900px) 100vw, 920px"
          priority
        />
        <figcaption>{heroImage.caption}</figcaption>
      </figure>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>What to confirm before price discussion.</h2>
          <p>
            International desiccant quotes become useful when product format, destination,
            Incoterms, documents, and sample needs are clear before final pricing.
          </p>
        </div>
        <div className={styles.grid}>
          {blocks.map((block) => (
            <article className={styles.articleCard} key={block.label}>
              <span>{block.label}</span>
              <h3>{block.title}</h3>
              <ul className={styles.bulletList}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Route note.</h2>
          <p>{market.routeNote}</p>
        </div>
        <div className={styles.grid}>
          {[
            // A market that lists FOB Karachi as its only term (the owner's
            // standard offer since 13 Dec 2026) must not be shown a card
            // advertising CIF and DAP. Markets that still list those keep the
            // original card until their terms are reviewed.
            market.incoterms?.length === 1 && market.incoterms[0] === "FOB Karachi"
              ? {
                  label: "Incoterms",
                  title: "FOB Karachi",
                  text: "We deliver the packed order to Karachi Port and handle the export side. Your forwarder arranges the freight, insurance and destination clearance. Other terms are discussed separately.",
                }
              : {
                  label: "Incoterms",
                  title: "FOB / CIF / EXW / DAP",
                  text: "Share whether you want factory handover, FOB Karachi, CIF destination, or delivered support so the quote can be structured correctly.",
                },
            {
              label: "RFQ Tip",
              title: "Send better inputs",
              text: market.rfqTip,
            },
            {
              label: "Proof",
              title: "Use safe document claims",
              text: "ISO 9001:2015, SDS, COA, and DMF-free support can be requested. Extra certification claims should only be shown when valid proof exists.",
            },
          ].map((item) => (
            <article className={styles.card} key={item.title}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {market.moq ? (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>{market.country} supply terms.</h2>
            <p>
              Clear commercial terms up front so {market.country} buyers can plan an RFQ without
              back-and-forth on the basics.
            </p>
          </div>
          <div className={styles.grid}>
            <article className={styles.card}>
              <span>MOQ</span>
              <h3>Minimum order</h3>
              <p>{market.moq}</p>
            </article>
            {market.leadTime ? (
              <article className={styles.card}>
                <span>Lead time</span>
                <h3>Production &amp; transit</h3>
                <p>{market.leadTime}</p>
              </article>
            ) : null}
            <article className={styles.card}>
              <span>Incoterms</span>
              <h3>Terms available</h3>
              <p>{(market.incoterms ?? []).join(" · ")}</p>
              {market.currency ? <p>{market.currency}</p> : null}
            </article>
            <article className={styles.card}>
              <span>Plan dosage</span>
              <h3>Container desiccant calculator</h3>
              <p>
                Estimate cargo strips before you quote with our{" "}
                <Link href="/tools/container-desiccant-calculator">container desiccant dosage calculator</Link>.
              </p>
            </article>
          </div>
        </section>
      ) : null}

      {market.customs ? (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>{market.country} customs &amp; import essentials.</h2>
            <p>
              The classification and document set customs brokers ask about first. Duty rates
              change, always confirm the live rate in the official tariff database linked below.
            </p>
          </div>
          <div className={styles.tableWrap} tabIndex={0} role="group" aria-label="Specification table, scrollable">
            <table className={styles.dataTable}>
              <tbody>
                <tr>
                  <th scope="row">HS classification</th>
                  <td>{market.customs.hsCode}</td>
                </tr>
                <tr>
                  <th scope="row">Import duty</th>
                  <td>
                    {market.customs.dutyNote}{" "}
                    <a
                      href={market.customs.tariffLookup.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {market.customs.tariffLookup.label}
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Shipping documents</th>
                  <td>{market.customs.requiredDocs.join(" · ")}</td>
                </tr>
                {market.customs.regulatoryNotes.map((note, index) => (
                  <tr key={note}>
                    <th scope="row">{index === 0 ? "Regulatory notes" : ""}</th>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {market.procurementNotes?.length ? (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Buying silica gel for {place}.</h2>
            <p>
              Match the desiccant format to the packed product, labeling plan, destination port,
              and inland handover before comparing landed quotations.
            </p>
          </div>
          <div className={styles.grid}>
            {market.procurementNotes.map((note) => (
              <article className={styles.articleCard} key={note.title}>
                <span>{note.label}</span>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {market.relatedLinks?.length ? (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Continue planning your {market.country} order.</h2>
          </div>
          <div className={styles.grid}>
            {market.relatedLinks.map((item) => (
              <article className={styles.card} key={item.href}>
                <span>{item.label}</span>
                <h3>
                  <Link href={item.href}>{item.description}</Link>
                </h3>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {otherMarkets.length ? (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Other export markets.</h2>
            <p>Shipping to more than one destination? Every market page carries its own customs, MOQ, and Incoterms notes.</p>
          </div>
          <div className={styles.grid}>
            {otherMarkets.map((sibling) => (
              <article className={styles.card} key={sibling.slug}>
                <span>Export market</span>
                <h3>
                  <Link href={`/export/${sibling.slug}`}>{sibling.country}</Link>
                </h3>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {market.faqs && market.faqs.length ? (
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>{market.country} silica gel supply FAQ.</h2>
          </div>
          <div className={styles.grid}>
            {market.faqs.map((faq) => (
              <article className={styles.card} key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>
            {market.slug === "fob-karachi" ? "Request a FOB Karachi quote." : `Request an export quote for ${place}.`}
          </h2>
          <p>
            Send your format, quantity, destination port or city, and Incoterms - and the factory export
            desk returns a documented quote with MOQ, lead time, and shipping options.
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
          <Link className={styles.cta} href={rfqHref}>
            Request {market.country} Export Quote
          </Link>
          <Link
            className={styles.secondaryCta}
            href="/samples"
            style={{ display: "inline-flex", alignItems: "center", padding: "12px 20px", borderRadius: "10px" }}
          >
            Order Free Evaluation Samples
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            marketJsonLd,
          ),
        }}
      />
    </main>
  );
}
