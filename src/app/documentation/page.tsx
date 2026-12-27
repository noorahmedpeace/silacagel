import type { Metadata } from "next";
import { Download } from "lucide-react";
import {
  documentGroups,
  documents,
  documentsByType,
  isoCertificate,
} from "@/lib/document-registry";
import { absoluteUrl, brandName, breadcrumbJsonLd } from "@/lib/seo";
import { AdsorptionIsotherm } from "@/components/adsorption-isotherm";
import { whatsappNumber } from "@/lib/product-data";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { FaqLd, Questions } from "@/components/site/questions";
import { Closing, LinkCards, PageShell, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Documentation Center | ISO 9001, SDS & COA | DryGelWorld",
  description:
    "Open and download DryGelWorld's ISO 9001:2015 certificate, silica gel SDS, COA, technical data sheets, and product specifications in one place.",
  alternates: { canonical: "/documentation" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/**
 * Actions for one document.
 *
 * The "ask" link exists because of a measured behaviour, not a hunch: Clarity
 * recorded a UAE buyer spending 46 minutes on the site, downloading the SDS and
 * the COA, and leaving without contacting anyone. Reading a specification IS
 * the buying question - and until now this page answered it with a download and
 * nothing else. The link carries the document's own title into WhatsApp, so the
 * conversation starts with what they were actually reading.
 *
 * z-index is load-bearing: the whole card is the download (the Download
 * anchor's ::after is stretched over it), so this second link has to sit above
 * that overlay or it would be unclickable.
 */
function DocAction({ href, available, title }: { href: string; available: boolean; title: string }) {
  const askHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello, I have a question about this document: ${title}.`,
  )}`;
  return (
    <div className={kit.fileActions}>
      {available ? (
        <a href={href} className={`${base.button} ${base.primary}`} target="_blank" rel="noopener noreferrer">
          <Download size={18} strokeWidth={2.2} aria-hidden="true" />
          Download PDF
        </a>
      ) : (
        <span>PDF on request</span>
      )}
      <a href={askHref} target="_blank" rel="noopener noreferrer" data-analytics="whatsapp_click">
        Ask about this document
      </a>
    </div>
  );
}

/*
 * The published PDFs are the most citable primary sources on this site — an
 * assistant answering "is DryGelWorld ISO certified" or "what is the SDS for
 * their silica gel" wants a document it can point at. Until now they were
 * bare <a href> links with no structured identity, so this page emitted no
 * JSON-LD at all.
 *
 * Each available file becomes a DigitalDocument node: identified, named,
 * typed, and attributed to the Organization node in the root layout via the
 * same #organization @id the Product and Person nodes already reference. Only
 * `available` documents are emitted — describing a file that is not published
 * would advertise a dead source.
 */
const documentNodes = documents
  .filter((doc) => doc.available)
  .map((doc) => ({
    "@type": "DigitalDocument",
    "@id": `${absoluteUrl("/documentation")}#${doc.id}`,
    name: doc.title,
    description: doc.description,
    url: absoluteUrl(doc.fileHref),
    encodingFormat: "application/pdf",
    inLanguage: "en",
    isAccessibleForFree: true,
    publisher: { "@id": `${absoluteUrl()}#organization` },
    about: { "@id": `${absoluteUrl()}#organization` },
  }));

const documentationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${absoluteUrl("/documentation")}#page`,
      name: `Documentation Center | ${brandName}`,
      description:
        "Published ISO 9001:2015 certificate, silica gel SDS and TDS, material COA, DMF-free statement, and product specification sheets.",
      url: absoluteUrl("/documentation"),
      isPartOf: { "@id": `${absoluteUrl()}#website` },
      publisher: { "@id": `${absoluteUrl()}#organization` },
      hasPart: documentNodes.map((node) => ({ "@id": node["@id"] })),
    },
    ...documentNodes,
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Documentation", href: "/documentation" },
    ]),
  ],
};

const docFaqs = [
  {
    question: "Is the ISO 9001:2015 certificate genuine and verifiable?",
    answer:
      "Yes. The certificate number, scope, NACE code, and validity dates are published above so a buyer's compliance team can verify them against the issuing registrar before requesting the file.",
  },
  {
    question: "Can I get a batch-specific COA?",
    answer:
      "Yes. A material COA is shown here; a batch-level Certificate of Analysis matched to your exact order and destination is prepared on request at the RFQ stage.",
  },
  {
    question: "Which compliance claims do you not make?",
    answer:
      "Silica gel is supplied DMF-free with SDS and COA. FDA, food-contact (FSSC 22000), pharma (USP/DMF), REACH-specific, and JEDEC certifications are not held as blanket credentials and are never claimed without valid proof for the exact product and market.",
  },
];

export default function DocumentationPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(documentationJsonLd) }}
      />
      <PageHero
        scene="documents"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Documentation", href: "/documentation" },
        ]}
        title="Verifiable proof, ready to open."
        lead="The certification and technical documents international buyers ask for, in one place. Certificate details are shown in full so your compliance team can verify before requesting the file."
      >
        <div className={heroStyles.actions}>
          <a className={`${base.button} ${base.primary}`} href="#files">
            Open the documents
          </a>
        </div>
      </PageHero>

      <Section
        title={isoCertificate.standard}
        intro={
          <>
            {isoCertificate.scope} {isoCertificate.tradingBrandNote}
          </>
        }
      >
        <div className={`${kit.formCard} ${kit.certificate}`}>
          <dl className={kit.facetList}>
            {[
              ["Awarded to", isoCertificate.awardedTo],
              ["Registered address", isoCertificate.registeredAddress],
              ["Certificate no.", isoCertificate.certificateNumber],
              ["NACE code", isoCertificate.naceCode],
              ["Approved", formatDate(isoCertificate.approvalDate)],
              ["Valid to", formatDate(isoCertificate.expiryDate)],
              ["Registrar", isoCertificate.registrar],
              ["Accreditation", `${isoCertificate.accreditationBody}, Acc. no. ${isoCertificate.verificationAccountNo}`],
              ["Verify at", isoCertificate.verificationUrl],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <DocAction
            href={isoCertificate.fileHref}
            available={isoCertificate.fileAvailable}
            title={`${isoCertificate.standard} certificate`}
          />
        </div>
      </Section>

      <div id="files" className={kit.anchor}>
        {documentGroups.map((group) => {
          const items = documentsByType(group.key).filter((d) => d.id !== "iso-9001");
          if (!items.length) return null;
          return (
            <Section key={group.key} tone="tint" title={group.label} intro={group.blurb}>
              <ul className={kit.files}>
                {items.map((doc) => (
                  <li key={doc.id}>
                    <div>
                      <h3>{doc.title}</h3>
                      <p>{doc.description}</p>
                      <small>
                        {[
                          ...(doc.meta ?? []).map((m) => `${m.label}: ${m.value}`),
                          ...(doc.appliesTo ? [`Applies to: ${doc.appliesTo}`] : []),
                        ].join(". ")}
                      </small>
                    </div>
                    <DocAction href={doc.fileHref} available={doc.available} title={doc.title} />
                  </li>
                ))}
              </ul>
            </Section>
          );
        })}
      </div>

      {/* Technical figure, the RH-vs-capacity data procurement engineers expect. */}
      <Section
        tone="white"
        title="Adsorption performance"
        intro="How much moisture silica gel holds across the relative-humidity range."
      >
        <AdsorptionIsotherm />
      </Section>

      <Section title="Verify us elsewhere" intro="Independent profiles a buyer can cross-check. Real links only.">
        <LinkCards
          items={[
            {
              href: "https://www.tradekey.com/product-free/Silica-Gel-Packets-Desiccant-Sachets-For-Moisture-Protection-12019655.html",
              title: "TradeKey",
              text: "B2B supplier listing",
            },
            { href: "https://www.linkedin.com/company/drygelworld", title: "LinkedIn", text: "Company profile" },
            { href: "https://www.youtube.com/@DryGelWorld", title: "YouTube", text: "Facility & product footage" },
            { href: "https://www.facebook.com/drygelworld", title: "Facebook", text: "Business page" },
            { href: "https://www.instagram.com/drygelworld", title: "Instagram", text: "Product updates" },
          ]}
        />
      </Section>

      <Questions title="Documentation FAQs" faqs={docFaqs} />
      <FaqLd faqs={docFaqs} />

      <Closing
        title="Need a document that isn't listed?"
        text="Batch-specific COAs, destination-market declarations, and private-label approval packs are prepared per order. Tell us the product and market."
        primary={{ href: "/request-a-quote", label: "Request documents" }}
        secondary={{ href: "/certifications", label: "What we hold" }}
      />
    </PageShell>
  );
}
