import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/case-study-data";
import { absoluteUrl, breadcrumbJsonLd, siteName, brandName, sitemapLastModified } from "@/lib/seo";
import base from "@/components/catalog/base.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Closing, LinkPills, PageShell, PhotoSplit, Points, Section } from "@/components/site/sections";
import { sceneFor } from "@/lib/page-scenes";

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) return {};

  return {
    title: `${study.industry} Case Study | ${siteName}`,
    description: study.metaDescription,
    alternates: {
      canonical: `/case-studies/${study.slug}`,
    },
    openGraph: {
      title: `${study.industry} Case Study | ${siteName}`,
      description: study.metaDescription,
      url: `/case-studies/${study.slug}`,
      type: "article",
      images: [
        {
          url: study.image,
          width: 1600,
          height: 900,
          alt: `${study.industry} desiccant case study`,
        },
      ],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return (
    <PageShell>
      <PageHero
        scene={sceneFor(study.slug, "cargo")}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Case Studies", href: "/case-studies" },
          { name: study.title, href: `/case-studies/${study.slug}` },
        ]}
        title={study.title}
        lead={study.context}
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Discuss Similar Requirement
          </Link>
          <Link href="/case-studies" className={`${base.button} ${base.ghost}`}>
            All Case Studies
          </Link>
        </div>
      </PageHero>

      <PhotoSplit
        image={{ src: study.image, alt: `${study.industry} moisture protection case study` }}
        title="The challenge"
        intro={study.challenge}
      >
        {study.metric ? (
          <p>
            <strong>{study.metric.value}</strong> {study.metric.label}
          </p>
        ) : null}
      </PhotoSplit>

      <Section tone="white" title="How it was solved">
        <Points
          wide
          points={[
            { title: "Approach", text: study.approach },
            { title: "Proof path", text: study.proof },
            { title: "Outcome", text: study.outcome },
            {
              title: "Buyer-safe note",
              text: "This anonymous case study describes the procurement workflow and RFQ structure. Client names, shipment references, and private commercial details are not shown.",
            },
          ]}
        />
      </Section>

      {study.attribution ? (
        <Section
          title={`${study.attribution.name}, ${study.attribution.company}`}
          intro={
            <>
              {study.attribution.title}.
              {study.attribution.quote ? <> &ldquo;{study.attribution.quote}&rdquo;</> : null}
            </>
          }
        />
      ) : study.anonymizedRef ? (
        <Section
          title={study.anonymizedRef}
          intro="This buyer is referenced anonymously. A named reference will replace this once written permission is granted."
        />
      ) : null}

      <Questions title="Questions this case helps answer." faqs={study.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))} />

      <Section
        tone="tint"
        title="Move from case study to quote path."
        intro="These links connect the case study to product pages, comparison pages, documents, and RFQ routes so buyers can continue from proof into procurement."
      >
        <LinkPills items={[...study.products, ...study.nextLinks]} />
      </Section>

      <Closing
        title="Have a similar shipment?"
        text="Send the cargo, quantity and destination. The factory desk replies with a dosage and a price."
        primary={{ href: "/request-a-quote", label: "Request a Quote" }}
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
                "@type": "Article",
                "@id": `${absoluteUrl(`/case-studies/${study.slug}`)}#article`,
                headline: study.title,
                description: study.metaDescription,
                image: absoluteUrl(study.image),
                articleSection: "Case Studies",
                inLanguage: "en",
                datePublished: "2026-06-24",
                dateModified: sitemapLastModified,
                author: {
                  "@type": "Organization",
                  "@id": `${absoluteUrl()}#organization`,
                  name: brandName,
                },
                publisher: {
                  "@type": "Organization",
                  "@id": `${absoluteUrl()}#organization`,
                  name: brandName,
                  url: absoluteUrl(),
                },
                mainEntityOfPage: absoluteUrl(`/case-studies/${study.slug}`),
              },
              {
                "@type": "FAQPage",
                "@id": `${absoluteUrl(`/case-studies/${study.slug}`)}#faq`,
                mainEntity: study.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.a,
                  },
                })),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Case Studies", href: "/case-studies" },
                { name: study.industry, href: `/case-studies/${study.slug}` },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
