import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { comparePages, getComparePage } from "@/lib/compare-data";
import {
  absoluteUrl,
  authorJsonLd,
  breadcrumbJsonLd,
  compactMetaDescription,
  compactMetaTitle,
  siteName,
} from "@/lib/seo";
import { defaultAuthorSlug, getAuthor } from "@/lib/authors";
import { getCompareSeoImage, withPageImageContext } from "@/lib/seo-images";
import { sitemapLastModified } from "@/lib/seo";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { DataTable } from "@/components/site/data-table";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Closing, PageShell, Section } from "@/components/site/sections";
import type { SceneName } from "@/lib/page-scenes";

type ComparePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return comparePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: ComparePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) return {};
  const pairName = page.productC
    ? `${page.productA} vs ${page.productB} vs ${page.productC}`
    : `${page.productA} vs ${page.productB}`;
  const heroImage = withPageImageContext(getCompareSeoImage(slug), pairName);
  // Long product-pair names previously produced titles up to ~96 chars that
  // truncated in the SERP; only append the suffix when the whole title fits.
  const baseTitle = pairName;
  const metaTitle =
    page.metaTitle ??
    (`${baseTitle} | Buyer Comparison`.length <= 60
      ? `${baseTitle} | Buyer Comparison`
      : compactMetaTitle(baseTitle));
  const metaDescription = compactMetaDescription(page.description);

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `/compare/${slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `/compare/${slug}`,
      type: "article",
      images: [
        {
          url: heroImage.src,
          width: heroImage.width,
          height: heroImage.height,
          alt: heroImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [heroImage.src],
    },
  };
}

export default async function ComparePageRoute({ params }: ComparePageProps) {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) notFound();

  const author = getAuthor(defaultAuthorSlug);
  const pairName = page.productC
    ? `${page.productA} vs ${page.productB} vs ${page.productC}`
    : `${page.productA} vs ${page.productB}`;
  const heroImage = withPageImageContext(getCompareSeoImage(slug), pairName);

  return (
    <PageShell>
      <article>
        <PageHero
          size="slim"
          scene={`vs-${slug}` as SceneName}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Compare", href: "/compare" },
            { name: `${page.productA} vs ${page.productB}`, href: `/compare/${slug}` },
          ]}
          title={page.h1}
          lead={page.description}
        >
          <div className={heroStyles.actions}>
            <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
              Request a quote
            </Link>
            <Link href="/samples" className={`${base.button} ${base.ghost}`}>
              Get free samples
            </Link>
          </div>
          {author ? (
            <p className={heroStyles.note}>
              By{" "}
              <Link href={`/authors/${author.slug}`} rel="author">
                {author.name}
              </Link>
            </p>
          ) : null}
        </PageHero>

        <section className={kit.section}>
          <div className={`${base.wrap} ${kit.split}`}>
            <figure>
              <div className={kit.photo}>
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  title={heroImage.title}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
              </div>
              <figcaption className={kit.caption}>{heroImage.caption}</figcaption>
            </figure>
            <div className={kit.options}>
              {[
                { name: page.productA, text: page.introA },
                { name: page.productB, text: page.introB },
                ...(page.productC ? [{ name: page.productC, text: page.introC }] : []),
              ].map((option) => (
                <div key={option.name}>
                  <h2>{option.name}</h2>
                  <p>{option.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section tone="tint" title="Specification comparison">
          <DataTable
            first="Criterion"
            columns={[page.productA, page.productB, ...(page.productC ? [page.productC] : [])]}
            rows={page.criteria.map((row) => ({
              label: row.label,
              values: [row.a, row.b, ...(page.productC ? [row.c] : [])],
            }))}
            limit={8}
          />
        </Section>

        <Section
          title="Which one to choose"
          intro="Decision matrix by scenario. Match the buyer's cargo type to the recommended product."
        >
          <DataTable
            first="Scenario"
            columns={["Choose", "Why"]}
            rows={page.decisions.map((decision) => ({
              label: decision.scenario,
              values: [
                <strong key="pick">
                  {decision.recommended === "a"
                    ? page.productA
                    : decision.recommended === "b"
                      ? page.productB
                      : decision.recommended === "c"
                        ? page.productC
                        : page.productC
                          ? `${page.productA} + ${page.productB}`
                          : "Both"}
                </strong>,
                decision.note,
              ],
            }))}
          />
        </Section>

        <Questions title="Buyer FAQ" faqs={page.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))} />

        <Closing
          title="Next step"
          text={`Talk to the ${siteName} export desk about which product fits your specific cargo, volume, and destination market. Standard documentation (ISO 9001:2015, SDS, COA, DMF-free statement) ships with every quote.`}
          primary={{
            href: `/request-a-quote?product=${encodeURIComponent(page.h1)}`,
            label: "Request Export Quote",
          }}
          secondary={{ href: "/samples", label: "Free Samples" }}
          links={[
            { href: page.relatedProduct, label: "Product detail" },
            { href: page.relatedBlog, label: "In-depth guide" },
          ]}
        />
      </article>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": `${absoluteUrl(`/compare/${slug}`)}#article`,
                headline: page.h1,
                description: page.description,
                inLanguage: "en",
                articleSection: "Product Comparison",
                // Comparison pages carry no per-page dates; the site-wide
                // content date is the honest value for both fields.
                datePublished: "2026-06-24",
                dateModified: sitemapLastModified,
                image: absoluteUrl(heroImage.src),
                author: author
                  ? authorJsonLd(author)
                  : {
                      "@type": "Organization",
                      name: siteName,
                      url: absoluteUrl(),
                    },
                publisher: {
                  "@type": "Organization",
                  name: siteName,
                  url: absoluteUrl(),
                  logo: {
                    "@type": "ImageObject",
                    url: absoluteUrl("/favicon-192x192.png"),
                  },
                },
                mainEntityOfPage: absoluteUrl(`/compare/${slug}`),
                url: absoluteUrl(`/compare/${slug}`),
              },
              {
                "@type": "FAQPage",
                "@id": `${absoluteUrl(`/compare/${slug}`)}#faq`,
                mainEntity: page.faqs.map((faq) => ({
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
                { name: "Compare", href: "/compare" },
                { name: pairName, href: `/compare/${slug}` },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
