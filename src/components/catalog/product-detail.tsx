import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { orderSteps } from "@/components/how-to-order";
import { SplitWords } from "@/components/ui/split-words";
import { afterYouSend } from "@/lib/after-you-send";
import { getCrossSell } from "@/lib/cross-sell";
import { documents as documentRegistry } from "@/lib/document-registry";
import { displayPhone, whatsappNumber, type ProductItem } from "@/lib/product-data";
import {
  procurementDetails,
  productClusters,
  productDocuments,
  productFacts,
  productFaqs,
  productOfferPricing,
  productPanelPictures,
  productPlainNames,
} from "@/lib/product-page-data";
import { getProductSpec, SPEC_BRAND, SPEC_LABELS, type ProductSpec } from "@/lib/product-spec";
import base from "./base.module.css";
import { catalogueEntries } from "./catalogue-entries";
import { DetailRow, DetailRows } from "./detail-rows";
import styles from "./detail.module.css";
import { FaqSection } from "./faq-section";
import { ProductOptions, ProductOptionsProvider, ProductQuoteForm } from "./product-options";
import { tidy } from "./tidy";

const SPEC_GROUPS: { title: string; keys: (keyof ProductSpec)[] }[] = [
  {
    title: "Product",
    keys: ["productType", "material", "color", "indicating", "sizes", "weight", "packaging", "privateLabel"],
  },
  { title: "Use and performance", keys: ["application", "industries", "adsorptionCapacity", "shelfLife"] },
  {
    title: "Documents and trade",
    keys: ["certifications", "sds", "coa", "countryOfOrigin", "hsCode", "moq", "leadTime", "incoterms", "exportMarkets"],
  },
];
const specLabel = new Map(SPEC_LABELS.map(({ key, label }) => [key, label]));

const quoteHelpers = [
  "Correct department route before the RFQ leaves",
  "Product format, size, and packing style",
  "Quantity, MOQ target, and repeat volume",
  "Destination country, port, and Incoterms",
  "SDS, COA, ISO, and private-label needs",
];

const titleOf = (product: ProductItem) => tidy(product.heroTitle ?? product.name);

/** Keeps a range such as "0.5g-20g", "1-5 kg" or "24-36 months" on one line. */
function withWholeRanges(text: string): ReactNode {
  return text.split(/(\d[\d.]*g?-\d+(?: ?kg|g| months| years|%[^,]*)?)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className={base.nowrap}>
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** "HS code 2811.22. Shelf life 24-36 months": the row's one-line answer. */
function specAnswer(spec: ProductSpec) {
  const code = tidy(spec.hsCode).match(/^[\d.]+(?:(?: or |, | \/ )[\d.]+)*/)?.[0] ?? tidy(spec.hsCode);
  if (spec.shelfLife.startsWith("N/A")) return `HS code ${code}`;
  const life = tidy(spec.shelfLife).replace(/^Typically /, "").split(/ in | when /)[0];
  return `HS code ${code}. Shelf life ${life}`;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={styles.bullets}>
      {items.map((item) => (
        <li key={item}>{tidy(item)}</li>
      ))}
    </ul>
  );
}

function SpecTables({ product, spec }: { product: ProductItem; spec: ProductSpec }) {
  const identity: [string, string][] = [
    ["Brand", SPEC_BRAND],
    ["Product name", tidy(product.name)],
    ["Category", tidy(product.categoryPath?.join(", ") ?? product.eyebrow)],
  ];
  return SPEC_GROUPS.map((group, index) => (
    <table key={group.title}>
      <caption>{group.title}</caption>
      <tbody>
        {[
          ...(index === 0 ? identity : []),
          ...group.keys.map((key): [string, string] => [specLabel.get(key) ?? key, tidy(spec[key])]),
        ].map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ));
}

function DocumentsRow({ product }: { product: ProductItem }) {
  const files = (productDocuments[product.slug] ?? []).flatMap((id) => {
    const file = documentRegistry.find((doc) => doc.id === id);
    return file?.available ? [file] : [];
  });
  if (files.length > 0) {
    return (
      <DetailRow title="Documents" answer="SDS, TDS, COA and ISO certificate, open to download">
        <h3>Open and download freely.</h3>
        <ul className={styles.files}>
          {files.map((file) => (
            <li key={file.id}>
              <a href={file.fileHref} target="_blank" rel="noopener noreferrer">
                {tidy(file.title)}
              </a>
            </li>
          ))}
        </ul>
        <p>Batch-specific COAs are matched to your order at the RFQ stage.</p>
        <Link href="/documentation" className={base.textLink}>
          All documents and ISO details
        </Link>
      </DetailRow>
    );
  }
  const { documents } = procurementDetails[product.slug];
  // Sourced goods say so on the closed row: a buyer must not have to open it.
  const sourced = documents[0].startsWith("Sourced");
  return (
    <DetailRow title="Documents" answer={documents.join(sourced ? ". " : ", ")}>
      <h3>Request documents early.</h3>
      <BulletList items={documents} />
      <Link href="/documentation" className={base.textLink}>
        Open document hub
      </Link>
    </DetailRow>
  );
}

function OrderRow({ product }: { product: ProductItem }) {
  const { moq, sample } = procurementDetails[product.slug];
  const price = productOfferPricing[product.slug];
  return (
    <DetailRow title="How to order, it takes 1 minute" answer="No minimum order. Reply usually within the hour.">
      <ol className={styles.steps}>
        {orderSteps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <dl className={styles.terms}>
        <div>
          <dt>Quote basis</dt>
          <dd>{tidy(product.priceBand)}</dd>
        </div>
        {price ? (
          <div>
            <dt>Indicative export reference</dt>
            <dd>
              USD {price.lowPrice} to {price.highPrice} per unit, ex-factory. <Link href="/pricing">Full price list</Link>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Lead time</dt>
          <dd>{tidy(product.leadTime)}</dd>
        </div>
        <div>
          <dt>Minimum order</dt>
          <dd>{tidy(moq)}</dd>
        </div>
        <div>
          <dt>Samples</dt>
          <dd>{tidy(sample)}</dd>
        </div>
      </dl>
      <p>No account, no checkout, every order starts with a quick inquiry.</p>
      <p className={styles.nextLinks}>
        <Link href={`/request-a-quote?product=${encodeURIComponent(product.name)}`} className={base.textLink}>
          Request a quote
        </Link>
        <Link href="/pricing" className={base.textLink}>
          See indicative prices
        </Link>
        <Link href="/worldwide-supply" className={base.textLink}>
          Worldwide supply, FOB Karachi
        </Link>
      </p>
    </DetailRow>
  );
}

function RelatedProducts({ product }: { product: ProductItem }) {
  const items = getCrossSell(product.slug);
  const cluster = productClusters[product.slug];
  const links = [
    ...(cluster?.guides ?? []),
    ...(cluster?.compare ? [cluster.compare] : []),
    ...(cluster?.industry ? [cluster.industry] : []),
    ...procurementDetails[product.slug].related,
  ].filter((link, index, all) => all.findIndex((other) => other.href === link.href) === index);
  return (
    <section className={styles.related}>
      <div className={base.wrap}>
        <h2 data-reveal>
          <SplitWords text="Complete the moisture-control program." styles={base} />
        </h2>
        <ul className={`${styles.relatedProducts}${items.length === 2 ? ` ${styles.pair}` : ""}`}>
          {items.map((item) => {
            const picture = catalogueEntries.find((entry) => entry.slug === item.slug);
            return (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`}>
                  <span className={`${styles.relatedPicture}${picture?.frame ? ` ${styles.contain}` : ""}`}>
                    <Image
                      src={picture?.image ?? item.heroImage}
                      alt={picture?.alt ?? item.name}
                      fill
                      sizes="(max-width: 760px) 104px, (max-width: 1023px) 50vw, 600px"
                    />
                  </span>
                  <h3>
                    {withWholeRanges(titleOf(item))}
                    <ArrowRight className={base.icon} aria-hidden="true" />
                  </h3>
                  {item.useCaseLine ? <p>{tidy(item.useCaseLine)}</p> : null}
                </Link>
              </li>
            );
          })}
        </ul>
        <h3 className={styles.guidesHeading}>Related guides, comparison, and industry pages.</h3>
        <ul className={styles.guides}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function QuoteSection({ product }: { product: ProductItem }) {
  return (
    <section id="quote-form" className={styles.quote}>
      <div className={base.wrap}>
        <div>
          <h2 data-reveal>
            <SplitWords text="Send your requirement straight to WhatsApp." styles={base} />
          </h2>
          <p>Chat with the export desk, or send the form.</p>
          <ol>
            {afterYouSend.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                {item.text}
              </li>
            ))}
          </ol>
          <a
            className={`${base.button} ${base.ghost}`}
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {displayPhone}
          </a>
          <details>
            <summary>What makes a quote faster</summary>
            <BulletList items={quoteHelpers} />
          </details>
        </div>
        <ProductQuoteForm title={`Quote for ${productPlainNames[product.slug] ?? tidy(product.shortName)}`} productName={product.name} />
      </div>
    </section>
  );
}

export function ProductDetail({ product }: { product: ProductItem }) {
  const { slug } = product;
  const procurement = procurementDetails[slug];
  const spec = getProductSpec(slug);
  const cards = slug === "humidity-indicator-cards";
  const caption = product.galleryImages?.[0]?.label;

  return (
    <ProductOptionsProvider>
      <section className={styles.split} data-split="">
        <div className={styles.panelColumn}>
          <div className={styles.panel}>
            <div className={styles.pictures}>
              {productPanelPictures[slug].map((picture, index) => (
                <Image
                  key={picture.src}
                  src={picture.src}
                  alt={picture.alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 75vw"
                  className={picture.contain ? styles.contain : undefined}
                  style={{ objectPosition: picture.position }}
                  preload={index === 0}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? undefined : "lazy"}
                />
              ))}
            </div>
          </div>
        </div>
        <div className={styles.text}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
          </nav>
          <h1>{withWholeRanges(titleOf(product))}</h1>
          {product.heroTitle ? <p className={styles.line}>Product line: {tidy(product.name)}</p> : null}
          <p className={styles.summary}>{tidy(product.summary)}</p>
          <ProductOptions
            groups={[
              { label: cards ? "Spot layout" : "Size", options: product.featuredSizes },
              ...(product.colorOptions
                ? [{ label: cards ? "Chemistry" : "Colour", options: product.colorOptions }]
                : []),
            ]}
            productName={product.name}
            productSlug={slug}
            message={["Hello, I want to purchase Dry Gel World.", `Product: ${product.name}`]}
          />
          <dl className={styles.facts}>
            {productFacts[slug].map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <DetailRows>
            <DetailRow
              title="Sizes and materials"
              answer={tidy(spec?.sizes ?? product.featuredSizes.join(", "))}
              packing
            >
              <h3>Specifications buyers need before quote.</h3>
              <div className={styles.skus}>
                {procurement.skuRows.map((row) => (
                  <div key={`${row.size}-${row.fit}`}>
                    <b>{tidy(row.size)}</b>
                    <p>{tidy(row.fit)}</p>
                    <small>
                      {tidy(row.material)}. {tidy(row.pack)}.
                    </small>
                  </div>
                ))}
              </div>
              {caption ? (
                <figure>
                  <Image
                    src={product.heroImage}
                    alt={product.name}
                    width={1080}
                    height={629}
                    sizes="(max-width: 1023px) 92vw, 640px"
                  />
                  <figcaption>{tidy(caption)}</figcaption>
                </figure>
              ) : null}
              <h3>How it can be supplied</h3>
              <BulletList items={product.packingOptions} />
            </DetailRow>

            <DetailRow title="Where it is used" answer={tidy(spec?.industries ?? product.useCases.join(", "))}>
              <p>{tidy(product.description)}</p>
              <h3>Where it fits best</h3>
              <BulletList items={product.useCases} />
            </DetailRow>

            {spec ? (
              <DetailRow title="Full specifications" answer={withWholeRanges(specAnswer(spec))}>
                <h3>{tidy(product.name)}: full spec sheet</h3>
                <p>
                  Standard B2B attributes for importers and distributors. There is no minimum order quantity, stock
                  dispatches within 24 hours, and the technical documents are published below. Only the final price is
                  quoted per order.
                </p>
                <SpecTables product={product} spec={spec} />
              </DetailRow>
            ) : null}

            <DocumentsRow product={product} />

            <DetailRow title="Packaging and private label" answer={tidy(procurement.packaging.slice(0, 3).join(", "))} packing>
              <h3>Match supply format to the buyer.</h3>
              <BulletList items={procurement.packaging} />
              <Link href="/private-label" className={base.textLink}>
                Plan private label
              </Link>
            </DetailRow>

            <OrderRow product={product} />
          </DetailRows>
        </div>
      </section>

      <FaqSection
        title={`Questions buyers ask about ${productPlainNames[slug] ?? tidy(product.shortName)}.`}
        faqs={(productFaqs[slug] ?? []).map(({ q, a }) => ({ question: q, answer: a }))}
      >
        <Link href="/faq" className={base.textLink}>
          All buyer questions
        </Link>
      </FaqSection>
      <RelatedProducts product={product} />
      <QuoteSection product={product} />
    </ProductOptionsProvider>
  );
}
