import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import base from "@/components/catalog/base.module.css";
import { DetailRow, DetailRows } from "@/components/catalog/detail-rows";
import { EvidencePack } from "@/components/evidence-pack";
import { productSpecJsonLd } from "@/components/product-spec-table";
import { QuoteForm } from "@/components/quote-form";
import { DataTable } from "@/components/site/data-table";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Questions } from "@/components/site/questions";
import { StickyQuoteBar } from "@/components/sticky-quote-bar";
import { RevealRoot } from "@/components/ui/reveal-root";
import { SplitWords } from "@/components/ui/split-words";
import { hasSizeStage, SizeStage } from "@/components/site/size-stage";
import { sceneFor } from "@/lib/page-scenes";
import { formatPkr } from "@/lib/pakistan-price-table";
import { displayPhone, phoneHref, priceGroups, whatsappNumber } from "@/lib/product-data";
import { getLandingSpec, SPEC_BRAND, SPEC_LABELS } from "@/lib/product-spec";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import { Photos, Section } from "@/components/site/sections";
import { FACTORY_PHOTO_SLUGS, factoryPhotos } from "@/lib/facility-photos";
import { getLandingSeoImage } from "@/lib/seo-images";
import { landingPageJsonLd, type SeoLandingPage as SeoLandingPageData } from "@/lib/seo-landing-pages";

// Read from the published price list, never typed by hand.
const lowestPacketRate = Math.min(...priceGroups.flatMap((group) => group.items.map((item) => item.unitPrice)));

type SeoLandingPageProps = {
  page: SeoLandingPageData;
};

/*
 * `searchIntent` was authored as an internal targeting note, but it renders as
 * a hero paragraph — so 44 of the 59 landing pages were showing buyers lines
 * like "High-intent buyer keyword: industrial desiccant supplier" and
 * "Product keyword: container desiccant, cargo desiccant, moisture absorber"
 * directly above the quote button. To a procurement reader that is the SEO
 * machinery showing through, and a visible comma-separated keyword list is
 * exactly what keyword stuffing looks like to a crawler.
 *
 * Rather than rewrite 59 strings (and risk churn on pages that are currently
 * ranking), suppress the ones that are plainly internal notes and keep the
 * ones written as real buyer sentences. Reversible by deleting this filter.
 */
// 22 Dec 2026: widened. "Commercial and B2B: 1g silica gel, ..." and
// "Transactional and B2B: silica gel per kg, ..." slipped past the old pattern
// (it wanted the colon right after the keyword) and printed a keyword list on
// the 1g, 2g, 5g, 10g and per-kg pages. Any short label made of these words
// and ending in a colon is an internal note.
const INTERNAL_NOTE = /^[A-Za-z0-9 /+-]*\b(keywords?|head term|transactional|commercial|intent|pillar)\b[A-Za-z0-9 /+-]*[:/]/i;

function buyerFacingIntent(intent: string | undefined) {
  if (!intent) return null;
  return INTERNAL_NOTE.test(intent.trim()) ? null : intent;
}

/** Long openings keep their first sentences in the hero; the rest leads the
 *  next section, so the first screen says one thing. */
function splitLead(lead: string): [string, string] {
  if (lead.split(/\s+/).length <= 40) return [lead, ""];
  const sentences = lead.match(/\S[\s\S]*?(?:[.?!]+(?=\s|$)\s*|$)/g) ?? [lead];
  let hero = "";
  while (sentences.length > 1 && (!hero || (hero + sentences[0]).split(/\s+/).length <= 40)) {
    hero += sentences.shift();
  }
  return hero ? [hero.trim(), sentences.join("").trim()] : [lead, ""];
}

/** A closed row's one-line answer, and what is left to say once it is open. */
function splitIntro(intro: string): [string, string] {
  const at = intro.search(/[.?!]\s+[A-Z]/);
  return at > 40 ? [intro.slice(0, at + 1), intro.slice(at + 1).trim()] : [intro, ""];
}

export function SeoLandingPage({ page }: SeoLandingPageProps) {
  const heroImage = getLandingSeoImage(page);
  // A page that declares its photo's aspect ratio is asking for the picture to
  // be shown whole rather than cropped into the shared 16:11 frame.
  const photoIsWhole = Boolean(page.heroImage?.aspect);
  const [lead, leadRest] = splitLead(page.lead);
  const landingSpec = getLandingSpec(page.slug);
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: page.kicker, href: `/${page.slug}` },
  ];
  const intent = buyerFacingIntent(page.searchIntent);
  const isLocalBuyerPage = new Set([
    "silica-gel-packets",
    "silica-gel-manufacturer-pakistan",
    "silica-gel-supplier-karachi",
  ]).has(page.slug);
  const localWhatsAppHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello, I need a PKR quote for ${page.h1}`,
  )}`;
  // Most h1s are full sentences ending in a period, so interpolating one
  // mid-message produced "...export buyers.. Format / quantity" in the buyer's
  // draft. The hero link gets away with it because nothing follows the h1 there.
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello, I need a quote for ${page.h1.replace(/\.$/, "")}. Format / quantity / destination:`,
  )}`;
  const rfqHref = page.quoteChecklist
    ? "#quote-form"
    : `/request-a-quote?product=${encodeURIComponent(page.kicker || page.title)}`;

  // The buy page had two links on the whole site, so Google never chose it for
  // "where to buy silica gel". Every silica gel page now names it once.
  const relatedLinks =
    page.slug === "buy-silica-gel" ||
    !page.slug.includes("silica-gel") ||
    page.relatedLinks.some((link) => link.href === "/buy-silica-gel")
      ? page.relatedLinks
      : [...page.relatedLinks, { label: "Where to buy silica gel", href: "/buy-silica-gel" }];

  const specs = splitIntro(page.specsIntro);
  const buying = splitIntro(page.buyingIntro);
  const guide = page.buyerGuide ? splitIntro(page.buyerGuide.intro) : null;
  const sizes = page.sizeGuide ? splitIntro(page.sizeGuide.intro) : null;
  const versus = page.comparison ? splitIntro(page.comparison.intro) : null;
  const specSheet: [string, string][] = landingSpec
    ? [
        ["Brand", SPEC_BRAND],
        ["Product name", landingSpec.name],
        ...SPEC_LABELS.map(({ key, label }): [string, string] => [label, landingSpec.spec[key]]),
      ]
    : [];

  return (
    <RevealRoot className={base.shell} blocks>
      <main>
        <PageHero
          crumbs={breadcrumbItems}
          title={page.h1}
          lead={lead}
          scene={sceneFor(page.slug)}
          stage={hasSizeStage(page.slug) ? <SizeStage slug={page.slug} /> : undefined}
        >
          <div className={heroStyles.actions}>
            {/* Paid traffic lands here and bounces if the button sends it off
                the page, so it goes to the page's own form when it has one. */}
            <Link className={`${base.button} ${base.primary}`} href={rfqHref}>
              {page.primaryCta}
            </Link>
            <a
              className={`${base.button} ${base.ghost}`}
              href={isLocalBuyerPage ? localWhatsAppHref : whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="whatsapp_click"
            >
              {isLocalBuyerPage ? "WhatsApp PKR Quote" : "WhatsApp quote"}
            </a>
          </div>
          <p className={heroStyles.note}>
            {isLocalBuyerPage ? (
              <>
                Packets from {formatPkr(lowestPacketRate)} a piece. Call <a href={`tel:${phoneHref}`}>{displayPhone}</a> or{" "}
                <Link href="/products">see all products</Link>
              </>
            ) : (
              <>
                <Link href={page.secondaryHref}>{page.secondaryCta}</Link> or{" "}
                <Link href="/pricing">see the price list</Link>
              </>
            )}
          </p>
        </PageHero>

        <section className={kit.white}>
          <h2 className={base.srOnly}>Quote-ready details buyers check before contacting a supplier.</h2>
          <ul className={`${base.wrap} ${kit.facts}`}>
            {page.proofPoints.map((point) => (
              <li key={point}>
                <Check aria-hidden="true" strokeWidth={2.6} />
                {point}
              </li>
            ))}
          </ul>
        </section>

        {/* Price table first: these pages are what Google shows for "price"
            searches, and the figures used to sit only on /pricing. */}
        {page.priceTable ? (
          <section className={kit.section} id="price-list" aria-labelledby="price-list-title">
            <div className={base.wrap}>
              <div className={kit.head}>
                <h2 id="price-list-title" data-reveal>
                  <SplitWords text={page.priceTable.title} styles={base} />
                </h2>
                <p className={base.lead}>{page.priceTable.intro}</p>
              </div>
              <DataTable first="Size and format" columns={page.priceTable.columns} rows={page.priceTable.rows} limit={8} />
              <p className={kit.tableNote}>
                {page.priceTable.basis} <Link href="/pricing">Full price list with USD export rates</Link> or{" "}
                <a href={isLocalBuyerPage ? localWhatsAppHref : whatsappHref} target="_blank" rel="noopener noreferrer">
                  get today&apos;s rate on WhatsApp
                </a>
                .
              </p>
            </div>
          </section>
        ) : null}

        <section className={kit.section}>
          <div className={`${base.wrap} ${kit.split}`}>
            <figure>
              <div className={kit.photo} style={photoIsWhole ? { aspectRatio: page.heroImage?.aspect } : undefined}>
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  title={heroImage.title}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
              </div>
              <figcaption className={kit.caption}>{heroImage.caption}</figcaption>
            </figure>
            <div>
              <h2 data-reveal>
                <SplitWords text={page.fitTitle} styles={base} />
              </h2>
              {leadRest || intent ? <p className={base.lead}>{leadRest || intent}</p> : null}
              <ul className={kit.points}>
                {page.fitItems.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {FACTORY_PHOTO_SLUGS.includes(page.slug) ? (
          <Section
            tone="white"
            title="Inside our Karachi factory"
            intro="Unstaged photos from our own floor and store room, where the beads are packed into sachets, bags and strips."
          >
            <Photos items={factoryPhotos} />
          </Section>
        ) : null}

        <section className={kit.section}>
          <div className={`${base.wrap} ${kit.beside}`}>
            <aside className={kit.offer}>
              <h2>Send a cleaner RFQ and get a faster export response.</h2>
              <p>Include the format, quantity, destination, private-label needs and the documents you want.</p>
              <div>
                <Link className={`${base.button} ${base.primary}`} href={rfqHref}>
                  {page.primaryCta}
                </Link>
                <a className={`${base.button} ${base.ghost}`} href={`tel:${phoneHref}`}>
                  Call {displayPhone}
                </a>
              </div>
            </aside>
            <DetailRows>
              <DetailRow title={page.specsTitle} answer={specs[0]}>
                {specs[1] ? <p>{specs[1]}</p> : null}
                <dl className={kit.facetList}>
                  {page.specs.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </DetailRow>

              {page.sizeGuide && sizes ? (
                <DetailRow title={page.sizeGuide.title} answer={sizes[0]}>
                  {sizes[1] ? <p>{sizes[1]}</p> : null}
                  <div className={kit.blocks}>
                    {page.sizeGuide.rows.map((row) => (
                      <div key={row.size}>
                        <h3>
                          {row.size}: {row.bestFor}
                        </h3>
                        <p>{row.buyerNote}</p>
                      </div>
                    ))}
                  </div>
                </DetailRow>
              ) : null}

              {page.buyerGuide && guide ? (
                <DetailRow title={page.buyerGuide.title} answer={guide[0]}>
                  {guide[1] ? <p>{guide[1]}</p> : null}
                  <div className={kit.blocks}>
                    {page.buyerGuide.sections.map((section) => (
                      <div key={section.title}>
                        <h3>{section.title}</h3>
                        <p>{section.text}</p>
                      </div>
                    ))}
                  </div>
                </DetailRow>
              ) : null}

              {page.comparison && versus ? (
                <DetailRow title={page.comparison.title} answer={versus[0]}>
                  {versus[1] ? <p>{versus[1]}</p> : null}
                  <DataTable
                    inRow
                    first={page.comparison.firstColumnLabel ?? "Buyer question"}
                    columns={page.comparison.columns}
                    rows={page.comparison.rows.map((row) => ({
                      label: row.label,
                      values: row.values.map((value, index) =>
                        value.startsWith("/") ? (
                          <Link href={value} key={value}>
                            Open {page.comparison?.columns[index]} page
                          </Link>
                        ) : (
                          value
                        ),
                      ),
                    }))}
                  />
                </DetailRow>
              ) : null}

              {page.contentBlock ? (
                <DetailRow title={page.contentBlock.heading} answer="What to know before you choose">
                  <p>
                    {page.contentBlock.parts.map((part, index) =>
                      "href" in part ? (
                        <Link href={part.href} key={index}>
                          {part.label}
                        </Link>
                      ) : (
                        <span key={index}>{part.text}</span>
                      ),
                    )}
                  </p>
                </DetailRow>
              ) : null}

              <DetailRow title={page.buyingTitle} answer={buying[0]}>
                {buying[1] ? <p>{buying[1]}</p> : null}
                <div className={kit.blocks}>
                  {page.buyingSteps.map((step) => (
                    <div key={step.title}>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  ))}
                </div>
              </DetailRow>

              {landingSpec ? (
                <DetailRow
                  title={`${landingSpec.name}: full spec sheet`}
                  answer="No minimum order quantity. Stock dispatches within 24 hours."
                >
                  <dl className={kit.facetList}>
                    {specSheet.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </DetailRow>
              ) : null}
            </DetailRows>
          </div>
        </section>

        {page.quoteChecklist ? (
          <section id="quote-form" className={kit.quote}>
            <div className={base.wrap}>
              <div>
                <h2 data-reveal>
                  <SplitWords text={page.quoteChecklist.title} styles={base} />
                </h2>
                <p>{page.quoteChecklist.intro}</p>
                <ul className={kit.checklist}>
                  {page.quoteChecklist.items.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" strokeWidth={2.6} />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* The documents sit beside the form, not behind its submit
                    button: QA screens a supplier on paperwork before price. */}
                <EvidencePack className={kit.docs} />
              </div>
              <QuoteForm
                title={page.quoteChecklist.formTitle}
                compact
                defaultProduct={page.quoteChecklist.defaultProduct}
              />
            </div>
          </section>
        ) : null}

        <Questions title="Buyer FAQs" faqs={page.faqs} />

        <section className={`${kit.section} ${kit.tint}`}>
          <div className={base.wrap}>
            <div className={kit.head}>
              <h2 data-reveal>
                <SplitWords text="Related procurement paths" styles={base} />
              </h2>
            </div>
            <ul className={kit.links}>
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              ...landingPageJsonLd(page)["@graph"],
              breadcrumbJsonLd(breadcrumbItems),
            ],
          }),
        }}
      />
        {landingSpec ? (
          <script
            type="application/ld+json"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                productSpecJsonLd(landingSpec.name, landingSpec.spec, absoluteUrl(`/${page.slug}`)),
              ).replace(/</g, "\\u003c"),
            }}
          />
        ) : null}
        <StickyQuoteBar href={rfqHref} productName={page.kicker} />
      </main>
    </RevealRoot>
  );
}
