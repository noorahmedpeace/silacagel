import type { Metadata } from "next";
import { Suspense } from "react";
import { RfqForm } from "@/components/rfq-form";
import { RfqFormFromQuery } from "@/components/rfq-form-prefill";
import { absoluteUrl, brandName, breadcrumbJsonLd, pageOpenGraph } from "@/lib/seo";
import kit from "@/components/site/kit.module.css";
import { PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { PageShell, Points, Section } from "@/components/site/sections";

const pageTitle = "Request a Quote | Silica Gel & Desiccant Pricing";
const pageDescription =
  "Request an export quotation for silica gel sachets, bulk beads, container desiccants, and clay desiccant. Most RFQs answered within 1 hour (Karachi hours).";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: pageOpenGraph(pageTitle, pageDescription, "/request-a-quote"),
  alternates: { canonical: "/request-a-quote" },
};

const faqs = [
  {
    q: "How fast will I receive my quotation?",
    a: "Most RFQs are answered within 1 hour during Karachi business hours (PKT), and same day otherwise, with pricing, lead time, and shipping options for your destination. There is no minimum order quantity, and sample material is free (200-300 g, courier charged to the buyer).",
  },
  {
    q: "What information makes a quote faster?",
    a: "Product format, quantity, destination country and port, packaging preference, and whether the order is one-time or recurring. Attach specs if you have them.",
  },
  {
    q: "Which trade terms do you quote?",
    a: "FOB Karachi for every international order. We deliver the goods to Karachi Port cleared for export, and your forwarder arranges the freight and insurance. Every shipment includes SDS, COA, and a DMF-free statement on request, backed by an ISO 9001:2015 quality system for silica desiccant.",
  },
];

export default function RequestQuotePage() {
  // Prefill from the calculator's query string happens inside
  // RfqFormFromQuery on the client - reading searchParams here made the
  // whole route dynamic and put a serverless round-trip in front of the
  // conversion page (see rfq-form-prefill.tsx).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Request a Quote | DryGelWorld",
        description:
          "Submit a quotation request for industrial silica gel and desiccant supply, factory-direct from Karachi, Pakistan.",
        url: absoluteUrl("/request-a-quote"),
        isPartOf: {
          "@type": "WebSite",
          "@id": `${absoluteUrl()}#website`,
          name: brandName,
          url: absoluteUrl(),
        },
        about: { "@type": "Organization", "@id": `${absoluteUrl()}#organization`, name: brandName },
      },
      breadcrumbJsonLd([
        { name: "Home", href: "/" },
        { name: "Request a Quote", href: "/request-a-quote" },
      ]),
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        size="slim"
        scene="post-silica-gel-export-documentation-coo-coa-packing-list"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Request a Quote", href: "/request-a-quote" },
        ]}
        title="Request a quotation."
        lead="Product, quantity and destination are enough to start. Most requests are answered within 1 hour in Karachi business hours (PKT), same day otherwise."
      />

      <Section>
        <p className={kit.person}>
          {/* A face beside a form measurably lifts B2B submissions. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/authors/noor-ahmed-khan.jpg" alt="" width={52} height={52} loading="lazy" />
          <span>
            Your quote is prepared by <strong>Noor Ahmed Khan</strong>, Owner &amp; Managing Director, factory export
            desk, Karachi.
          </span>
        </p>
        <Suspense fallback={<RfqForm />}>
          <RfqFormFromQuery />
        </Suspense>
      </Section>

      <Section tone="white" title="Why buyers quote with DryGelWorld">
        <Points
          wide
          points={[
            {
              title: "Usually within 1 hour",
              text: "Karachi business hours (PKT), same day otherwise. Pricing, lead time, and shipping options in the first reply.",
            },
            {
              title: "Manufacturer since 1983",
              text: "ISO 9001:2015 production in Karachi with SDS, COA, and DMF-free documentation.",
            },
            {
              title: "190+ export markets (company figure)",
              text: "FOB Karachi terms with route-based dosage guidance.",
            },
          ]}
        />
      </Section>

      <Questions title="Quotation FAQs." faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
    </PageShell>
  );
}
