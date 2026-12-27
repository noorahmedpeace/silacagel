import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { authors, defaultAuthorSlug, getAuthor } from "@/lib/authors";
import { absoluteUrl, authorJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { phoneHref, displayPhone, whatsappNumber } from "@/lib/product-data";
import { blogArticles } from "@/app/blog/articles";
import { seoImages } from "@/lib/seo-images";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { PageHero } from "@/components/site/page-hero";
import { Closing, PageShell, Section } from "@/components/site/sections";

// Used by zero articles and a second telling of the company story; kept live
// for the media-kit link but out of the index.
const NOINDEX_AUTHORS = new Set(["dry-gel-world-export-desk"]);

type AuthorPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) return {};

  return {
    // author.name already contains the brand ("DryGelWorld Export Desk"), so
    // suffixing the site name produced "… | Dry Gel World Export Desk".
    title: `${author.name} | Author Profile`,
    description: author.shortBio,
    ...(NOINDEX_AUTHORS.has(slug) ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: `/authors/${slug}`,
    },
    openGraph: {
      title: `${author.name} | Author Profile`,
      description: author.shortBio,
      url: `/authors/${slug}`,
      type: "profile",
      images: [
        {
          url: seoImages.defaultOg.src,
          width: seoImages.defaultOg.width,
          height: seoImages.defaultOg.height,
          alt: `${author.name} - ${author.role}`,
        },
      ],
    },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();

  return (
    <PageShell>
      <article>
        <PageHero
          size="slim"
          scene="night"
          crumbs={[
            { name: "Home", href: "/" },
            { name: author.name, href: `/authors/${author.slug}` },
          ]}
          title={author.name}
          lead={author.role}
        >
          {author.image ? (
            <Image
              className={kit.portrait}
              src={author.image}
              alt={`${author.name}, ${author.role}`}
              width={112}
              height={112}
            />
          ) : null}
        </PageHero>

        <Section title="About this byline" intro={author.bio} />

        <section className={`${kit.section} ${kit.white}`} aria-label="Scope and credentials">
          <div className={`${base.wrap} ${kit.columns}`}>
            {[
              { title: "Editorial scope", items: author.topics },
              { title: "Credentials and verifiable claims", items: author.credentials },
            ].map((block) => (
              <div className={kit.options} key={block.title}>
                <div>
                  <h2>{block.title}</h2>
                  <ul className={kit.bullets}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {author.slug === defaultAuthorSlug ? (
          <Section title={`Articles by ${author.name}`}>
            <ul className={kit.titles}>
              {blogArticles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <Section
          tone="tint"
          title="Contact the desk"
          intro={
            <>
              For corrections, source verification, or supplier-side editorial questions, reach the desk at{" "}
              <a href={`mailto:${author.contactEmail}`} rel="nofollow">
                {author.contactEmail}
              </a>{" "}
              or <a href={`tel:${phoneHref}`}>{displayPhone}</a>, or <Link href="/contact">open the contact page</Link>.
            </>
          }
        />

        <Closing
          title="Work with the factory desk"
          text="Quotes, samples, and documents come from the same desk that writes these pages. Send the product, quantity, and destination and the reply is usually within 1 hour in Karachi business hours."
          primary={{ href: "/request-a-quote", label: "Request a quote" }}
          secondary={{
            href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello DryGelWorld, I'd like a quote.")}`,
            label: "WhatsApp the desk",
          }}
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
                ...authorJsonLd(author),
                email: author.contactEmail,
                // The corporate-byline (non-Person) branch already had
                // hasCredential; authorJsonLd now provides both branches
                // consistently, plus links worksFor to the canonical
                // #organization node instead of a disconnected duplicate.
                ...(!author.isPerson
                  ? {
                      parentOrganization: { "@id": `${absoluteUrl()}#organization` },
                    }
                  : {}),
              },
              {
                "@type": "ProfilePage",
                mainEntity: { "@id": `${absoluteUrl(`/authors/${author.slug}`)}#author` },
                url: absoluteUrl(`/authors/${author.slug}`),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: author.name, href: `/authors/${author.slug}` },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
