import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, breadcrumbJsonLd, siteName } from "@/lib/seo";
import { glossaryCategories, glossaryTerms } from "@/lib/glossary-data";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Heading, PageShell, Reading } from "@/components/site/sections";

const GLOSSARY_PATH = "/guides/desiccant-glossary";
// 55 chars - front-loads the primary query "Desiccant Glossary".
const GLOSSARY_TITLE = "Desiccant Glossary: Silica Gel & Moisture Control Terms";
// 154 chars, ends on a complete sentence.
const GLOSSARY_DESCRIPTION =
  "Definitions of 45 silica gel and desiccant terms buyers meet in specs and compliance documents, adsorption, DIN 55473, REACH, HS code 2811.22, and more.";

export const metadata: Metadata = {
  title: GLOSSARY_TITLE,
  description: GLOSSARY_DESCRIPTION,
  alternates: { canonical: GLOSSARY_PATH },
  openGraph: {
    title: GLOSSARY_TITLE,
    description: GLOSSARY_DESCRIPTION,
    url: GLOSSARY_PATH,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: GLOSSARY_TITLE,
    description: GLOSSARY_DESCRIPTION,
  },
};

const goDeeper: { title: string; links: [href: string, label: string][] }[] = [
  {
    title: "Pillar guides",
    links: [
      ["/guides/silica-gel-buyer-guide", "Industrial silica gel buyer guide"],
      ["/blog/what-is-silica-gel-and-how-does-it-work", "What is silica gel and how it works"],
      ["/blog/relative-humidity-and-adsorption-isotherms-explained", "Relative humidity and adsorption isotherms"],
    ],
  },
  {
    title: "Comparisons",
    links: [
      ["/compare", "All desiccant comparisons"],
      ["/compare/silica-gel-vs-clay-desiccant", "Silica gel vs clay desiccant"],
      ["/compare/silica-gel-vs-calcium-chloride-container-desiccant", "Silica gel vs calcium chloride"],
    ],
  },
  {
    title: "Sizing tools",
    links: [
      ["/tools/container-desiccant-calculator", "Container desiccant calculator"],
      ["/tools/silica-gel-calculator", "Silica gel calculator"],
    ],
  },
];

export default function DesiccantGlossaryPage() {
  return (
    <PageShell>
      <article>
        <PageHero
          size="slim"
          scene="cards"
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: "Desiccant Glossary", href: GLOSSARY_PATH },
          ]}
          title={<>Desiccant &amp; <span style={{ whiteSpace: "nowrap" }}>Silica Gel</span> Glossary</>}
          lead={`Plain-language definitions of the ${glossaryTerms.length} terms procurement teams meet in desiccant specs, quotes, and compliance documents. Every term is linked to the guide that covers it and to the standard that defines it.`}
        >
          <div className={heroStyles.actions}>
            <Link href="/guides/silica-gel-buyer-guide" className={`${base.button} ${base.primary}`}>
              Read the buyer guide
            </Link>
            <Link href="/tools" className={`${base.button} ${base.ghost}`}>
              Open the calculators
            </Link>
          </div>
        </PageHero>

        <Reading
          label="Glossary categories"
          contents={glossaryCategories.map((category) => ({ id: category.id, label: category.title }))}
          offer={{
            title: "Need this for a real order?",
            text: "Tell us the format, quantity and destination.",
            primary: { href: "/request-a-quote", label: "Request export quote" },
          }}
        >
          {glossaryCategories.map((category) => (
            <section key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`}>
              <h2 id={`${category.id}-heading`}>{category.title}</h2>
              <p>{category.intro}</p>
              <div className={kit.terms}>
                {category.terms.map((entry) => (
                  <div key={entry.slug} id={entry.slug}>
                    <h3>
                      {entry.term}
                      <a href={`#${entry.slug}`} aria-label={`Permalink to ${entry.term}`}>
                        #
                      </a>
                    </h3>
                    <p>{entry.definition}</p>
                    {(entry.related && entry.related.length > 0) || entry.source ? (
                      <p className={kit.termLinks}>
                        {(entry.related ?? []).map((link) => (
                          <Link key={link.href} href={link.href}>
                            {link.label}
                          </Link>
                        ))}
                        {entry.source ? (
                          <a href={entry.source.href} target="_blank" rel="noopener noreferrer">
                            Defined by: {entry.source.label}
                          </a>
                        ) : null}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </Reading>

        <section className={`${kit.section} ${kit.tint}`} aria-label="Related references">
          <div className={base.wrap}>
            <div className={kit.head}>
              <Heading text="Go deeper" />
              <p className={base.lead}>The pillar guides, comparisons, and tools these terms come from.</p>
            </div>
            <div className={kit.columns}>
              {goDeeper.map((column) => (
                <div key={column.title}>
                  <h3>{column.title}</h3>
                  <ul>
                    {column.links.map(([href, label]) => (
                      <li key={href}>
                        <Link href={href}>{label}</Link>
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
                "@type": "DefinedTermSet",
                "@id": `${absoluteUrl(GLOSSARY_PATH)}#termset`,
                name: GLOSSARY_TITLE,
                description: GLOSSARY_DESCRIPTION,
                url: absoluteUrl(GLOSSARY_PATH),
                publisher: {
                  "@type": "Organization",
                  name: siteName,
                  url: absoluteUrl(),
                },
                hasDefinedTerm: glossaryTerms.map((entry) => ({
                  "@type": "DefinedTerm",
                  "@id": `${absoluteUrl(GLOSSARY_PATH)}#${entry.slug}`,
                  name: entry.term,
                  description: entry.definition,
                  url: `${absoluteUrl(GLOSSARY_PATH)}#${entry.slug}`,
                  inDefinedTermSet: `${absoluteUrl(GLOSSARY_PATH)}#termset`,
                })),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Guides", href: "/guides" },
                { name: "Desiccant Glossary", href: GLOSSARY_PATH },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
