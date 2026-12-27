import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { defaultAuthorSlug, getAuthor } from "@/lib/authors";
import { absoluteUrl, breadcrumbJsonLd, pageOpenGraph, siteName, brandName } from "@/lib/seo";
import {
  companyAddressFull,
  companyAddressLocality,
  companyAddressRegion,
  companyPostalCode,
  companyStreet,
  factoryAddressFull,
  beadSourcingStatement,
} from "@/lib/product-data";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { DetailRow, DetailRows } from "@/components/catalog/detail-rows";
import { DataTable } from "@/components/site/data-table";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Beside, Closing, LinkPills, PageShell, Points, Section } from "@/components/site/sections";

// Brand glyphs (simple-icons paths) - lucide-react no longer ships brand logos.
const pageTitle = "About Dry Gel World | Silica Gel Manufacturer Since 1983";
const pageDescription =
  "DryGelWorld is a Karachi silica gel manufacturer since 1983, supplying export buyers with industrial desiccants, SDS, COA, and ISO support.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: pageOpenGraph(pageTitle, pageDescription, "/about"),
  alternates: {
    canonical: "/about",
  },
};

const stats = [
  { value: "1983", label: "Manufacturing since" },
  { value: "190+", label: "Export markets (company figure)" },
  { value: "ISO 9001:2015", label: "Certified quality system" },
  { value: "1h", label: "Typical quote reply, PKT business hours" },
];

// Real, unstaged photographs of our own Karachi factory and warehouse - never
// stock, never AI. Each caption/alt describes exactly what the frame shows; the
// bead-stock sacks are honestly labelled as raw stock, not implied as in-house
// bead manufacturing.
const facilityPhotos = [
  {
    src: "/facility/production-floor-sachet-line.webp",
    alt: "Sachet production floor at the DryGelWorld factory in Karachi with sachet-making machines and an operator",
    caption: "Sachet production floor, with an operator at the packing line.",
  },
  {
    src: "/facility/finished-sachet-inventory.webp",
    alt: "Shelves of bagged and labelled finished silica gel sachets in the DryGelWorld store room",
    caption: "Finished sachets, bagged, labelled, and shelved by size.",
  },
  {
    src: "/facility/warehouse-bulk-bags.webp",
    alt: "Store-room shelves stacked with white bulk silica gel bags",
    caption: "Store-room shelves of bagged bulk silica gel.",
  },
  {
    src: "/facility/nonwoven-fabric-rolls.webp",
    alt: "Wall of blue non-woven sachet fabric rolls in the DryGelWorld warehouse",
    caption: "Non-woven sachet fabric stock, feeding the sachet lines.",
  },
  {
    src: "/facility/bulk-stock-made-in-china.webp",
    alt: "Stacked sacks of 2 to 4 mm silica gel bead stock",
    caption: "Bulk silica gel bead stock (2-4 mm), sacked for processing.",
  },
  {
    src: "/facility/warehouse-aisle-rolls-bags.webp",
    alt: "Warehouse aisle lined with blue fabric rolls and white bagged stock",
    caption: "Warehouse aisle, fabric rolls alongside bagged stock.",
  },
];

// Verifiable corporate claims. These are the documented facts; anything
// not in this list is either marketing language or honest scope rather
// than a verifiable claim.
const verifiableClaims = [
  {
    label: "Founded",
    value: "1983",
    note: "DryGelWorld has manufactured industrial silica gel desiccants in Karachi since 1983 (registered legal entity: Kamran Enterprises).",
  },
  {
    label: "Ownership",
    value: "Family-led, second generation",
    note: "A family-led manufacturer and exporter, with the second-generation team currently leading the DryGelWorld export desk.",
  },
  {
    label: "Brand structure",
    value: "Two brands, one manufacturer",
    note: "SilicaGelPK is our Pakistan-facing brand. DryGelWorld is our global export brand, backed by the same manufacturer operating since 1983.",
  },
  {
    label: "Head office",
    value: companyAddressFull,
    note: "Public head office and sales desk in Gulshan-e-Iqbal, Karachi, used for quotes, documentation, and buyer coordination.",
  },
  {
    label: "Manufacturing site",
    value: factoryAddressFull,
    // Was "...converted and packed on-site. Clay, calcium chloride and PPE are
    // sourced." - naming everything sourced except the silica beads, which
    // read as in-house bead production. Owner's brief, 22 Dec 2026.
    note: "Production factory in North Karachi Industrial Area, where silica gel desiccant sachets, packs and strips are filled, sealed and packed on-site. The silica gel beads, clay, calcium chloride and PPE are sourced.",
  },
  {
    label: "What we make and what we source",
    value: "Finished packs made here; beads sourced",
    note: beadSourcingStatement,
  },
  {
    label: "Manufacturer certification",
    value: "ISO 9001:2015",
    note: "Certificate published for download; scope is packaging and supply of silica desiccant (not clay, calcium chloride or PPE).",
  },
  {
    label: "Documentation per shipment",
    value: "SDS · COA · DMF-free statement",
    note: "Published for download and standard across silica gel shipments. Translations available on request (5-10 day turnaround).",
  },
  {
    label: "Export markets",
    value: "190+ countries (company figure)",
    note: "Active export to Middle East, EU, USA, Africa, Asia-Pacific. Country-specific landing pages at /export.",
  },
];

// Honest scope statement - what we DO NOT currently hold. This is the
// E-E-A-T differentiator: B2B buyers trust suppliers who clearly state
// their regulatory scope rather than vague universal compliance claims.
const honestScope = [
  "FDA Drug Master File (DMF), required for direct-contact pharma silica gel",
  "FDA food-contact certification (FCN or GRAS), required for direct food-contact silica gel",
  "EU Regulation 1935/2004 Declaration of Compliance, required for direct food-contact in EU markets",
  "REACH-specific food-contact registration, required for some EU food-contact applications",
  "JEDEC moisture sensitivity classification, required for certain semiconductor packaging",
  "MIL-spec, Halal, or FSSC food-grade certification, required by specific buyer audit programs",
];

const values = [
  {
    title: "Global Reach",
    desc: "Supplying maritime cargo, pharmaceutical packaging, precision electronics, and export cartons with dependable desiccant formats.",
  },
  {
    title: "Technical Discipline",
    desc: "Product conversations stay grounded in adsorption logic, documentation, MOQ planning, and packaging conditions.",
  },
  {
    title: "Procurement Partnership",
    desc: "We help buyers define size, volume, destination, and document requirements before final quote confirmation.",
  },
  {
    title: "Compliance Readiness",
    desc: "ISO 9001:2015, SDS, COA, DMF-free support, and specification language can be prepared for international review. Additional claims require valid proof.",
  },
];

export default function AboutPage() {
  const author = getAuthor(defaultAuthorSlug);

  return (
    <PageShell>
      <PageHero
        scene="aisle"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        title="Built for global buyers who cannot risk moisture damage."
        lead={
          <>
            DryGelWorld has made{" "}
            <Link href="/silica-gel-manufacturer-pakistan">silica gel desiccant packs in Pakistan</Link> since 1983,
            filling and packing sachets and strips at our Karachi factory from sourced silica gel beads, to help buyers
            protect stock, cartons, and container shipments.
          </>
        }
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
          </Link>
          <Link href="/products" className={`${base.button} ${base.ghost}`}>
            See all products
          </Link>
        </div>
      </PageHero>

      <section className={kit.section} aria-label="Company figures">
        <div className={base.wrap}>
          <dl className={`${kit.figures} ${kit.figuresBig}`}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section
        tone="white"
        title="Real photos from our Karachi factory and warehouse."
        intro="Unstaged photographs of our own production floor, sachet lines, and stock rooms, genuine facility imagery, never stock photos or AI renders."
      >
        <ul className={kit.plant}>
          {facilityPhotos.map((photo) => (
            <li key={photo.src}>
              <figure>
                <span className={kit.pictureFrame}>
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 45vw" />
                </span>
                <figcaption className={kit.caption}>{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="A cleaner supply story for serious industrial procurement.">
        <Points wide points={values.map((value) => ({ title: value.title, text: value.desc }))} />
      </Section>

      <Section
        tone="tint"
        title="The factual record buyers can audit before quote stage."
        intro={`International procurement teams need to verify supplier claims. Below is the documented record: founded, certified, address, documentation scope. The list after it is the honest scope of what ${siteName} does NOT currently hold, so buyers in those categories source from specialized suppliers in parallel rather than discover a gap mid-program.`}
      >
        <DataTable
          first="Claim"
          columns={["The record"]}
          rows={verifiableClaims.map((claim) => ({
            label: claim.label,
            values: [
              <span key="value">
                <strong>{claim.value}</strong>
                <small>{claim.note}</small>
              </span>,
            ],
          }))}
        />
      </Section>

      <Beside
        title="Check us yourself"
        text="The certificate, SDS and COA are published. Open them before you write to us."
        primary={{ href: "/documentation", label: "Open the documents" }}
        secondary={{ href: "/contact", label: "Contact the desk" }}
      >
        <DetailRows>
          <DetailRow title="Certifications not currently held" answer="FDA, food-contact, REACH, JEDEC, MIL-spec and Halal">
            <ul className={kit.bullets}>
              {honestScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              These are real procurement categories that require specifically certified suppliers. Buyers in those
              categories should source from manufacturers that already hold the required certificates and treat {siteName}{" "}
              as a parallel option for non-regulated lines.
            </p>
          </DetailRow>
          <DetailRow title="Independent B2B listing" answer="Our supplier page on TradeKey">
            <p>
              Procurement buyers can cross-check {siteName} on an independent trade platform:{" "}
              <a
                href="https://www.tradekey.com/product-free/Silica-Gel-Packets-Desiccant-Sachets-For-Moisture-Protection-12019655.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                our TradeKey supplier listing
              </a>
              .
            </p>
          </DetailRow>
          {author ? (
            <DetailRow title="Editorial accountability" answer="Who writes these pages">
              <p>
                Buyer guides, comparison content, and procurement documentation on this site are edited by the{" "}
                <Link href={`/authors/${author.slug}`}>{author.name}</Link>, the buyer-facing team at DryGelWorld.
                Editorial scope is limited to product, packaging, and export logistics that the desk handles directly.
                Regulatory claims are limited to certifications actually held.
              </p>
            </DetailRow>
          ) : null}
        </DetailRows>
      </Beside>

      <Section
        tone="white"
        title="Follow DryGelWorld"
        intro="Product updates, factory and packaging videos, and export announcements:"
      >
        <LinkPills
          items={[
            { href: "https://www.facebook.com/drygelworld", label: "Facebook" },
            { href: "https://www.instagram.com/drygelworld", label: "Instagram" },
            { href: "https://www.youtube.com/@DryGelWorld", label: "YouTube" },
            { href: "https://www.linkedin.com/company/drygelworld", label: "LinkedIn" },
          ]}
        />
      </Section>

      <Closing
        title="Ready to plan a desiccant supply requirement?"
        text="Share your product format, quantity, destination, and documents needed so the procurement response is clearer from the first message."
        primary={{ href: "/request-a-quote", label: "Start Procurement Request" }}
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
                "@type": "AboutPage",
                "@id": `${absoluteUrl("/about")}#aboutpage`,
                name: `About ${siteName}`,
                description:
                  "DryGelWorld is a Karachi-based maker and exporter of silica gel desiccant sachets, packs and strips, operating since 1983. The silica gel beads are sourced from a bead producer.",
                url: absoluteUrl("/about"),
                inLanguage: "en",
                mainEntity: {
                  "@type": "Organization",
                  "@id": `${absoluteUrl()}#organization`,
                  name: brandName,
                  legalName: "Kamran Enterprises",
                  foundingDate: "1983",
                  url: absoluteUrl(),
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: companyStreet,
                    addressLocality: companyAddressLocality,
                    addressRegion: companyAddressRegion,
                    postalCode: companyPostalCode,
                    addressCountry: "PK",
                  },
                  hasCredential: {
                    "@type": "EducationalOccupationalCredential",
                    name: "ISO 9001:2015",
                    credentialCategory: "Quality Management System Certification",
                  },
                  sameAs: [
                    "https://www.facebook.com/drygelworld",
                    "https://www.instagram.com/drygelworld",
                    "https://www.youtube.com/@DryGelWorld",
                    "https://www.linkedin.com/company/drygelworld",
                    "https://www.daraz.pk/shop/6ttbbzu2/",
                    "https://silicagelpk.com",
                    "https://www.wikidata.org/wiki/Q140185858",
                  ],
                },
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
