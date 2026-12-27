import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Closing, PageShell } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Silica Gel FAQ | Desiccant Buying & Technical Questions",
  description:
    "Answers to common silica gel desiccant questions about indicating vs non-indicating gel, reactivation, documents, MOQ, private label, and bulk export supply.",
  alternates: {
    canonical: "/faq",
  },
};

const faqs: { q: string; a: string }[] = [
  {
    q: "How does Dry Gel World compare to standard desiccants?",
    a: "Our silica gel is prepared for higher adsorption performance and packed in low-dust, high-porosity materials. Unlike clay desiccants, silica gel does not swell, cake, or change physical state when saturated.",
  },
  {
    q: "What is the difference between indicating and non-indicating silica gel?",
    a: "Indicating silica gel contains a moisture-sensitive dye that changes color when saturated. Non-indicating gel is white and requires a humidity meter or process control check to confirm saturation.",
  },
  {
    q: "How do I reactivate silica gel packets?",
    a: "Reactivation depends on packet material and buyer specification. Many compatible formats can be dried with controlled oven heat, but the exact temperature and time should be confirmed against the sachet material before reuse.",
  },
  {
    q: "Which compliance documents can you provide?",
    a: "ISO 9001:2015, SDS, COA, and DMF-free support can be discussed against the exact product format and buyer requirement. FDA, REACH, Halal, GMP, or food-grade claims should only be used when valid documentation is available for that specific order.",
  },
  {
    q: "Do you offer custom sachet sizes or private labeling?",
    a: "Yes. Private-label manufacturing and custom gram sizing are supported across the published range, and there is no minimum order quantity on plain stock. A printed run is the one exception: printing has a practical minimum, confirmed at quote with your artwork.",
  },
  {
    q: "How do I determine the right desiccant quantity for my package?",
    a: "Use the calculator to estimate by format and quantity, then confirm the final requirement against carton size, product sensitivity, transit time, packaging material, and destination humidity.",
  },
  {
    q: "What is your minimum order for bulk industrial supply?",
    a: "There is no minimum order quantity on any standard format - sachets, 25kg loose bags, 250g/500g packs, and 1kg to 5kg container strips are all supplied from trial quantities upward. Printed private-label sachets are the only exception, since a print run has a practical minimum.",
  },
  {
    q: "Is silica gel halal?",
    a: "Silica gel is an inorganic mineral product - silicon dioxide - with no animal-derived ingredients in the gel itself, which is why it is generally regarded as unproblematic for halal-conscious supply chains. To be equally clear: DryGelWorld does not currently hold a halal certificate and does not claim one. Buyers whose programs require formal certification should state that in the RFQ so it can be addressed honestly - including composition statements and SDS documentation of what the product contains.",
  },
  {
    q: "What materials are your packets made from?",
    a: "Core formats include breathable paper sachets, woven silica gel bead bags, non-woven silica gel bead bags, and custom sizes on request. Material selection should match the product, market, and document requirement.",
  },
  {
    q: "Do your dispensers integrate with existing packaging lines?",
    a: "Desiccant dispensers can be discussed for existing conveyor packaging lines, with configuration depending on packet format, target speed, controls, and production environment.",
  },
  {
    q: "Do you offer technical support post-purchase?",
    a: "Yes. B2B buyers can request technical documentation, quote support, and WhatsApp follow-up for repeat procurement and high-volume packaging discussions.",
  },
];

export default function FAQPage() {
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
              { name: "FAQ", href: "/faq" },
            ]),
          ),
        }}
      />
      <PageHero
        size="slim"
        scene="printed"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
        title="Answers to every procurement question."
        lead="Straight answers on chemistry, sizing, documents, and ordering."
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
          </Link>
          <Link href="/samples" className={`${base.button} ${base.ghost}`}>
            Get free samples
          </Link>
        </div>
      </PageHero>

      <Questions
        title="What buyers ask most"
        faqs={faqs.map((faq) => ({ question: faq.q, answer: faq.a }))}
      />

      <Closing
        title="Still Have a Technical Question?"
        text="Most RFQs are answered within 1 hour during Karachi business hours (PKT), and same day otherwise."
        primary={{ href: "/contact", label: "Ask Our Experts" }}
        secondary={{ href: "/guides", label: "Read the guides" }}
      />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
            url: absoluteUrl("/faq"),
          }),
        }}
      />
    </PageShell>
  );
}
