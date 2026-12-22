import type { Metadata } from "next";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import Link from "next/link";
import { looseBeadPricesPkr, moqShort, priceGroups, usdBandRange, whatsappNumber } from "@/lib/product-data";
import { EvidencePack } from "@/components/evidence-pack";
import { FaqBlock, type Faq } from "@/components/faq-block";
import { formatPkr } from "@/lib/pakistan-price-table";
import styles from "./pricing.module.css";

// 22 Dec 2026 SEO audit: this page ranks for "silica gel price per kg in
// pakistan" (position ~8) and "silica gel price per ton", but printed no
// per-kg rupee figure and its title did not say "price list". Both fixed.
const pageTitle = "Silica Gel Price List: PKR & USD per Piece, 1,000 & kg";
const pageDescription =
  "Silica gel price list: PKR per piece for Pakistan, USD bands for export, per 1,000 sachets and per kg of gel. No minimum order; firm quote on request.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: pageOpenGraph(pageTitle, pageDescription, "/pricing"),
  alternates: {
    canonical: "/pricing",
  },
};

// The indicative USD band (0.9-1.3 x the export reference) lives in
// product-data.ts as usdBandRange, so this table and the landing pages that
// quote the same items always print the same figures.

// Confirmed by the owner, 4 Sep 2026: there is no minimum order on any format.
// This used to read "Low MOQ … confirmed at quote" here and "from 100 kg or
// 100,000 sachets" on the export pages, which is the contradiction a
// procurement manager notices first.
const groupMoq: Record<string, string> = {
  "Small Sizes": moqShort + "; trial and sample quantities supplied",
  "Paper Sachet": moqShort + "; the rate scales with monthly or container volume",
  "Bulk & Strip": moqShort + "; carton and pallet multiples quoted per size",
};

const fmtPkr = formatPkr;

const usdRange = usdBandRange;

const incoterms = [
  { code: "EXW", note: "Factory-gate Karachi price; buyer arranges all logistics." },
  { code: "FOB Karachi", note: "Cleanest basis for first-time importers; goods loaded at Karachi port." },
  { code: "CIF", note: "Includes supplier-arranged ocean freight and insurance to your port." },
  { code: "DAP", note: "Delivered to destination port / named place; quoted per route." },
];

const pricingFaqs: Faq[] = [
  {
    question: "How much does silica gel cost per kg in bulk?",
    answer:
      "On our published export list, 1 kg container strips work out to roughly $3.80 to $5.50 per kg, and the 2 kg to 5 kg strips fall in a similar per kg band. Loose bulk silica gel beads are quoted by metric ton with no minimum order, and cost less per kg than packed formats. The exact rate depends on quantity, packaging, and Incoterm, so request a quote for a firm number.",
  },
  {
    question: "What is the minimum order quantity (MOQ)?",
    // Owner-confirmed 4 Sep 2026: no minimum on any standard format.
    answer:
      "There is no minimum order quantity on any standard format - trial and sample quantities are supplied, and pricing scales with monthly or container volume. Printed private-label sachets are the only exception, because a print run has a practical minimum. Loose bulk beads are quoted by metric ton at rates below packed formats.",
  },
  {
    question: "Do you offer OEM / private label pricing?",
    answer:
      "Yes, DryGelWorld supplies OEM and private label silica gel sachets with buyer branded printing. Private label runs usually make sense above a few thousand cartons per design and add 5 to 10 days for plate setup and artwork approval. Printed format pricing is quoted per artwork, size, and volume on top of the indicative ranges on this page.",
  },
  {
    question: "What affects silica gel pricing?",
    answer:
      "Format is the biggest driver: sachet, container strip, or loose bulk. After that come packaging (paper bag, drum, jumbo bag), certification and documentation scope, volume commitment, payment terms, and the shipping Incoterm such as EXW, FOB, CIF, or DAP. Raw material cost varies less than 15% between reputable manufacturers, so most of the difference you see in quotes comes from these commercial factors, which is why this page shows ranges instead of fixed prices.",
  },
];

const whatsappMessage = encodeURIComponent(
  [
    "Hello, I'm requesting a Dry Gel World silica gel export quote.",
    "Format / size:",
    "Quantity:",
    "Destination country:",
    "Preferred Incoterm (EXW / FOB / CIF / DAP):",
  ].join("\n"),
);

export default function PricingPage() {
  return (
    <main className={styles.page}>
      {/* Hub pages carried no BreadcrumbList while every leaf page under them
          did - the site told Google the tree everywhere except at the branch. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Pricing", href: "/pricing" },
            ]),
          ),
        }}
      />
      <section className={styles.hero}>
        <span className={styles.kicker}>Indicative Export Pricing</span>
        <h1>Silica gel prices, wholesale rates, and export quotations.</h1>
          <p>
          Pakistan buyers can use the published PKR reference prices below for
          budgeting, or start from the{" "}
          <Link href="/silica-gel-manufacturer-pakistan">Pakistan silica gel manufacturer page</Link>{" "}
          for local supply, pickup, and delivery detail. Export buyers can use the USD ranges, then
          request a firm quote based on quantity, packaging, destination, and Incoterm.
        </p>
        <div className={styles.heroActions}>
          <Link href="/request-a-quote" className={styles.primaryBtn}>Request Export Quote</Link>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            Quote on WhatsApp
          </a>
          <Link href="/tools/container-desiccant-calculator" className={styles.secondaryBtn}>
            Open the calculator
          </Link>
        </div>
      </section>

      {priceGroups.map((group) => {
        const perKg = group.title === "Bulk & Strip";
        const headingId = `pricing-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

        return (
          <section className={styles.tableSection} key={group.title} aria-labelledby={headingId}>
            <div className={styles.sectionHead}>
              <h2 id={headingId}>{group.title}</h2>
              <p>{group.note}</p>
              <p className={styles.moqLine}>
                <strong>MOQ:</strong> {groupMoq[group.title] ?? "Confirmed at quote stage"}
              </p>
            </div>
            <div className={styles.tableWrap} tabIndex={0} role="group" aria-label="Specification table, scrollable">
              <table className={styles.priceTable}>
                <thead>
                  <tr>
                    <th scope="col">Size / format</th>
                    <th scope="col">Net fill</th>
                    <th scope="col">Pakistan reference price</th>
                    <th scope="col">Indicative USD per piece</th>
                    <th scope="col">{perKg ? "Indicative USD per kg" : "Indicative USD per 1,000 pcs"}</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={`${group.title}-${item.label}`}>
                      <th scope="row">{item.label}</th>
                      <td>{item.grams >= 1000 ? `${item.grams / 1000} kg` : `${item.grams} g`}</td>
                      <td>
                        {fmtPkr(item.unitPrice)}
                        {/* Same figure re-expressed, so "per kg" and "per
                            1,000" searchers find the unit they asked for. */}
                        <span className={styles.unitNote}>
                          {item.grams >= 25
                            ? `${fmtPkr(Math.round((item.unitPrice / item.grams) * 1000))} per kg`
                            : `${fmtPkr(item.unitPrice * 1000)} per 1,000`}
                        </span>
                      </td>
                      <td>{usdRange(item.exportUsd)}</td>
                      <td>
                        {perKg
                          ? usdRange(item.exportUsd / (item.grams / 1000))
                          : usdRange(item.exportUsd * 1000)}
                      </td>
                    </tr>
                  ))}
                  {perKg ? (
                    <tr>
                      <th scope="row">Loose beads, 2-4 mm (per kg)</th>
                      <td>Sold by weight, from 1 kg</td>
                      <td>
                        {/* Owner approved publishing these on 22 Dec 2026; Pakistan only. */}
                        {looseBeadPricesPkr.map((bead) => (
                          <span key={bead.grade} className={styles.unitNote}>
                            {bead.grade === "white" ? "White" : "Blue indicating"} {fmtPkr(bead.pkrPerKg)} per kg
                          </span>
                        ))}
                      </td>
                      <td colSpan={2}>
                        Export: quoted in USD by tonnage, typically 1 to 5 metric tons per shipment,
                        below packed format per kg rates. <Link href="/request-a-quote">Request a bulk quote</Link>.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <section className={styles.termsSection} aria-labelledby="pricing-terms">
        <div className={styles.sectionHead}>
          <h2 id="pricing-terms">Quoting basis &amp; Incoterms</h2>
          <p>
            Every range above is an ex-factory USD reference. Your landed cost
            depends on the Incoterm you choose at quote stage. Buying loose beads by
            weight? See <Link href="/silica-gel-per-kg">silica gel per kg</Link> for
            bag sizes, PKR quotes, and how the per-kg rate is built.
          </p>
        </div>
        <dl className={styles.incotermList}>
          {incoterms.map((term) => (
            <div className={styles.incotermItem} key={term.code}>
              <dt>{term.code}</dt>
              <dd>{term.note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.disclaimer} aria-label="Pricing disclaimer">
        <p>
          <strong>Prices are indicative.</strong> The ranges on this page are
          reference bands in USD around our published export rates, not a binding
          offer. Final pricing is confirmed by written quote against your exact
          format, quantity, packaging, documentation, and Incoterm, and holds for
          the validity window stated on the quote.
        </p>
        <Link href="/request-a-quote" className={styles.primaryBtn}>Request exact pricing</Link>

        {/* This page names SDS, COA and the ISO certificate but carried no way
            to open them. Procurement screens a supplier on the paperwork before
            it argues about price, so the pack is published here rather than
            promised. EvidencePack filters on `available`, so a document without
            an uploaded file can never render as a dead link. */}
        <EvidencePack className={styles.evidence} />
      </section>

      <FaqBlock
        title="Silica gel pricing questions"
        intro="Straight answers to the pricing questions buyers ask before sending an RFQ."
        faqs={pricingFaqs}
      />
    </main>
  );
}
