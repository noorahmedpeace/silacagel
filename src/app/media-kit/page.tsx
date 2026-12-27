import type { Metadata } from "next";
import {
  absoluteUrl,
  brandDomain,
  breadcrumbJsonLd,
  siteName,
  brandName,
} from "@/lib/seo";
import {
  companyAddressFull,
  companyCity,
  companyCountry,
  displayPhone,
  mainEmail,
  phoneHref,
} from "@/lib/product-data";
import { seoImages } from "@/lib/seo-images";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Cards, Closing, LinkCards, PageShell, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: `Press & Media Kit | ${siteName}`,
  description:
    "DryGelWorld press kit with boilerplate, brand assets, fact sheet, certifications, company profile, and press contact for silica gel coverage.",
  alternates: {
    canonical: "/media-kit",
  },
  openGraph: {
    title: `${siteName} Press & Media Kit`,
    description:
      "Boilerplate text, brand assets, fact sheet, leadership and certifications for media coverage of DryGelWorld.",
    url: "/media-kit",
    type: "website",
    images: [
      {
        url: seoImages.defaultOg.src,
        width: seoImages.defaultOg.width,
        height: seoImages.defaultOg.height,
        alt: `${siteName} press kit for a silica gel manufacturer and exporter operating since 1983`,
      },
    ],
  },
};

const factSheet = [
  { label: "Brand", value: "DryGelWorld" },
  { label: "Registered legal entity", value: "Kamran Enterprises" },
  { label: "Founded", value: "1983" },
  { label: "Ownership", value: "Family-led, second generation" },
  { label: "Headquarters", value: `${companyCity}, ${companyCountry}` },
  {
    label: "Full address",
    value: companyAddressFull,
  },
  { label: "Manufacturer certification", value: "ISO 9001:2015" },
  {
    label: "Documentation per shipment",
    value: "Safety Data Sheet (SDS) · Certificate of Analysis (COA) · DMF-free statement",
  },
  { label: "Export markets", value: "Export shipping support available to 190+ countries (company figure)" },
  {
    label: "Product lines",
    value: "Silica gel sachets · container desiccants · dry clay desiccant · industrial PPE (hair nets, beard covers)",
  },
  { label: "Press contact email", value: mainEmail },
  { label: "Direct phone", value: displayPhone },
  { label: "Domain", value: brandDomain },
];

const boilerplate100 =
  "DryGelWorld is a Karachi-based silica gel desiccant manufacturer and exporter operating since 1983. ISO 9001:2015 certified. Supplies industrial silica gel sachets, container desiccants, bulk silica gel beads, dry clay desiccant, and industrial PPE to industrial buyers across the Middle East, Europe, North America, Africa, and Asia-Pacific, with worldwide export support.";

const boilerplate250 =
  "DryGelWorld is a Karachi-based silica gel desiccant manufacturer and exporter operating continuously since 1983. The company packs industrial silica gel in 0.5g-20g sachets and 25g-500g packs, and supplies container desiccant strips for ocean freight and bulk silica gel beads, alongside sourced dry clay desiccant and disposable industrial PPE including bouffant hair nets and beard covers. DryGelWorld is ISO 9001:2015 certified for packaging and supply of silica desiccant, and ships every export consignment with a Safety Data Sheet (SDS), Certificate of Analysis (COA), and DMF-free statement. Serving industrial buyers across the Middle East, Europe, North America, Africa, and Asia-Pacific, with worldwide export support. Press inquiries are handled by the DryGelWorld Export Desk at press@drygelworld.com.";

const honestScope = [
  "FDA Drug Master File (DMF) - required for direct-contact pharmaceutical silica gel.",
  "FDA food-contact certification (FCN or GRAS) - required for direct food-contact silica gel.",
  "EU Regulation 1935/2004 Declaration of Compliance - required for direct food-contact in EU markets.",
  "REACH-specific food-contact registration.",
  "JEDEC moisture-sensitivity classification - required for certain semiconductor packaging.",
  "MIL-spec, Halal, and FSSC food-grade - required by specific buyer audit programs.",
];

const brandAssets = [
  {
    title: "Primary brand logo",
    file: "/drygelworld-logo.svg",
    note: "SVG, transparent background. Use for digital editorial and web embeds.",
  },
  {
    title: "Brand mark (icon only)",
    file: "/drygelworld-mark.svg",
    note: "SVG, transparent background. Use for compact contexts where the wordmark is unnecessary.",
  },
  {
    title: "Favicon / square logo",
    file: "/favicon-192x192.png",
    note: "192×192 PNG with brand colors. Use where SVG is unsupported.",
  },
  {
    title: "Banner / OG image",
    file: "/dry-gel-world-banner.jpg",
    note: "1200×630 banner image. Use for editorial article headers and social embeds.",
  },
  {
    // Real facility photography only (18 Sep 2026). The previous three
    // entries offered AI-generated scenes as "facility photos" - handing a
    // publisher a synthetic factory image invites them to print it as real.
    title: "Manufacturing facility photo",
    file: "/facility/production-floor-sachet-line.webp",
    note: "Karachi production floor - sachet-filling machines with an operator.",
  },
  {
    title: "Warehouse / bulk stock photo",
    file: "/facility/warehouse-bulk-bags.webp",
    note: "Bulk silica gel bags shelved in the Karachi store room.",
  },
  {
    title: "Finished goods photo",
    file: "/facility/finished-sachet-inventory.webp",
    note: "Bagged finished sachet inventory ahead of dispatch.",
  },
];

const leadership = [
  {
    role: "Export Desk",
    name: `${siteName} Export Desk`,
    description:
      "Buyer-facing team at DryGelWorld handling RFQ qualification, format and MOQ sizing, and documentation routing for international buyers. Primary press contact for editorial questions on product, packaging, and export logistics.",
    href: "/authors/dry-gel-world-export-desk",
  },
];

export default function MediaKitPage() {
  return (
    <PageShell>
      <PageHero
        scene="route"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Media Kit", href: "/media-kit" },
        ]}
        title={`Editorial resources for ${siteName}`}
        lead="Boilerplate text, fact sheet, brand assets, leadership, and direct press contact for journalists, editors, and trade publications covering the silica gel desiccant industry or Pakistani export manufacturing."
      >
        <p className={heroStyles.note}>
          Press contact:{" "}
          <a href={`mailto:${mainEmail}?subject=Press%20inquiry%20-%20${encodeURIComponent(siteName)}`}>{mainEmail}</a>
          <br />
          Direct line: <a href={`tel:${phoneHref}`}>{displayPhone}</a>
        </p>
      </PageHero>

      <Section
        title="Fact sheet"
        intro="The documented record: every claim below is verifiable directly with the company. Use these facts as the source layer for editorial coverage."
      >
        <div className={kit.formCard}>
          <dl className={kit.facetList}>
            {factSheet.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        tone="white"
        title="Boilerplate text"
        intro="Pre-cleared text suitable for direct use in editorial copy. Both versions are accurate as of the page update date and use only verifiable claims."
      >
        <Cards
          points={[
            { title: "Short", text: boilerplate100 },
            { title: "Standard", text: boilerplate250 },
          ]}
        />
      </Section>

      <Section
        title="Honest scope disclosure"
        intro={`Editorial accuracy on certifications matters in this industry. The following certifications are not currently held by ${siteName} and should not be claimed in any coverage of the company.`}
      >
        <ul className={kit.bullets}>
          {honestScope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={kit.prose}>
          Coverage focused on industrial-grade silica gel manufacturing, container desiccants for ocean freight, Pakistani
          export manufacturing, or {siteName}&apos;s buyer-side procurement guidance is accurate and welcome. Coverage that
          frames the company as FDA-certified, food-grade-certified, or pharma DMF-certified would be inaccurate.
        </p>
      </Section>

      <Section
        tone="tint"
        title="Brand assets"
        intro="Right-click and save, or contact the press desk for higher-resolution versions where available. All assets are licensed for editorial use; no modification of the logo wordmark is permitted."
      >
        <Cards
          points={brandAssets.map((asset) => ({
            title: asset.title,
            text: (
              <>
                {asset.note}
                <br />
                <a href={asset.file} download>
                  Download the file
                </a>
              </>
            ),
          }))}
        />
      </Section>

      <Section title="Leadership and editorial contacts">
        <LinkCards
          items={leadership.map((person) => ({
            href: person.href,
            title: person.name,
            text: `${person.role}. ${person.description}`,
          }))}
        />
      </Section>

      <Closing
        title="Press inquiries"
        text={`Trade press, packaging publications, and supply-chain editorial: the ${siteName} Export Desk responds to verified press inquiries within 24 hours. For interviews, source verification, or expert quotes on industrial silica gel, container desiccant, or Pakistani export manufacturing, please use the contacts below.`}
        primary={{ href: `mailto:${mainEmail}?subject=Press%20inquiry`, label: "Email press desk" }}
        secondary={{ href: `tel:${phoneHref}`, label: "Phone the desk" }}
      />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${absoluteUrl("/media-kit")}#webpage`,
                name: `${siteName} Press & Media Kit`,
                description:
                  "Press kit for journalists and trade publications covering DryGelWorld.",
                url: absoluteUrl("/media-kit"),
                inLanguage: "en",
                about: {
                  "@type": "Organization",
                  "@id": `${absoluteUrl()}#organization`,
                  name: brandName,
                  legalName: "Kamran Enterprises",
                  foundingDate: "1983",
                  url: absoluteUrl(),
                },
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Media Kit", href: "/media-kit" },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
