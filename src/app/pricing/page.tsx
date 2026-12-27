import type { Metadata } from "next";
import { breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import Link from "next/link";
import { looseBeadPricesPkr, moqShort, priceGroups, usdBandRange, whatsappNumber } from "@/lib/product-data";
import { EvidencePack } from "@/components/evidence-pack";
import type { Faq } from "@/components/faq-block";
import { formatPkr } from "@/lib/pakistan-price-table";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { DataTable } from "@/components/site/data-table";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { FaqLd, Questions } from "@/components/site/questions";
import { Heading, PageShell, Section } from "@/components/site/sections";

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
  { code: "FOB Karachi", note: "How every international order is quoted, in USD." },
  { code: "Included", note: "The goods, export packing, transport to Karachi Port and Pakistan export clearance." },
  { code: "Your forwarder", note: "Sea or air freight, insurance, import duty and clearance at your port." },
  { code: "Inside Pakistan", note: "Quoted in PKR, with factory pickup or road delivery." },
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
      "Format is the biggest driver: sachet, container strip, or loose bulk. After that come packaging (paper bag, drum, jumbo bag), certification and documentation scope, volume commitment, payment terms, and your order terms. Raw material cost varies less than 15% between reputable manufacturers, so most of the difference you see in quotes comes from these commercial factors, which is why this page shows ranges instead of fixed prices.",
  },
];

const whatsappMessage = encodeURIComponent(
  [
    "Hello, I'm requesting a Dry Gel World silica gel export quote.",
    "Format / size:",
    "Quantity:",
    "Destination country:",
    "Terms: FOB Karachi",
  ].join("\n"),
);

export default function PricingPage() {
  return (
    <PageShell>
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
      <PageHero
        size="slim"
        scene="range"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Pricing", href: "/pricing" },
        ]}
        title="Silica gel prices, wholesale rates, and export quotations."
        lead={
          <>
            Pakistan buyers can use the published PKR reference prices below for budgeting, or start from the{" "}
            <Link href="/silica-gel-manufacturer-pakistan">Pakistan silica gel manufacturer page</Link>. Export buyers
            can use the USD ranges, then request a firm quote.
          </>
        }
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request Export Quote
          </Link>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${base.button} ${base.ghost}`}
          >
            Quote on WhatsApp
          </a>
        </div>
        <p className={heroStyles.note}>
          Not sure how much you need? <Link href="/tools/container-desiccant-calculator">Open the calculator</Link>
        </p>
      </PageHero>

      {priceGroups.map((group) => {
        const perKg = group.title === "Bulk & Strip";
        const id = `pricing-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

        return (
          <Section
            key={group.title}
            id={id}
            title={group.title}
            intro={
              <>
                {group.note} <strong>MOQ:</strong> {groupMoq[group.title] ?? "Confirmed at quote stage"}
              </>
            }
          >
            <DataTable
              first="Size / format"
              columns={[
                "Net fill",
                "Pakistan reference price",
                "Indicative USD per piece",
                perKg ? "Indicative USD per kg" : "Indicative USD per 1,000 pcs",
              ]}
              rows={[
                ...group.items.map((item) => ({
                  label: item.label,
                  values: [
                    item.grams >= 1000 ? `${item.grams / 1000} kg` : `${item.grams} g`,
                    // Same figure re-expressed, so "per kg" and "per 1,000"
                    // searchers find the unit they asked for.
                    <span key="pkr">
                      <strong>{fmtPkr(item.unitPrice)}</strong>
                      <small>
                        {item.grams >= 25
                          ? `${fmtPkr(Math.round((item.unitPrice / item.grams) * 1000))} per kg`
                          : `${fmtPkr(item.unitPrice * 1000)} per 1,000`}
                      </small>
                    </span>,
                    usdRange(item.exportUsd),
                    perKg ? usdRange(item.exportUsd / (item.grams / 1000)) : usdRange(item.exportUsd * 1000),
                  ],
                })),
                ...(perKg
                  ? [
                      {
                        label: "Loose beads, 2-4 mm (per kg)",
                        values: [
                          "Sold by weight, from 1 kg",
                          // Owner approved publishing these on 22 Dec 2026; Pakistan only.
                          <span key="pkr">
                            {looseBeadPricesPkr.map((bead) => (
                              <small key={bead.grade}>
                                {bead.grade === "white" ? "White" : "Blue indicating"} {fmtPkr(bead.pkrPerKg)} per kg
                              </small>
                            ))}
                          </span>,
                          "Quoted in USD by tonnage",
                          <span key="usd">
                            Export: typically 1 to 5 metric tons per shipment, below packed format per kg rates.{" "}
                            <Link href="/request-a-quote">Request a bulk quote</Link>.
                          </span>,
                        ],
                      },
                    ]
                  : []),
              ]}
            />
          </Section>
        );
      })}

      <Section
        id="pricing-terms"
        tone="white"
        title="Quoting basis & Incoterms"
        intro={
          <>
            Every range above is an ex-factory USD reference. International quotes are FOB Karachi; your landed cost also
            includes the freight and duty your forwarder arranges. Buying loose beads by weight? See <Link href="/silica-gel-per-kg">silica gel per kg</Link> for
            bag sizes, PKR quotes, and how the per-kg rate is built.
          </>
        }
      >
        <dl className={kit.terms4}>
          {incoterms.map((term) => (
            <div key={term.code}>
              <dt>{term.code}</dt>
              <dd>{term.note}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Procurement screens a supplier on the paperwork before it argues about
          price, so the pack is published here rather than promised. EvidencePack
          filters on `available`, so it can never render a dead link. */}
      <section className={kit.quote} aria-label="Pricing disclaimer">
        <div className={base.wrap}>
          <div>
            <Heading text="Prices are indicative." />
            <p>
              The ranges on this page are reference bands in USD around our published export rates, not a binding offer.
              Final pricing is confirmed by written quote against your exact format, quantity, packaging, and documentation,
              and holds for the validity window stated on the quote.
            </p>
            <div className={heroStyles.actions}>
              <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
                Request exact pricing
              </Link>
            </div>
          </div>
          <EvidencePack className={kit.docs} />
        </div>
      </section>

      <Questions
        title="Silica gel pricing questions"
        intro="Straight answers to the pricing questions buyers ask before sending an RFQ."
        faqs={pricingFaqs}
      />
      <FaqLd faqs={pricingFaqs} />
    </PageShell>
  );
}
