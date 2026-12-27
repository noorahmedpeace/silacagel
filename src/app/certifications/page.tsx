import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { absoluteUrl, breadcrumbJsonLd, siteName } from "@/lib/seo";
import {
  displayPhone,
  packSizeRange,
  phoneHref,
  sachetSizeRange,
  stripSizeRange,
  whatsappNumber,
} from "@/lib/product-data";
import { CobaltFreeBand } from "@/components/cobalt-free-band";
import { DetailRow, DetailRows } from "@/components/catalog/detail-rows";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { FaqLd, Questions } from "@/components/site/questions";
import { Beside, Cards, Closing, PageShell, Photos, Points, Section } from "@/components/site/sections";

const certFaqs = [
  {
    question: "What certifications does DryGelWorld hold?",
    answer:
      "DryGelWorld holds an ISO 9001:2015 certified quality management system and supplies silica gel with a DMF-free product statement. SDS and batch COA can accompany orders. Other certifications, including FDA, REACH, Halal, and FSSC 22000, are not blanket credentials and must be confirmed against the buyer's requirement.",
  },
  {
    question: "Are your products REACH and DMF-free compliant?",
    answer:
      "Silica gel is supplied DMF-free with a statement on request, which is important for EU-bound leather and consumer goods. A formal REACH registration is not currently held. For EU/UK shipments, SDS, COA, and the ISO 9001:2015 reference are supplied as standard while REACH expectations are confirmed before commercial terms.",
  },
  {
    question: "Can you provide certificates for export shipments?",
    answer:
      "Yes. Each export order can include the SDS, a batch COA, the ISO 9001:2015 quality reference, and the DMF-free statement. Market-specific certifications are confirmed against your requirement at the RFQ stage.",
  },
];

export const metadata: Metadata = {
  title: "Certifications & Compliance | DryGelWorld",
  description:
    "DryGelWorld certification and document scope: ISO 9001:2015, DMF-free product statement, SDS, COA, and compliance items confirmed before ordering.",
  alternates: {
    canonical: "/certifications",
  },
};

type CredentialRow = {
  name: string;
  status: "held" | "discussed";
  category: string;
  detail: string;
};

const credentials: CredentialRow[] = [
  {
    name: "ISO 9001:2015",
    status: "held",
    category: "Quality Management System",
    detail:
      "Formally certified quality management system covering DryGelWorld's manufacturing operations (certificate issued to the registered legal entity, Kamran Enterprises). Anchor credential for B2B procurement review. Reference available on request.",
  },
  {
    name: "DMF-free Product Statement",
    status: "held",
    category: "Product-level safety claim",
    detail:
      "Silica gel supplied as DMF-free. Critical for EU-bound leather, footwear, and consumer goods shipments (post-2009 EU dimethyl fumarate ban). Statement available on request.",
  },
  {
    name: "FDA Registration / DMF Type III",
    status: "discussed",
    category: "Pharmaceutical compliance",
    detail:
      "Not currently held. Pharma export programs should confirm this requirement with their compliance team before commercial terms.",
  },
  {
    name: "REACH Registration",
    status: "discussed",
    category: "EU chemical compliance",
    detail:
      "Not currently held. EU and UK-bound shipments should confirm the requirement before ordering. SDS, COA, and ISO 9001:2015 reference are supplied as standard.",
  },
  {
    name: "Halal Certification (PNAC / PHA)",
    status: "discussed",
    category: "GCC market compliance",
    detail:
      "Not currently held. Saudi Arabia, UAE, and Qatar procurement programs should confirm whether Halal documentation is required before commercial terms.",
  },
  {
    name: "FSSC 22000",
    status: "discussed",
    category: "Food packaging compliance",
    detail:
      "Not currently held. Food-grade applications should confirm the required formal coverage at RFQ stage.",
  },
  {
    name: "USP / Pharma GMP",
    status: "discussed",
    category: "Pharmaceutical manufacturing",
    detail:
      "Not currently held. Regulated pharmaceutical packaging programs should confirm this requirement before commercial terms.",
  },
  {
    name: "MIL-D-3464",
    status: "discussed",
    category: "Military / defense desiccant",
    detail:
      "Not currently held. Defense or government export programs should confirm the required specification before ordering.",
  },
  {
    name: "JEDEC J-STD-033",
    status: "discussed",
    category: "Electronics MSL compliance",
    detail:
      "Not currently held. Moisture-sensitive electronics packaging programs should confirm the required standard at RFQ stage.",
  },
  {
    name: "EN 14126 / EN ISO 13688",
    status: "discussed",
    category: "EU PPE compliance",
    detail:
      "Not currently held. EU-bound hair net and beard cover programs should confirm their PPE documentation requirements before commercial terms.",
  },
  {
    name: "DIN 55473",
    status: "discussed",
    category: "Desiccant unit-sizing standard (Germany)",
    detail:
      "Not a certification DryGelWorld holds - it's a sizing/unit-of-adsorption standard, not a manufacturer credential. Buyers specifying container loads by DIN 55473 units should confirm calculation basis at RFQ stage.",
  },
  {
    name: "AFNOR NF H00321",
    status: "discussed",
    category: "Desiccant packaging standard (France)",
    detail:
      "Not currently held. France-bound export programs specifying desiccant packaging to this standard should confirm requirements before commercial terms.",
  },
];

const productSpecs = [
  { label: "Material", value: "Amorphous silicon dioxide (SiO₂)" },
  { label: "Moisture adsorption", value: "Up to 1/3 of own weight in water vapor" },
  { label: "Efficiency vs clay desiccant", value: "~35% higher adsorption per gram" },
  { label: "Regeneration temperature", value: "150°C (max 250°C)" },
  { label: "Safety profile", value: "Non-toxic, non-flammable, DMF-free" },
  { label: "Chemical inertness", value: "Resistant to corrosion except strong alkalis and hydrofluoric acid" },
];

const operationalCredentials = [
  { value: "1983", label: "Founded", note: "40+ years of Karachi silica gel manufacturing heritage" },
  { value: "10M+", label: "Sachets distributed", note: "Self-reported by operating company across 40+ years" },
  { value: "40+", label: "SKU formats", note: `Sachets ${sachetSizeRange} + packs ${packSizeRange} + cargo strips ${stripSizeRange} + dry clay + PPE` },
];

const documentTypes = [
  {
    name: "SDS",
    fullName: "Safety Data Sheet",
    purpose: "Handling, storage, hazard communication. Confirms non-toxic, non-flammable, DMF-free product.",
    when: "Required by OSHA (US), REACH/CLP (EU), Health Canada, AS/NZS, and the GHS framework internationally.",
  },
  {
    name: "COA",
    fullName: "Certificate of Analysis",
    purpose: "Batch-level confirmation of spec compliance, including adsorption capacity, moisture content, and bead size.",
    when: "Required for audited packaging programs, regulated customers, and high-value export contracts.",
  },
  {
    name: "ISO 9001:2015",
    fullName: "Quality Management System Reference",
    purpose: "Anchor manufacturer credibility. Documented process controls, supplier evaluation, continuous improvement.",
    when: "Required by most B2B buyers as a baseline before commercial terms.",
  },
  {
    name: "DMF-free Statement",
    fullName: "Product-level Safety Claim",
    purpose: "Confirms no dimethyl fumarate in the silica gel product. Critical for EU-bound leather and consumer goods.",
    when: "Non-negotiable for EU markets post-2009 DMF ban; recommended for all consumer-goods packaging programs.",
  },
];

export default function CertificationsPage() {
  return (
    <PageShell>
      <PageHero
        scene="post-silica-gel-sds-coa-requirements-for-buyers"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Certifications", href: "/certifications" },
        ]}
        title="What DryGelWorld holds and what needs buyer confirmation."
        lead="Honest framing matters in regulated B2B export. Below: the certifications formally held, the product-level safety claims supported, and the frameworks we confirm with each buyer rather than claim as blanket credentials."
      >
        <div className={heroStyles.actions}>
          <Link href="/documentation" className={`${base.button} ${base.primary}`}>
            Open the documents
          </Link>
          <Link href="/request-a-quote" className={`${base.button} ${base.ghost}`}>
            Request a quote
          </Link>
        </div>
      </PageHero>

      <Section
        title="Held credentials"
        intro="The two formal credentials that anchor every B2B procurement conversation."
      >
        <Cards
          points={[
            {
              title: "ISO 9001:2015",
              text: "Formally certified quality management system covering DryGelWorld's manufacturing operations. The ISO 9001:2015 certificate is issued to the registered legal entity, Kamran Enterprises. Documented process controls, customer-feedback handling, supplier evaluation, and continuous-improvement program. Reference available on request for procurement-team review.",
            },
            {
              title: "DMF-free Product Statement",
              text: "Silica gel supplied as DMF (dimethyl fumarate)-free. DMF was banned in EU leather products in 2009 following consumer health incidents. The DMF-free statement is non-negotiable for EU-bound leather, footwear, and consumer goods shipments. DryGelWorld supplies this statement on request at RFQ stage.",
            },
          ]}
        />
      </Section>

      <Beside
        title="Tell us your market."
        text="Send your destination market and we'll confirm what document set fits your program."
        primary={{ href: "/request-a-quote", label: "Request Document Set" }}
        secondary={{ href: "/documentation", label: "Open the documents" }}
      >
        <DetailRows>
          <DetailRow title="Documents available on request" answer="SDS, COA, ISO 9001:2015 and the DMF-free statement">
            <p>The standard documentation pack DryGelWorld supplies for B2B export and regulated buyers.</p>
            <div className={kit.blocks}>
              {documentTypes.map((doc) => (
                <div key={doc.name}>
                  <h3>{doc.fullName}</h3>
                  <p>
                    <b>{doc.name}.</b> {doc.purpose}
                  </p>
                  <p>{doc.when}</p>
                </div>
              ))}
            </div>
          </DetailRow>
          <DetailRow
            title="Compliance items to confirm before ordering"
            answer="FDA, REACH, Halal, FSSC 22000 and others: not held, confirmed per buyer"
          >
            <p>
              These compliance frameworks are routinely raised by destination-market buyers. DryGelWorld does{" "}
              <strong>not</strong> currently hold formal stamps for any of them. The honest framing is: confirm your
              specific compliance program at RFQ stage so the supplier and your compliance team can align{" "}
              <em>before</em> commercial terms. That avoids shipment-rejection surprises at customs.
            </p>
            <div className={kit.blocks}>
              {credentials
                .filter((cred) => cred.status === "discussed")
                .map((cred) => (
                  <div key={cred.name}>
                    <h3>{cred.name}</h3>
                    <p>{cred.detail}</p>
                  </div>
                ))}
            </div>
          </DetailRow>
          <DetailRow
            title="Product-level technical specifications"
            answer="Material data used for sizing, documentation, and compliance review"
          >
            <dl className={kit.facetList}>
              {productSpecs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </DetailRow>
        </DetailRows>
      </Beside>

      <Section
        tone="white"
        title="Manufacturing & operations"
        intro="Karachi manufacturing facility, finished-goods staging, and global logistics handover: the operational backbone behind the certifications above."
      >
        <Photos
          items={[
            {
              src: "/facility/production-floor-sachet-line.webp",
              alt: "Production floor at the DryGelWorld facility in Karachi: sachet-filling machines with an operator at work",
              title: "Production line",
              text: "The Karachi production floor: sachet-making machines and the operators who run them.",
            },
            {
              src: "/facility/warehouse-bulk-bags.webp",
              alt: "Shelved white silica gel bulk bags in the DryGelWorld store room in Karachi",
              title: "Bulk stock",
              text: "Bulk silica gel bags shelved in the store room, ready for weighing and dispatch.",
            },
            {
              src: "/facility/finished-sachet-inventory.webp",
              alt: "Shelves of bagged finished silica gel sachets in the DryGelWorld finished-goods store",
              title: "Product range",
              text: "Finished sachet inventory, bagged and shelved ahead of dispatch.",
            },
          ]}
        />
      </Section>

      <Section
        title="Operating-company heritage"
        intro="Verifiable scale signals from 40+ years of Karachi silica gel manufacturing."
      >
        <Points
          wide
          points={operationalCredentials.map((item) => ({
            title: `${item.label}: ${item.value}`,
            text: item.note,
          }))}
        />
      </Section>

      <CobaltFreeBand />

      <Questions title="Certification & compliance FAQs" faqs={certFaqs} />
      <FaqLd faqs={certFaqs} />

      <Closing
        title="Request documents"
        text="Send your destination market, product format, and any specific compliance frameworks your end-customer requires. The team will confirm what documents are available and which market-specific compliance items need buyer-supplier alignment before commercial terms."
        primary={{ href: "/request-a-quote", label: "Request Document Set" }}
        secondary={{
          href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hello, I need SDS / COA / ISO 9001:2015 / DMF-free documentation for a Dry Gel World silica gel procurement inquiry.",
          )}`,
          label: "WhatsApp Documents Desk",
        }}
        links={[{ href: `tel:${phoneHref}`, label: `Call ${displayPhone}` }]}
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
                name: "Certifications & Compliance | DryGelWorld",
                url: absoluteUrl("/certifications"),
                description:
                  "Certifications and compliance documentation for DryGelWorld silica gel desiccants, including ISO 9001:2015, DMF-free statement, SDS, COA, and buyer-specific compliance review.",
                publisher: {
                  "@type": "Organization",
                  name: siteName,
                  url: absoluteUrl(),
                },
                hasPart: credentials
                  .filter((cred) => cred.status === "held")
                  .map((cred) => ({
                    "@type": "EducationalOccupationalCredential",
                    name: cred.name,
                    credentialCategory: cred.category,
                    description: cred.detail,
                  })),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Certifications", href: "/certifications" },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
