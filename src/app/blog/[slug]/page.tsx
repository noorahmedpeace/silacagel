import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogCover } from "@/lib/blog-covers";
import { Fragment } from "react";
import {
  absoluteUrl,
  authorJsonLd,
  breadcrumbJsonLd,
  compactMetaDescription,
  compactMetaTitle,
  siteName,
} from "@/lib/seo";
import { defaultAuthorSlug, getAuthor } from "@/lib/authors";
import { getBlogCluster } from "@/lib/blog-clusters";
import { whatsappNumber } from "@/lib/product-data";
import { getBlogSeoImage, withPageImageContext } from "@/lib/seo-images";
import { blogArticles, getArticlePublication, getBlogArticle } from "../articles";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { Heading, PageShell } from "@/components/site/sections";
import { looseBeadFrom, pakistanPriceFrom } from "@/lib/pakistan-price-table";
import { sceneFor, type SceneName } from "@/lib/page-scenes";

type BlogArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);

  if (!article) {
    return {};
  }

  const heroImage = withPageImageContext(getBlogSeoImage(article.slug), article.title);
  // Prefer hand-written SERP metadata; fall back to a query-first compaction
  // of the article title (never the internal taxonomy label, which produced
  // titles like "Storage Guide: Silica gel shelf life").
  const metaTitle = article.metaTitle ?? compactMetaTitle(article.title);
  const metaDescription = article.metaDescription ?? compactMetaDescription(article.description);

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `/blog/${article.slug}`,
      images: [
        {
          url: heroImage.src,
          width: heroImage.width,
          height: heroImage.height,
          alt: heroImage.alt,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [heroImage.src],
    },
  };
}

// Hobby / small-quantity guides. Their readers arrived with a spool, a camera
// bag, or a bunch of flowers, not a purchase order, so the inline quote card
// and the FAQ heading must not talk to them in export-RFQ language.
const CONSUMER_GUIDES = new Set([
  "how-to-dry-flowers-with-silica-gel",
  "silica-gel-for-3d-printer-filament-storage",
  "silica-gel-for-camera-gear-and-lenses",
  "silica-gel-for-gun-safe-moisture-control",
  "how-to-regenerate-silica-gel-oven-temperature-guide",
  "is-silica-gel-toxic-safety-guide",
]);

// The silica gel guides Google shows most. "What is silica gel" alone is seen
// for the bare search "silica gel" far more often than any selling page, so
// these answer "where do I buy it" inside the article.
const BUY_PANEL_GUIDES = new Set([
  "what-is-silica-gel-and-how-does-it-work",
  "is-silica-gel-toxic-safety-guide",
  "how-to-regenerate-silica-gel-oven-temperature-guide",
  "how-long-does-silica-gel-last",
  "can-you-reuse-silica-gel",
  "how-to-choose-silica-gel-packet-size",
  "silica-gel-colors-white-blue-orange-explained",
  "when-not-to-use-silica-gel",
]);

function BuyPanel() {
  return (
    <section id="where-to-buy-silica-gel">
      <h2>Where to buy silica gel</h2>
      <p>
        DryGelWorld packs <Link href="/silica-gel">silica gel</Link> in Karachi and sells it direct, with no minimum
        order. In Pakistan, <Link href="/silica-gel-packets">silica gel packets</Link> start at {pakistanPriceFrom} each
        and loose beads at {looseBeadFrom} per kg. Buyers in other countries get a USD quote, FOB Karachi.{" "}
        <Link href="/buy-silica-gel">See where to buy silica gel, with prices</Link>.
      </p>
    </section>
  );
}

/** An article heading as the id its contents link points at. */
function anchor(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticle(slug);

  if (!article) {
    notFound();
  }

  const { publishedAt, updatedAt } = getArticlePublication(slug);
  const author = getAuthor(defaultAuthorSlug);
  const cluster = getBlogCluster(slug);
  const heroImage = withPageImageContext(getBlogSeoImage(article.slug), article.title);
  const cover = blogCover(article.slug, heroImage);
  const ownCover = cover !== heroImage;
  const consumer = CONSUMER_GUIDES.has(article.slug);
  const related = [
    { title: "Related guides", links: cluster.guides },
    { title: "Related products", links: cluster.products },
    {
      title: "Buyer decision",
      links: [cluster.tool, cluster.commercial, cluster.regional, cluster.compare, cluster.industry].filter(
        (link): link is NonNullable<typeof link> => Boolean(link),
      ),
    },
  ].filter((column) => column.links.length > 0);

  return (
    <PageShell>
      <article>
        <PageHero
          size="slim"
          scene={ownCover ? (`post-${article.slug}` as SceneName) : sceneFor(article.slug, "sachets")}
          alt={ownCover ? cover.alt : undefined}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: article.title, href: `/blog/${article.slug}` },
          ]}
          title={article.title}
          lead={article.description}
        >
          <p className={heroStyles.note}>
            {author ? (
              <>
                By{" "}
                <Link href={`/authors/${author.slug}`} rel="author">
                  {author.name}
                </Link>
                .{" "}
              </>
            ) : null}
            {article.readTime}. Updated{" "}
            {new Date(updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}.
          </p>
        </PageHero>

        <div className={`${base.wrap} ${kit.reading}`}>
          <div className={kit.article}>
            {ownCover ? null : (
              <figure className={kit.photo}>
                <Image
                  src={cover.src}
                  alt={heroImage.alt}
                  title={heroImage.title}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 100vw, 760px"
                />
              </figure>
            )}
            {article.sections.map((section, index) => (
              <Fragment key={section.heading}>
                <section id={anchor(section.heading)}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                  <ul className={kit.bullets}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </section>
                {index === 1 && BUY_PANEL_GUIDES.has(article.slug) ? <BuyPanel /> : null}
                {index === 1 && heroImage.secondary ? (
                  <figure className={kit.photo}>
                    <Image
                      src={heroImage.secondary.src}
                      alt={heroImage.secondary.alt}
                      title={heroImage.secondary.title}
                      fill
                      sizes="(max-width: 1023px) 100vw, 760px"
                    />
                  </figure>
                ) : null}
              </Fragment>
            ))}
            {article.sources?.length ? (
              <section id="references">
                <h2>References</h2>
                <ul className={kit.bullets}>
                  {article.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener noreferrer">
                        {source.label}
                      </a>
                      , {source.publisher}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {/* Average scroll depth is about a third of a page, so the quote path
              stays beside the text (above it on phones), not only at the end. */}
          <aside className={kit.side} aria-label="On this page">
            <nav className={kit.contents} aria-label="Contents">
              <b>In this guide</b>
              {article.sections.map((section) => (
                <a href={`#${anchor(section.heading)}`} key={section.heading}>
                  {section.heading}
                </a>
              ))}
              {BUY_PANEL_GUIDES.has(article.slug) ? (
                <a href="#where-to-buy-silica-gel">Where to buy silica gel</a>
              ) : null}
            </nav>
            <div className={kit.offer}>
              <b>{consumer ? "Need loose silica gel or indicating beads for this?" : "Need this for a real order?"}</b>
              <p>
                {consumer
                  ? "Small packs and bulk bags, shipped from our Karachi factory. Indicative prices per size are on the price list."
                  : "Tell us the format, quantity and destination. Quote usually within 1 hour in Karachi business hours."}
              </p>
              <div>
                <Link className={`${base.button} ${base.primary}`} href={consumer ? "/pricing" : "/request-a-quote"}>
                  {consumer ? "See sizes & prices" : "Request a Quote"}
                </Link>
                <a
                  className={`${base.button} ${base.ghost}`}
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    consumer
                      ? "Hi DryGelWorld, I need a small quantity of silica gel. Size and quantity:"
                      : "Hi DryGelWorld, I'd like a quote for silica gel / desiccants.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>

        <Questions
          title={consumer ? "Common questions." : "Buyer questions answered before RFQ."}
          faqs={article.faqs}
        />

        <section className={`${kit.section} ${kit.tint}`} aria-label="Related content">
          <div className={base.wrap}>
            <div className={kit.head}>
              <Heading text="Continue exploring" />
            </div>
            <div className={kit.columns}>
              {related.map((column) => (
                <div key={column.title}>
                  <h3>{column.title}</h3>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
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
                "@id": `${absoluteUrl(`/blog/${article.slug}`)}#article`,
                headline: article.title,
                description: article.description,
                datePublished: publishedAt,
                dateModified: updatedAt,
                inLanguage: "en",
                articleSection: article.label,
                image: heroImage.secondary
                  ? [absoluteUrl(heroImage.src), absoluteUrl(heroImage.secondary.src)]
                  : absoluteUrl(heroImage.src),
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
                mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
                url: absoluteUrl(`/blog/${article.slug}`),
                ...(article.sources?.length
                  ? { citation: article.sources.map((source) => source.href) }
                  : {}),
              },
              ...(article.faqs.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      "@id": `${absoluteUrl(`/blog/${article.slug}`)}#faq`,
                      mainEntity: article.faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: faq.answer,
                        },
                      })),
                    },
                  ]
                : []),
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: article.title, href: `/blog/${article.slug}` },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
