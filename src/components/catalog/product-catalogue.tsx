"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { addToCart, removeFromCart } from "@/lib/quote-cart";
import { useQuoteCart } from "@/lib/use-quote-cart";
import base from "./base.module.css";
import { catalogueEntries, GROUPS, whatsappLink, type CatalogueEntry, type Group } from "./catalogue-entries";
import styles from "./hub.module.css";
import { tidy } from "./tidy";

type Filter = Group | "All";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const countFor = (filter: Filter) =>
  filter === "All" ? catalogueEntries.length : catalogueEntries.filter((entry) => entry.group === filter).length;
// A filter with nothing behind it is never offered.
const FILTERS: Filter[] = ["All", ...GROUPS.filter((group) => countFor(group) > 0)];

function gridLayout(filter: Filter, count: number) {
  if (filter === "All") return styles.all;
  if (count === 1) return styles.one;
  return count === 4 ? styles.four : styles.few;
}

function quoteMessage({ product }: CatalogueEntry) {
  return [
    "Hello, I want a quote from DryGelWorld.",
    `Product: ${product.name}`,
    ...(product.categoryPath ? [`Category: ${product.categoryPath.join(" > ")}`] : []),
    ...(product.colorOptions ? [`Colors: ${product.colorOptions.join(" / ")}`] : []),
    `Sizes: ${(product.sizeOptions ?? product.featuredSizes).join(", ")}`,
  ];
}

function ProductCard({ entry, hidden, inQuote, eager }: { entry: CatalogueEntry; hidden: boolean; inQuote: boolean; eager: boolean }) {
  const { product, slug } = entry;
  const href = `/products/${slug}`;
  const square = entry.frame === "square";
  return (
    <article
      id={slug}
      className={`${styles.card}${square ? ` ${styles.square}` : ""}${entry.frame === "whole" ? ` ${styles.whole}` : ""}`}
      hidden={hidden}
      style={{ viewTransitionName: `product-${slug}` }}
    >
      {/* The picture is the most-clicked part of a card, so it is a link too;
          keyboard and screen-reader users get the named link below instead. */}
      <Link href={href} className={styles.picture} tabIndex={-1} aria-hidden="true">
        <Image
          src={entry.image}
          alt={entry.alt}
          fill
          sizes={
            square
              ? "(max-width: 760px) 112px, (max-width: 1180px) 50vw, 330px"
              : "(max-width: 760px) 112px, (max-width: 1180px) 50vw, 680px"
          }
          loading={eager ? "eager" : "lazy"}
        />
      </Link>
      <div className={styles.body}>
        <h2>
          <Link href={href}>{tidy(product.name)}</Link>
        </h2>
        <p className={styles.sizes}>
          {product.featuredSizes.map((size, index) => (
            <Fragment key={size}>
              {index > 0 ? ", " : null}
              <span className={base.nowrap}>{size}</span>
            </Fragment>
          ))}
        </p>
        <details className={styles.quick}>
          <summary>
            <Plus aria-hidden="true" strokeWidth={2.2} />
            Quick details
          </summary>
          <p>{tidy(product.summary)}</p>
          <dl>
            {product.attributes?.["Powder Type"] ? (
              <div>
                <dt>Powder</dt>
                <dd>{product.attributes["Powder Type"]}</dd>
              </div>
            ) : null}
            {product.colorOptions ? (
              <div>
                <dt>Colors</dt>
                <dd>{product.colorOptions.join(", ")}</dd>
              </div>
            ) : null}
            <div>
              <dt>Lead time</dt>
              <dd>{tidy(product.leadTime)}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{tidy(product.categoryPath?.join(", ") ?? product.eyebrow)}</dd>
            </div>
          </dl>
        </details>
        <div className={styles.cardActions}>
          <Link href={href} className={styles.viewLink}>
            View product page
            <ArrowRight className={base.icon} aria-hidden="true" />
          </Link>
          <div>
            <button
              type="button"
              className={styles.addButton}
              aria-pressed={inQuote}
              onClick={() => (inQuote ? removeFromCart(slug) : addToCart({ name: product.name, slug }))}
            >
              {inQuote ? "Added" : "Add to quote"}
            </button>
            <a
              className={styles.chatButton}
              href={whatsappLink(quoteMessage(entry))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp about ${tidy(product.name)}`}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductCatalogue() {
  const [filter, setFilter] = useState<Filter>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<ViewTransition | null>(null);
  const cart = useQuoteCart();

  const choose = (next: Filter) => {
    const apply = () => {
      flushSync(() => setFilter(next));
      // The list got shorter: bring its start back under the filter bar.
      const section = sectionRef.current;
      if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView({ behavior: "instant" });
    };
    if (!calm() && document.startViewTransition) {
      const root = document.documentElement;
      root.toggleAttribute("data-filtering", true);
      const move = document.startViewTransition(apply);
      moveRef.current = move;
      move.finished.finally(() => {
        // A second quick press starts its own move, which then clears the mark.
        if (moveRef.current === move) root.removeAttribute("data-filtering");
      });
    } else apply();
    const bar = barRef.current;
    const button = bar?.querySelector<HTMLElement>(`[data-filter="${next}"]`);
    if (bar && button && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({
        left: button.offsetLeft - (bar.clientWidth - button.offsetWidth) / 2,
        behavior: calm() ? "auto" : "smooth",
      });
    }
  };

  // A size picked in the hero always finds its card, even while a filter hides it.
  useEffect(() => {
    const showTarget = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const card = link && document.getElementById(link.hash.slice(1));
      if (card?.hidden) flushSync(() => setFilter("All"));
    };
    document.addEventListener("click", showTarget, true);
    return () => document.removeEventListener("click", showTarget, true);
  }, []);

  const shown = countFor(filter);

  return (
    <section className={styles.catalogue} data-live="" id="catalogue" ref={sectionRef} aria-label="Products">
      <div className={base.wrap}>
        <div className={styles.filterBar}>
          <div className={styles.filters} ref={barRef} role="group" aria-label="Filter products by category">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                data-filter={item}
                aria-pressed={item === filter}
                onClick={() => choose(item)}
              >
                {item} <small>{countFor(item)}</small>
              </button>
            ))}
          </div>
        </div>
        <p className={base.srOnly} role="status">
          {filter === "All" ? "" : `${shown} ${shown === 1 ? "product" : "products"} shown`}
        </p>
        <div className={`${styles.grid} ${gridLayout(filter, shown)}`}>
          {catalogueEntries.map((entry, index) => (
            <ProductCard
              key={entry.slug}
              entry={entry}
              hidden={filter !== "All" && entry.group !== filter}
              inQuote={cart.some((item) => item.slug === entry.slug)}
              eager={index < 2}
            />
          ))}
        </div>
      </div>
      <QuoteTray />
    </section>
  );
}

/** The buyer's list, one tap from a single message or a single form. */
function QuoteTray() {
  const cart = useQuoteCart();
  if (cart.length === 0) return null;
  const pictures = cart
    .flatMap((item) => catalogueEntries.find((entry) => entry.slug === item.slug)?.image ?? [])
    .slice(-3);
  return (
    <div className={styles.tray} data-quote-tray="">
      <div className={styles.trayPictures} aria-hidden="true">
        {pictures.map((src) => (
          <Image key={src} src={src} alt="" width={40} height={40} />
        ))}
      </div>
      <p role="status">
        {cart.length} {cart.length === 1 ? "product" : "products"} in your quote
      </p>
      <a
        className={styles.trayChat}
        href={whatsappLink([
          "Hello, I want a quote from DryGelWorld.",
          "Products:",
          ...cart.map((item) => `- ${item.name}`),
        ])}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp the list
      </a>
      <Link className={`${base.button} ${base.primary}`} href="/request-a-quote?cart=1">
        Request a quote
      </Link>
    </div>
  );
}
