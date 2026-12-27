import type { Metadata } from "next";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import Link from "next/link";
import { CobaltFreeBand } from "@/components/cobalt-free-band";
import { contactEmailChannels, createMailtoHref } from "@/lib/product-data";
import { exportHreflangAlternates, exportMarkets } from "./markets";
import base from "@/components/catalog/base.module.css";
import { flagFor } from "@/lib/flags";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { FaqLd, Questions } from "@/components/site/questions";
import { LinkCards, PageShell, Points, Section } from "@/components/site/sections";

// Retitled 27 Nov 2026 as the country hub. "Silica gel exporter" now has its
// own page (/silica-gel-exporter), and two pages titled for the same query
// split it; this one keeps the per-country job it actually does.
const pageTitle = "Silica Gel Export Markets | Ports & Customs by Country";
const pageDescription =
  "Silica gel export pages by country: ports, HS code and customs notes, sea transit from Karachi, and FOB Karachi quotes for sachets, beads and strips.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: pageOpenGraph(pageTitle, pageDescription, "/export"),
  alternates: {
    canonical: "/export",
    // This page is the cluster's x-default, and it previously published no
    // alternates at all - so the page every market pointed to never pointed
    // back. Google requires reciprocity from every member, including this one,
    // and a non-reciprocal cluster is discarded whole.
    languages: exportHreflangAlternates(),
  },
};

const exportBlocks = [
  {
    label: "01",
    title: "FOB Karachi quotes",
    text: "Share destination port, quantity, packaging format, and urgency so the export desk can align the commercial route before final pricing.",
  },
  {
    label: "02",
    title: "Documents before dispatch",
    text: "Every shipment ships with ISO 9001:2015, SDS, COA, and a DMF-free statement. We do not hold FDA, REACH, Halal, or GMP certification; any region-specific compliance is a buyer-led discussion handled before terms.",
  },
  {
    label: "03",
    title: "Bulk and recurring supply",
    text: "Build repeat orders around sachet size, carton quantity, distributor labeling, and monthly or quarterly procurement cycles.",
  },
];

const exportDeskChannels = contactEmailChannels.filter((channel) =>
  ["export", "sales", "support"].includes(channel.id),
);

const exportFaqs: { question: string; answer: string }[] = [
  {
    question: "Does DryGelWorld export silica gel worldwide?",
    answer:
      "DryGelWorld quotes international B2B shipments for silica gel packets, bulk beads, private-label sachets, and container desiccant strips. Route availability and destination requirements are confirmed with each RFQ.",
  },
  {
    question: "Which Incoterms are available for silica gel exports?",
    answer:
      "International orders are quoted FOB Karachi. The price covers the goods, export packing, transport to the port and export clearance; your forwarder arranges the freight and insurance.",
  },
  {
    question: "What information is required for an export quotation?",
    answer:
      "Send product format, size, quantity, destination city or port, preferred Incoterm, required documents, labeling needs, and expected repeat schedule.",
  },
  {
    question: "Can distributors request wholesale or private-label supply?",
    answer:
      "Yes. Distributors can request wholesale cartons, recurring supply, buyer-specific carton labels, and private-label sachets subject to specification, artwork, and MOQ approval.",
  },
];

export default function ExportPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Export", href: "/export" },
            ]),
          ),
        }}
      />
      <PageHero
        scene="port"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Export", href: "/export" },
        ]}
        title="Silica gel export, country by country."
        lead={
          <>
            Ports, customs notes and transit times for each market. The terms that apply everywhere (USD prices,
            samples, payment and documents) are on the{" "}
            <Link href="/silica-gel-exporter">silica gel exporter page</Link>.
          </>
        }
      >
        <div className={heroStyles.actions}>
          <Link className={`${base.button} ${base.primary}`} href="/request-a-quote">
            Request Export Quote
          </Link>
        </div>
      </PageHero>

      <Section
        title="Export landing pages by buyer market."
        intro="Each page covers one import route: its ports, customs notes, documents and how to ask for a quote."
      >
        <LinkCards
          items={exportMarkets.map((market) => ({
            href: `/export/${market.slug}`,
            title: market.country,
            text: market.title,
            picture: flagFor(market.slug),
          }))}
        />
      </Section>

      <Section
        tone="white"
        title="What international buyers should send with an RFQ."
        intro="The fastest quotes include product type, size, quantity, destination, Incoterms, documentation requirements, and private-label expectations."
      >
        <Points wide points={exportBlocks} />
      </Section>

      <Section
        title="Route international inquiries to the right desk."
        intro="Use the export desk for overseas buying, the sales desk for price and MOQ, and support for order or document follow-up after dispatch."
      >
        <LinkCards
          items={exportDeskChannels.map((channel) => ({
            href: createMailtoHref(channel.email, channel.defaultSubject),
            title: channel.email,
            text: channel.purpose,
          }))}
        />
      </Section>

      <CobaltFreeBand />

      <Questions title="Silica gel export questions" faqs={exportFaqs} />
      <FaqLd faqs={exportFaqs} />
    </PageShell>
  );
}
