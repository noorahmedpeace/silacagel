import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import base from "./base.module.css";
import styles from "./hub.module.css";

// Real proportions between sizes; each one jumps to the product it belongs to.
const LINEUP = [
  { image: "05", label: "0.5 g", scale: 0.18, width: 540 },
  { image: "1", label: "1 g", scale: 0.245, width: 518 },
  { image: "2", label: "2 g", scale: 0.335, width: 448 },
  { image: "3", label: "3 g", scale: 0.42, width: 475 },
  { image: "5", label: "5 g", scale: 0.54, width: 616 },
];

// How wide each sachet is drawn, so a 25px picture is not fetched at 640px.
const drawnWidth = (item: (typeof LINEUP)[number], shelf: number) => Math.ceil((shelf * item.scale * item.width) / 1080);

export function FormatLineup({ productCount }: { productCount: number }) {
  return (
    <section className={styles.hero} data-nav="dark">
      <div className={`${base.wrap} ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <h1>Choose the right moisture control format for your workflow.</h1>
          <p>
            Every format in one place, from <Link href="/silica-gel-packets">sachets</Link> to{" "}
            <Link href="/shipping-container-desiccant-supplier">container strips</Link> and{" "}
            <Link href="/bulk-silica-gel-desiccant">bulk supply</Link>. Open a category for specs and pricing, or start
            with <Link href="/silica-gel">how silica gel works</Link>.
          </p>
          <div className={styles.actions}>
            <a className={`${base.button} ${base.primary}`} href="#catalogue">
              See all {productCount} products
            </a>
            <Link className={`${base.button} ${base.ghost}`} href="/pricing">
              See indicative prices
            </Link>
          </div>
        </div>
        <div className={styles.lineup} role="group" aria-label="Jump to a size">
          {LINEUP.map((item, index) => (
            <a
              key={item.label}
              href="#retail-sachets"
              className={styles.lineupItem}
              style={{ "--h": item.scale, "--i": index } as CSSProperties}
            >
              <Image
                src={`/home/sizes/${item.image}.webp`}
                alt={`${item.label} silica gel sachet`}
                width={item.width}
                height={1080}
                sizes={`(max-width: 760px) ${drawnWidth(item, 290)}px, ${drawnWidth(item, 720)}px`}
                loading="eager"
              />
              <span>{item.label}</span>
            </a>
          ))}
          <a
            href="#container-strips"
            className={`${styles.lineupItem} ${styles.lineupStrip}`}
            style={{ "--h": 1, "--i": LINEUP.length } as CSSProperties}
          >
            <i aria-hidden="true" />
            <Image
              src="/home/sizes/strip.webp"
              alt="Container desiccant strip hanging from a rail"
              width={236}
              height={1080}
              sizes="(max-width: 760px) 62px, 160px"
              loading="eager"
            />
            <span>1-5 kg strips</span>
          </a>
        </div>
      </div>
    </section>
  );
}
