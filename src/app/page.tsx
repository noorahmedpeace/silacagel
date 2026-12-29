import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DeferredQuoteForm } from "@/components/deferred-home-widgets";
import { CustomerStrip } from "@/components/home/customer-strip";
import { FormatFan } from "@/components/home/format-fan";
import { HeroVoyage } from "@/components/home/hero-voyage";
import { HomeEstimator } from "@/components/home/home-estimator";
import { afterYouSend } from "@/lib/after-you-send";
import { RevealRoot } from "@/components/ui/reveal-root";
import { IndustryPicker } from "@/components/home/industry-picker";
import { RangeFilm } from "@/components/home/range-film";
import { SizeRail } from "@/components/home/size-rail";
import { SplitWords } from "@/components/home/split-words";
import styles from "@/components/home/home.module.css";
import { totalCustomersSupplied } from "@/lib/customer-references";
import { displayPhone, priceGroups, priceOptions, sachetSizeRange, stripSizeRange, whatsappNumber } from "@/lib/product-data";
import { defaultSeoImage } from "@/lib/seo";
import { seoImages } from "@/lib/seo-images";

// The homepage is the site's most authoritative URL and must set its own
// commercial metadata rather than inheriting the layout default. Title/H1 carry
// transactional "buy silica gel" intent; canonical is the slash-consistent root.
export const metadata: Metadata = {
  title: "Buy Bulk Silica Gel | Manufacturer Exporter | DryGelWorld",
  description:
    "Buy bulk silica gel direct from DryGelWorld: wholesale packets, beads, container strips, no minimum order, SDS/COA, and worldwide shipping since 1983.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DryGelWorld | Industrial Desiccant Exporter",
    description:
      "Factory-direct silica gel: bulk packets, cargo strips, and private label support. Premium moisture protection for global shipping.",
    url: "/",
    type: "website",
    images: [{ url: defaultSeoImage, width: 1200, height: 630, alt: "DryGelWorld silica gel packets, bulk beads, and cargo desiccant strips" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DryGelWorld | Global Industrial Desiccant Exporter",
    description: "Factory-direct silica gel: bulk packets, cargo strips, and private label support.",
    images: [defaultSeoImage],
  },
};

// Derived from the live constants (smallest sachet, largest strip), never typed.
const smallestSachet = sachetSizeRange.split("-")[0];
const largestStrip = stripSizeRange.split("-").pop();

const signals = [
  { title: `${smallestSachet} sachets to ${largestStrip} strips`, detail: "No minimum order", href: "/products" },
  { title: "FOB Karachi export desk", detail: "Full shipping documents", href: "/export" },
  { title: "ISO 9001:2015 certified", detail: "Certificate no. 9101225", href: "/certifications" },
];

const fullCalculators = [
  {
    title: "Open the full silica gel calculator",
    text: "Size by carton dimensions or a weight target, compare all 23 formats, and see the calculation written out.",
    href: "/tools/silica-gel-calculator",
  },
  {
    title: "DIN 55473 & Mil-Spec Unit Calculator",
    text: "Calculate DIN Units (U), barrier WVTR penetration, and sachet counts for export cargo.",
    href: "/tools/desiccant-unit-calculator",
  },
];

// The totals are the company's own, and the note under the row says so.
const plantFacts = [
  {
    value: "1983",
    counts: true,
    text: "Family-run maker in Karachi, with our own plant in North Karachi",
    action: "Company history",
    href: "/about",
  },
  { value: "ISO 9001:2015", text: "Certified quality management system", action: "View certificate", href: "/certifications" },
  { value: "DMF-free", text: "SDS and lot COA on file", action: "Download SDS & COA", href: "/documentation" },
  { value: "10M+", counts: true, text: "Silica gel sachets produced to date" },
  { value: "190+", counts: true, text: "Export markets" },
];

const industries = [
  {
    name: "International Pharmaceuticals",
    image: "/home/industry-pharma.webp",
    description:
      "Maintaining strict moisture thresholds for highly sensitive medical compounds, pill bottles, and active pharmaceutical ingredients against degradation.",
    href: "/industries/pharma-packaging",
  },
  {
    name: "Electronics & Semiconductors",
    image: "/home/industry-electronics.webp",
    description:
      "Moisture control for microchips, PCBs, and sensitive components that need corrosion and short-circuit protection in transit.",
    href: "/industries/electronics-packaging",
  },
  {
    name: "Leather, Textiles & Garments",
    image: "/home/industry-leather.webp",
    description:
      "Protecting leather goods, designer garments, and textiles from mold, mildew, and odor during long oceanic transit.",
    href: "/industries/leather-footwear-export",
  },
  {
    name: "Food & Nutraceutical Packaging",
    image: "/home/industry-food.webp",
    description:
      "Desiccant programs for snacks, spices, and dried export goods where cartons need controlled humidity and clear documentation.",
    href: "/industries/food-packaging",
  },
  {
    name: "Ocean Freight & Container Cargo",
    image: "/home/industry-freight.webp",
    description:
      "Container-scale desiccant support for export shipments exposed to condensation, humid routes, and long ocean transit.",
    href: "/shipping-container-desiccant-supplier",
  },
];

// Also feeds the HowTo structured data below, which keeps its original images.
const procurementFlow = [
  {
    title: "Define the pack",
    text: "Pick sachets, strips, or bulk formats sized to your cartons and humidity risk.",
    photo: "/home/step-pack.webp",
    photoAlt: "Silica gel sachets and loose beads",
    image: "/workflow/define-pack.webp",
  },
  {
    title: "Confirm documents",
    text: "Get SDS, COA, and destination paperwork sorted upfront.",
    photo: "/home/step-docs.webp",
    photoAlt: "Export papers on a clipboard",
    image: "/workflow/confirm-documents.webp",
  },
  {
    title: "Plan shipment",
    text: "Agree quantity, Incoterms and dispatch date, then confirm the final quote.",
    photo: "/home/step-ship.webp",
    photoAlt: "Wrapped export cartons on a pallet",
    image: "/workflow/plan-shipment.webp",
  },
];

export default function Home() {
  return (
    <RevealRoot className={styles.home}>
      <main id="top">
        <HeroVoyage />

        <section className={styles.estimator} id="pricing">
          <div className={styles.wrap}>
            <div className={styles.estimatorHead}>
              <div>
                <h2 data-reveal>
                  <SplitWords text="Size it, price it, send the RFQ." />
                </h2>
                <p className={styles.sub}>
                  Pick a format, estimate volume, and get a quote built around your destination and terms.
                </p>
              </div>
              <Image
                src={seoImages.exportLogistics.src}
                alt={seoImages.exportLogistics.alt}
                width={1600}
                height={900}
                sizes="(max-width: 760px) 100vw, 46vw"
              />
            </div>
            <div className={styles.estimatorPanel} id="purchase-calculator">
              <HomeEstimator
                heading="Volume & export quote estimator"
                description="Estimate total weight and share a cleaner procurement request with the export team."
              />
              <div className={styles.estimatorSide}>
                <p className={styles.formatCount}>
                  <b>{priceOptions.length} formats</b>
                  <strong>
                    {priceOptions[0].label} to {priceOptions[priceOptions.length - 1].label}
                  </strong>
                  <span>{priceGroups.map((group) => group.title).join(", ")}</span>
                </p>
                {fullCalculators.map((tool) => (
                  <Link href={tool.href} key={tool.href}>
                    <span>
                      <b>{tool.title}</b>
                      {tool.text}
                    </span>
                    <i>
                      <ArrowRight className={styles.icon} aria-hidden="true" />
                    </i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.formats} id="products">
          <div className={styles.wrap}>
            <h2 data-reveal>
              <SplitWords text="Choose the right format for the job." />
            </h2>
            <p className={styles.sub}>Sachets for cartons, bulk beads for volume, strips for containers.</p>
            <FormatFan />
            <div className={styles.formatsFoot}>
              <Link className={`${styles.button} ${styles.outline}`} href="/products">
                See all products
                <ArrowRight className={styles.icon} aria-hidden="true" />
              </Link>
              <p className={styles.aside}>
                Buying inside Pakistan?{" "}
                <Link href="/silica-gel-manufacturer-pakistan">Silica gel in Pakistan, PKR prices</Link>. Not sure where to
                start? <Link href="/buy-silica-gel">Where to buy silica gel, with prices</Link>
              </p>
            </div>
          </div>
        </section>

        <section className={styles.sizes} id="sizes">
          <div className={styles.wrap}>
            <h2 data-reveal>
              <SplitWords text="Half a gram to five kilos." />
            </h2>
          </div>
          <SizeRail />
        </section>

        <section className={styles.range}>
          <div className={styles.wrap}>
            <RangeFilm />
            <ul className={styles.signals}>
              {signals.map((signal) => (
                <li key={signal.href}>
                  <Link href={signal.href}>
                    <b>{signal.title}</b>
                    {signal.detail}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.customers}>
          <div className={`${styles.wrap} ${styles.customersHead}`}>
            <div>
              {/* "Supplying", not "trusted by": this is a supply record, not an endorsement. */}
              <h2 data-reveal>
                <SplitWords text="Supplying pharma, textile and export packaging." />
              </h2>
              <p className={styles.sub}>
                Desiccant supply for pharmaceutical, textile, medical and industrial packaging operations.
              </p>
            </div>
            <Link className={styles.textLink} href="/reviews">
              See all {totalCustomersSupplied}+ customers
              <ArrowRight className={styles.icon} aria-hidden="true" />
            </Link>
          </div>
          <CustomerStrip />
        </section>

        <section className={styles.plant} id="plant">
          <div className={styles.wrap}>
            <div className={`${styles.plantPhoto} ${styles.photoReveal}`} data-reveal>
              <Image
                src="/facility/warehouse-aisle-rolls-bags.webp"
                alt="Warehouse aisle with non-woven fabric rolls and stacked bags at the Karachi plant"
                fill
                sizes="(max-width: 1440px) 100vw, 1440px"
              />
              <div className={styles.plantCopy}>
                <h2 data-reveal>
                  <SplitWords text="Not a trader." /> <br />
                  <SplitWords text="A plant in North Karachi." />
                </h2>
                <p>
                  Beads are filled, sealed and packed on our own line, and buyers are welcome to visit. SDS, lot COA and
                  a DMF-free statement leave with every shipment.
                </p>
              </div>
            </div>
            <h2 className={styles.subheading} data-reveal>
              <SplitWords text="Manufacturing scale, documented." />
            </h2>
            <div className={styles.plantFacts}>
              {plantFacts.map((fact) => {
                const value = (
                  <b data-reveal={fact.counts ? "" : undefined} data-count={fact.counts ? fact.value : undefined}>
                    {fact.value}
                  </b>
                );
                return fact.href ? (
                  <Link href={fact.href} key={fact.value}>
                    {value}
                    <span>
                      {fact.text}
                      <em>{fact.action}</em>
                    </span>
                  </Link>
                ) : (
                  <div key={fact.value}>
                    {value}
                    <span>{fact.text}</span>
                  </div>
                );
              })}
            </div>
            <p className={styles.note}>Our own totals across 40+ years, not independently audited.</p>
          </div>
        </section>

        <section className={styles.industries} id="industries">
          <div className={styles.wrap}>
            <h2 data-reveal>
              <SplitWords text="Trusted where humidity means damage." water />
            </h2>
            <p className={styles.sub}>From pharma to ocean freight, matched to your shipment risk.</p>
            <IndustryPicker industries={industries} />
            <Link className={styles.textLink} href="/case-studies">
              Read the case studies
              <ArrowRight className={styles.icon} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className={styles.steps}>
          <div className={styles.wrap}>
            <h2 data-reveal>
              <SplitWords text="Three steps to a quote." />
            </h2>
            <p className={styles.sub}>Send the right details once and get a clearer quote path.</p>
            <ol>
              {procurementFlow.map((step) => (
                <li key={step.title}>
                  <div className={styles.photoReveal} data-reveal>
                    <Image src={step.photo} alt={step.photoAlt} width={835} height={552} sizes="(max-width: 760px) 240px, 44vw" />
                  </div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.quote} id="contact" aria-label="International RFQ form">
          <div className={styles.wrap}>
            <div>
              <h2 data-reveal>
                <SplitWords text="Tell us what you ship. We price it." />
              </h2>
              <p className={styles.quoteLead}>Two fields to start. The rest only if you have it.</p>
              <ol>
                {afterYouSend.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}</b>
                    {item.text}
                  </li>
                ))}
              </ol>
              <a
                className={`${styles.button} ${styles.outline}`}
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {displayPhone}
              </a>
            </div>
            <div className={styles.quoteForm}>
              <div className={styles.quotePhoto} aria-hidden="true">
                <Image
                  src="/blog-covers/industrial-packaging-protection-solutions.webp"
                  alt=""
                  fill
                  sizes="(max-width: 860px) 100vw, 60vw"
                />
              </div>
              <DeferredQuoteForm title="Your export quote" compact instantChannel={false} />
            </div>
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to order silica gel desiccants from DryGelWorld",
            description:
              "Three-step procurement flow for international buyers requesting silica gel sachets, container desiccants, or bulk industrial silica gel from DryGelWorld.",
            totalTime: "P3D",
            estimatedCost: {
              "@type": "MonetaryAmount",
              currency: "USD",
              value: "0",
            },
            supply: [
              { "@type": "HowToSupply", name: "Product format requirement (sachet, strip, bulk)" },
              { "@type": "HowToSupply", name: "Monthly or one-time quantity estimate" },
              { "@type": "HowToSupply", name: "Destination port or city" },
              { "@type": "HowToSupply", name: "Forwarder details for FOB Karachi handover" },
            ],
            step: procurementFlow.map((item, index) => ({
              "@type": "HowToStep",
              position: index + 1,
              name: item.title,
              text: item.text,
              image: `https://www.drygelworld.com${item.image}`,
            })),
          }),
        }}
      />
    </RevealRoot>
  );
}
