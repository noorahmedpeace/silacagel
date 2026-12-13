/*
 * /worldwide-supply - the international buyer's landing page, built around one
 * commercial fact: the standard offer is FOB Karachi Port.
 *
 * How it differs from its two neighbours, so the three do not compete:
 *   /silica-gel-exporter   the full terms sheet (prices, payment, HS code,
 *                          transit table, EXW/FOB/CIF comparison)
 *   /export/fob-karachi    the FOB page inside the country cluster
 *   /worldwide-supply      who does what under FOB, which regions we accept
 *                          orders from, and a short FOB enquiry form
 *
 * HONESTY DISCIPLINE (same rails as seo-landing-pages-export.ts):
 *   - FOB Karachi is the standard offer. CIF, DDP and door-to-door delivery
 *     are NOT advertised here; other terms are "discussed separately".
 *   - No overseas offices, warehouses, distributors or named customers are
 *     claimed. The regions are where enquiries are accepted from.
 *   - Only ISO 9001:2015 (cert. 9101225) and a DMF-free statement are held.
 *     REACH registration, FDA, food-contact and halal are not.
 *   - Bead stock is 2-4 mm only. Blue contains cobalt(II) chloride (restricted
 *     in the EU). Orange is not stock: arranged on request for larger orders.
 *   - Sizes and the MOQ line come from product-data.ts constants, never typed.
 *   - Sailing times repeat the approximate figures already published on
 *     /silica-gel-exporter; regions without a published figure state none.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqBlock, type Faq } from "@/components/faq-block";
import { FobQuoteForm } from "@/components/fob-quote-form";
import {
  displayPhone,
  exportEmail,
  createMailtoHref,
  moqShort,
  moqStatement,
  packSizeRange,
  sachetSizeRange,
  whatsappNumber,
} from "@/lib/product-data";
import { absoluteUrl, brandName, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import { seoImages } from "@/lib/seo-images";
import styles from "./page.module.css";

const PATH = "/worldwide-supply";
const pageTitle = "Silica Gel Worldwide Supply from Pakistan | FOB Karachi";
const pageDescription =
  "Silica gel and desiccants supplied worldwide from Pakistan on FOB Karachi terms: sachets, 2-4 mm beads, container desiccants and clay. Request an FOB quote.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: pageOpenGraph(pageTitle, pageDescription, PATH),
  alternates: { canonical: PATH },
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Export", href: "/export" },
  { name: "Worldwide supply", href: PATH },
];

const QUOTE_ANCHOR = "#fob-quote";

/* ── FOB route: the five stops between our plant and the buyer's door ───── */

type Party = "us" | "handover" | "buyer";

const routeStops: Array<{ place: string; detail: string; party: Party }> = [
  { place: "Our facility, Karachi", detail: "Order prepared, packed and marked for export", party: "us" },
  { place: "Road to the port", detail: "Our transport, on our account", party: "us" },
  { place: "Karachi Port", detail: "Export clearance, then FOB handover", party: "handover" },
  { place: "Sea freight", detail: "Vessel booked by your forwarder", party: "buyer" },
  { place: "Your port and onward", detail: "Customs, duties and delivery", party: "buyer" },
];

const partyLabel: Record<Party, string> = {
  us: "DryGelWorld",
  handover: "Handover",
  buyer: "Buyer",
};

const ourResponsibilities = [
  "Prepare the ordered products: sachets and strips are filled and sealed on our lines, loose beads are packed in lined bags.",
  "Complete the packaging, carton marking and export preparation.",
  "Arrange transport from our facility to Karachi Port.",
  "Coordinate the export documents and port delivery.",
  "Make the shipment available to you at Karachi Port under the agreed FOB terms.",
];

const buyerResponsibilities = [
  "Ocean freight or other international shipping after the FOB handover.",
  "Marine insurance, if you want the cargo insured.",
  "Destination port charges, customs clearance, duties and onward transport.",
];

const processSteps = [
  {
    title: "Send your inquiry",
    text: "Tell us the product, the quantity and the destination country and port.",
  },
  {
    title: "Receive an FOB quotation",
    text: "We reply with product pricing in US dollars and the FOB Karachi terms it is based on.",
  },
  {
    title: "Order preparation",
    text: "We prepare and pack the order and complete the export arrangements.",
  },
  {
    title: "Karachi Port handover",
    text: "The cargo is delivered to Karachi Port under the agreed FOB terms. You arrange the international freight.",
  },
];

/* ── Products ───────────────────────────────────────────────────────────── */

const formatProducts = [
  {
    name: `Silica gel sachets, ${sachetSizeRange}`,
    option: `Silica gel sachets (${sachetSizeRange})`,
    text: `PP and paper sachets for cartons, shoe boxes, electronics and garment packs, with carton packs from ${packSizeRange}. Plain or printed with your brand.`,
    href: "/silica-gel-sachets",
    linkLabel: "Sachet sizes and prices",
    image: "/products/format-sachets.webp",
    alt: "Three white silica gel sachets with loose beads beside them",
  },
  {
    name: "Silica gel bulk beads, 2-4 mm",
    option: "Silica gel bulk beads (2-4 mm)",
    text: "Loose beads in lined bags, priced by the kilogram, for repackers and distributors who fill their own sachets. 2-4 mm is the bead size we stock.",
    href: "/silica-gel-beads",
    linkLabel: "Bulk bead supply",
    image: "/products/format-bulk-beads.webp",
    alt: "Loose white silica gel beads in a glass jar and a woven bulk sack",
  },
  {
    name: "Container desiccants",
    option: "Container desiccants",
    text: "Moisture protection for 20 ft and 40 ft sea containers against container rain. The quantity depends on the route, the loading month and the cargo.",
    href: "/shipping-container-desiccant-supplier",
    linkLabel: "Container desiccant supply",
    image: seoImages.containerDesiccant.src,
    alt: seoImages.containerDesiccant.alt,
  },
  {
    name: "Desiccant strips",
    option: "Desiccant strips",
    text: "Hanging strips that hook to the container wall and leave the floor clear for cargo. Strip weight and count are confirmed in your quotation.",
    href: "/container-desiccant-strips",
    linkLabel: "Container strip details",
    image: "/products/format-container-strips.webp",
    alt: "A multi-chamber desiccant strip hanging from a hook on a container wall",
  },
];

const gradeProducts = [
  {
    name: "White silica gel",
    option: "White silica gel",
    tag: "Non-indicating",
    swatch: styles.swatchWhite,
    text: "The standard grade, with no colour indicator, in sachets or as 2-4 mm beads. Buyers shipping to the EU or the UK usually choose it.",
    href: "/white-silica-gel",
    linkLabel: "White silica gel",
  },
  {
    name: "Blue indicating silica gel",
    option: "Blue indicating silica gel",
    tag: "Indicating, blue to pink",
    swatch: styles.swatchBlue,
    text: "2-4 mm beads that turn from blue to pink as they take up moisture. The colour comes from cobalt(II) chloride, which is restricted in the EU.",
    href: "/blue-silica-gel-manufacturer",
    linkLabel: "Blue indicating gel",
  },
  {
    name: "Orange indicating silica gel",
    option: "Orange indicating silica gel (on request)",
    tag: "Indicating, on request",
    swatch: styles.swatchOrange,
    text: "Not a stock item. It is arranged on request for larger orders, and availability is confirmed order by order before a quotation is issued.",
    href: "/orange-silica-gel-supplier",
    linkLabel: "Orange indicating gel",
  },
  {
    name: "Clay desiccants",
    option: "Clay desiccants",
    tag: "Activated clay",
    swatch: styles.swatchClay,
    text: "Activated clay desiccant in packs and bags for industrial cargo and durable goods, often ordered alongside silica gel. Quoted per order.",
    href: "/clay-desiccant-supplier",
    linkLabel: "Clay desiccant supply",
  },
];

const productOptions = [...formatProducts, ...gradeProducts].map((product) => product.option);

/* ── Regions ────────────────────────────────────────────────────────────── */

const regions: Array<{
  name: string;
  note: string;
  links: Array<{ label: string; href: string }>;
}> = [
  {
    name: "Middle East",
    note: "The shortest sea leg from Karachi: about 3 to 5 days to Jebel Ali and 6 to 9 days to Jeddah or Dammam.",
    links: [
      { label: "UAE", href: "/export/uae" },
      { label: "Saudi Arabia", href: "/export/saudi-arabia" },
      { label: "Qatar", href: "/export/qatar" },
    ],
  },
  {
    name: "Europe",
    note: "About 24 to 32 days at sea to Rotterdam, Antwerp or Hamburg. We hold no REACH registration, so settle compliance before you order.",
    links: [
      { label: "Europe", href: "/export/europe" },
      { label: "United Kingdom", href: "/export/uk" },
      { label: "Germany", href: "/export/germany" },
      { label: "France", href: "/export/france" },
    ],
  },
  {
    name: "Africa",
    note: "About 10 to 16 days at sea to Mombasa or Dar es Salaam. Tell us about any conformity programme your customs applies.",
    links: [{ label: "Africa", href: "/export/africa" }],
  },
  {
    name: "North America",
    note: "About 30 to 40 days at sea to US East Coast ports, the longest common lane from Karachi.",
    links: [
      { label: "USA", href: "/export/usa" },
      { label: "Canada", href: "/export/canada" },
      { label: "Mexico", href: "/export/mexico" },
    ],
  },
  {
    name: "South America",
    note: "Long-haul lanes. Your forwarder confirms the routing and the sailing time for your port.",
    links: [{ label: "Brazil", href: "/export/brazil" }],
  },
  {
    name: "Asia",
    note: "Regional lanes across South and South-East Asia. Your forwarder confirms the sailing.",
    links: [
      { label: "India", href: "/export/india" },
      { label: "Bangladesh", href: "/export/bangladesh" },
      { label: "Vietnam", href: "/export/vietnam" },
      { label: "Indonesia", href: "/export/indonesia" },
      { label: "Malaysia", href: "/export/malaysia" },
      { label: "Philippines", href: "/export/philippines" },
      { label: "Singapore", href: "/export/singapore" },
      { label: "Thailand", href: "/export/thailand" },
    ],
  },
  {
    name: "Australia",
    note: "A long-haul lane. Confirm the import requirements for your cargo with your customs broker before ordering.",
    links: [{ label: "Australia", href: "/export/australia" }],
  },
];

/* ── Related pages ──────────────────────────────────────────────────────── */

const relatedLinks = [
  {
    href: "/silica-gel-exporter",
    label: "Silica gel exporter in Pakistan",
    text: "The full export terms: USD reference prices, payment, HS code, documents and samples.",
  },
  {
    href: "/export/fob-karachi",
    label: "FOB Karachi quotes",
    text: "What an FOB Karachi price includes and when cargo is ready for your forwarder.",
  },
  {
    href: "/export",
    label: "Export pages by country",
    text: "Ports, customs notes and sailing times for each market.",
  },
  {
    href: "/pricing",
    label: "USD price list",
    text: "Reference prices for every sachet, pack and strip size.",
  },
  {
    href: "/documentation",
    label: "SDS, COA and ISO certificate",
    text: "Download the documents before you send an enquiry.",
  },
  {
    href: "/tools/container-desiccant-calculator",
    label: "Container desiccant calculator",
    text: "Size the desiccant for a 20 ft or 40 ft container by route and loading month.",
  },
];

/* ── FAQ ────────────────────────────────────────────────────────────────── */

const faqs: Faq[] = [
  {
    question: "Do you supply silica gel internationally?",
    answer:
      "Yes. DryGelWorld, the export brand of Kamran Enterprises in Karachi, supplies silica gel sachets, 2-4 mm beads, container desiccants and clay desiccants to buyers outside Pakistan. International orders are accepted subject to product availability, the import requirements of the destination and export feasibility. Every order ships from Karachi; we have no offices, warehouses or distributors abroad.",
  },
  {
    question: "What are your standard export shipping terms?",
    answer:
      "FOB Karachi Port, quoted in US dollars. We prepare and pack the order, move it to Karachi Port and handle the export side. The buyer arranges the international freight, insurance if wanted, and everything at the destination. CIF, DDP and door-to-door delivery are not part of the standard offer; any other terms are discussed separately.",
  },
  {
    question: "What does FOB Karachi mean?",
    answer:
      "FOB stands for Free On Board. The price covers the product, export packing, transport from our facility to Karachi Port and Pakistan export clearance, up to the point the cargo is loaded on the vessel your forwarder has booked. From there the cost and the risk pass to the buyer.",
  },
  {
    question: "Who arranges international freight?",
    answer:
      "The buyer does, normally through a freight forwarder. Your forwarder books the vessel from Karachi and gives us the cut-off date, and we deliver the cargo to the port to meet it. Ocean freight, marine insurance, destination port charges, customs clearance, duties and onward transport are on the buyer's account.",
  },
  {
    question: "Can buyers order bulk quantities?",
    answer: `Yes. Loose 2-4 mm beads are supplied by the kilogram in lined bags, and sachets, packs and container strips by the carton or pallet. ${moqStatement}`,
  },
  {
    question: "Can you supply customized silica gel sachets?",
    answer: `Yes. Sachets from ${sachetSizeRange} can be printed with your brand, warning text and language as a private-label run. A printed run has a practical print minimum that is confirmed in the quotation, and production starts after you approve the artwork proof.`,
  },
  {
    question: "Which documents come with an export order?",
    answer:
      "A commercial invoice, packing list and Certificate of Origin, with the SDS, a batch COA, the ISO 9001:2015 certificate (no. 9101225) and a DMF-free statement. FDA, food-contact, halal and REACH registration are not held, so state any destination-specific compliance requirement in your enquiry.",
  },
  {
    question: "Can you supply buyers in the EU and the UK?",
    answer:
      "Enquiries from Europe are welcome, with two points to settle first. DryGelWorld does not hold a REACH registration, so EU and UK importers should check whether their volume and use need one. Blue indicating gel contains cobalt(II) chloride, which is restricted in the EU, so buyers there usually choose white non-indicating gel.",
  },
];

export default function WorldwideSupplyPage() {
  const pageUrl = absoluteUrl(PATH);
  const organizationRef = { "@id": `${absoluteUrl()}#organization` };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName, url: absoluteUrl() },
        about: organizationRef,
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        // A Service, not eight Product nodes: Product markup without a price
        // or review earns a Search Console warning per node, and the products
        // already carry their own Product schema on their own pages.
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Silica gel and desiccant export supply, FOB Karachi",
        serviceType: "Export supply of silica gel and desiccant products",
        description:
          "Silica gel sachets, 2-4 mm beads, container desiccants and clay desiccants supplied to international buyers on FOB Karachi Port terms. The buyer arranges international freight, insurance and destination charges.",
        url: pageUrl,
        provider: organizationRef,
        areaServed: regions.map((region) => ({ "@type": "Place", name: region.name })),
        termsOfService: "FOB Karachi Port, Pakistan (Incoterms)",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Products available for international supply",
          itemListElement: [...formatProducts, ...gradeProducts].map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: absoluteUrl(product.href),
          })),
        },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs items={crumbs} />
            <h1>Silica gel and desiccants: worldwide supply from Pakistan</h1>
            <p className={styles.tagline}>
              Your global desiccant supply partner, supplying worldwide from Karachi.
            </p>
            <p className={styles.lead}>
              Silica gel and desiccant products supplied to international buyers. We prepare your
              order and deliver it to Karachi Port under FOB terms. You arrange the international
              freight to your destination.
            </p>
            <div className={styles.ctaRow}>
              <a className={styles.ctaPrimary} href={QUOTE_ANCHOR}>Request FOB Quote</a>
              <a className={styles.ctaSecondary} href="#products">Explore Our Products</a>
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>Shipping terms</dt>
                <dd>FOB Karachi Port</dd>
              </div>
              <div>
                <dt>Quoted in</dt>
                <dd>US dollars</dd>
              </div>
              <div>
                <dt>Order size</dt>
                <dd>{moqShort}</dd>
              </div>
              <div>
                <dt>Quality system</dt>
                <dd>ISO 9001:2015, cert. 9101225</dd>
              </div>
            </dl>
          </div>

          <aside className={styles.route} aria-labelledby="route-title">
            <h2 className={styles.routeTitle} id="route-title">Where the cargo changes hands</h2>
            <ol className={styles.routeList}>
              {routeStops.map((stop) => (
                <li className={styles.routeStop} data-party={stop.party} key={stop.place}>
                  <span className={styles.routeMarker} aria-hidden="true" />
                  <div className={styles.routeText}>
                    <strong>{stop.place}</strong>
                    <span>{stop.detail}</span>
                  </div>
                  <span className={styles.routeParty}>{partyLabel[stop.party]}</span>
                </li>
              ))}
            </ol>
            <p className={styles.routeNote}>
              FOB Karachi is our standard offer. Freight beyond the port is not included in the
              price.
            </p>
          </aside>
        </div>
      </section>

      {/* ── Who does what ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2>Who does what under FOB Karachi</h2>
            <p>
              One line divides the work. Everything up to Karachi Port is ours, and everything
              after the handover is arranged by you and your freight forwarder.
            </p>
          </div>
          <div className={styles.split}>
            <article className={styles.splitCard}>
              <span className={styles.splitLabel}>Up to Karachi Port</span>
              <h3>DryGelWorld handles</h3>
              <ul className={styles.checkList}>
                {ourResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className={`${styles.splitCard} ${styles.splitCardBuyer}`}>
              <span className={styles.splitLabel}>After the FOB handover</span>
              <h3>The buyer arranges</h3>
              <ul className={styles.checkList}>
                {buyerResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.termsNote}>
                CIF, DDP and door-to-door delivery are not part of our standard offer. If your
                order needs other terms, say so in the enquiry and they are discussed separately.
              </p>
            </article>
          </div>
          <figure className={styles.photo}>
            <Image
              src="/facility/warehouse-aisle-rolls-bags.webp"
              alt="Bagged silica gel stock and rolls of sachet fabric in the DryGelWorld warehouse, Karachi"
              width={1600}
              height={720}
              sizes="(max-width: 1320px) 100vw, 1320px"
              className={styles.photoImage}
            />
            <figcaption>Bead stock and rolls of sachet fabric in the Karachi warehouse.</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Process ── */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2>How an FOB order runs</h2>
            <p>Four steps from your first message to the handover at Karachi Port.</p>
          </div>
          <ol className={styles.steps}>
            {processSteps.map((step, index) => (
              <li className={styles.step} key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.centerRow}>
            <a className={styles.ctaPrimary} href={QUOTE_ANCHOR}>Request FOB Quote</a>
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className={styles.section} id="products">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2>Products available for international supply</h2>
            <p>
              Four formats and four materials, all quoted FOB Karachi. Each links to its own page
              for sizes, specifications and documents.
            </p>
          </div>
          <div className={styles.formatGrid}>
            {formatProducts.map((product) => (
              <article className={styles.productCard} key={product.href}>
                <div className={styles.productMedia}>
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                    className={styles.productImage}
                  />
                </div>
                <div className={styles.productBody}>
                  <h3>{product.name}</h3>
                  <p>{product.text}</p>
                  <Link className={styles.cardLink} href={product.href}>{product.linkLabel}</Link>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.gradeGrid}>
            {gradeProducts.map((product) => (
              <article className={styles.gradeCard} key={product.href}>
                <span className={styles.gradeTag}>
                  <span className={`${styles.swatch} ${product.swatch}`} aria-hidden="true" />
                  {product.tag}
                </span>
                <h3>{product.name}</h3>
                <p>{product.text}</p>
                <Link className={styles.cardLink} href={product.href}>{product.linkLabel}</Link>
              </article>
            ))}
          </div>
          <p className={styles.afterGrid}>
            Looking for something else? See the <Link href="/products">full product catalogue</Link>{" "}
            or the <Link href="/private-label">private-label sachet service</Link>.
          </p>
        </div>
      </section>

      {/* ── Coverage ── */}
      <section className={styles.coverage}>
        <div className={styles.container}>
          <div className={`${styles.sectionHead} ${styles.sectionHeadDark}`}>
            <h2>Orders welcome from every region</h2>
            <p>
              International orders are welcome, subject to product availability, the import
              requirements of your destination and export feasibility. Every order ships from
              Karachi: we have no offices, warehouses or distributors abroad. Sailing times are
              approximate and your forwarder confirms the actual voyage.
            </p>
          </div>
          <ul className={styles.regionGrid}>
            {regions.map((region) => (
              <li className={styles.region} key={region.name}>
                <h3>{region.name}</h3>
                <p>{region.note}</p>
                <ul className={styles.regionLinks} aria-label={`${region.name} export pages`}>
                  {region.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li className={`${styles.region} ${styles.regionCta}`}>
              <h3>Your country not listed?</h3>
              <p>Send the destination port with your enquiry and we will confirm whether we can supply it.</p>
              <a className={styles.ctaPrimary} href={QUOTE_ANCHOR}>Request FOB Quote</a>
            </li>
          </ul>
        </div>
      </section>

      {/* ── RFQ ── */}
      <section className={`${styles.section} ${styles.sectionTint}`} id="fob-quote">
        <div className={`${styles.container} ${styles.quote}`}>
          <div className={styles.quoteIntro}>
            <h2>Request an FOB Karachi quotation</h2>
            <p>
              Product, quantity and destination are enough to start. Most requests are answered
              within 1 hour during Karachi business hours (PKT), and the same day otherwise.
            </p>
          </div>
          <div className={styles.quoteForm}>
            <FobQuoteForm products={productOptions} />
          </div>
          <div className={styles.quoteAside}>
            <h3>What the quotation states</h3>
            <ul className={styles.checkList}>
              <li>The product price in US dollars, FOB Karachi Port.</li>
              <li>Packing details and when the cargo will be ready.</li>
              <li>The documents supplied with the shipment.</li>
            </ul>
            <p className={styles.quoteContact}>
              Prefer to write or call? Email{" "}
              <a href={createMailtoHref(exportEmail, "FOB Karachi enquiry")} rel="nofollow">{exportEmail}</a>{" "}
              or message{" "}
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Hello, I'd like an FOB Karachi quotation from DryGelWorld.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {displayPhone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <h2>Export terms, prices and documents</h2>
            <p>The pages buyers usually open before a first order.</p>
          </div>
          <ul className={styles.relatedGrid}>
            {relatedLinks.map((link) => (
              <li className={styles.relatedCard} key={link.href}>
                <Link className={styles.cardLink} href={link.href}>{link.label}</Link>
                <p>{link.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqBlock
        title="Worldwide supply and FOB Karachi questions"
        intro="Answers for importers and distributors placing a first order from outside Pakistan."
        faqs={faqs}
      />
    </main>
  );
}
