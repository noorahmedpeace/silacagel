import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";
import { caseStudies } from "@/lib/case-study-data";
import { CustomerReferenceMarquee } from "@/components/customer-reference-marquee";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { PageShell, PictureCards, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Anonymous Silica Gel Case Studies | Buyer Proof",
  description:
    "Buyer-safe silica gel desiccant case studies for leather export, electronics packaging, and container shipment planning.",
  alternates: {
    canonical: "/case-studies",
  },
};

const proofRules = [
  "Named customer references are shown only with permission.",
  "Claims describe workflow improvements, not audited performance metrics.",
  "Documents and certifications are only shown when valid proof exists.",
  "Photos should hide private labels, shipment references, invoice values, and buyer identities.",
];


export default function CaseStudiesPage() {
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
              { name: "Case Studies", href: "/case-studies" },
            ]),
          ),
        }}
      />
      <PageHero
        scene="post-private-label-silica-gel-packets-guide"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Case Studies", href: "/case-studies" },
        ]}
        title="Anonymous case studies for real procurement confidence."
        lead="Until named logos and signed testimonials are available, the strongest trust layer is a set of buyer-safe stories that explain the problem, sizing logic, document path, and RFQ outcome."
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Discuss Similar Requirement
          </Link>
          <Link href="/documentation" className={`${base.button} ${base.ghost}`}>
            View Document Hub
          </Link>
        </div>
      </PageHero>

      <section className={kit.section} aria-label="Case studies">
        <div className={base.wrap}>
          <PictureCards
            level="h2"
            items={caseStudies.map((item) => ({
              href: `/case-studies/${item.slug}`,
              title: item.title,
              text: `${item.industry}. ${item.outcome}`,
              image: { src: item.image, alt: `${item.industry} packaging protected with silica gel desiccant` },
            }))}
          />
        </div>
      </section>

      {/* States what was supplied and nothing more. No endorsement is claimed,
          no quantities, dates or quotes are published. */}
      <Section
        tone="white"
        title="Silica gel supply across pharma, medical and textile operations."
        intro="DryGelWorld has supplied silica gel desiccant products for packaging and moisture-control requirements to the companies below. These are supply references, not endorsements. Where an official company website is confirmed, it is linked so the company can be checked independently."
      >
        <CustomerReferenceMarquee />
      </Section>

      <Section
        title="Keep the stories credible until named clients are approved."
        intro="These case studies are designed to build confidence without overstating the business, exposing customers, or claiming certifications that are not documented."
      >
        <ul className={kit.bullets}>
          {proofRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
