"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { priceOptions, whatsappNumber } from "@/lib/product-data";
import styles from "./home.module.css";

// `scale` keeps the packs in proportion to each other. The pictures are drawn
// from the real packs, so their alt text says so.
const SIZES = [
  { value: "0.5", unit: "g", tab: "0.5 g", image: "05", width: 540, scale: 0.48, name: "0.5 g silica gel sachet" },
  { value: "1", unit: "g", tab: "1 g", image: "1", width: 518, scale: 0.56, name: "1 g silica gel sachet" },
  { value: "2", unit: "g", tab: "2 g", image: "2", width: 448, scale: 0.66, name: "2 g silica gel sachet" },
  { value: "3", unit: "g", tab: "3 g", image: "3", width: 475, scale: 0.74, name: "3 g silica gel sachet" },
  { value: "4", unit: "g", tab: "4 g", image: "4", width: 659, scale: 0.84, name: "4 g silica gel sachet" },
  { value: "5", unit: "g", tab: "5 g", image: "5", width: 616, scale: 0.92, name: "5 g silica gel sachet" },
  { value: "1-5", unit: "kg", tab: "1-5 kg strip", image: "strip", width: 236, scale: 1.12, name: "Container strip with hook" },
  { value: "Your logo", unit: "", tab: "Your logo", image: "logo", width: 616, scale: 0.98, name: "Silica gel sachet with a panel reading your logo here" },
];
const LOGO = SIZES.length - 1;

// The published PKR rate, from the same list the calculator reads.
const PRICE_LABELS: Record<string, string> = { "1-5 kg strip": "1 kg strip" };

function priceOf(tab: string) {
  const label = PRICE_LABELS[tab] ?? tab.replace(" g", " gm");
  const option = priceOptions.find((item) => item.label === label);
  if (!option) return null;
  const digits = option.unitPrice < 100 ? 2 : 0;
  return `PKR ${option.unitPrice.toLocaleString("en-PK", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

const whatsapp = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export function SizeRail() {
  const railRef = useRef<HTMLUListElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent([...rail.children].indexOf(entry.target));
        }
      },
      { root: rail, rootMargin: "0px -48% 0px -48%" },
    );
    [...rail.children].forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // Off-screen slides never count as visible, so load every picture once the
  // section is close. Pressing a size then never shows an empty space.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  // Keep the chosen size in sight in the phone's scrolling row of buttons.
  useEffect(() => {
    const tabs = tabsRef.current;
    const tab = tabs?.children[current] as HTMLElement | undefined;
    if (!tabs || !tab) return;
    tabs.scrollTo({ left: tab.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [current]);

  const size = SIZES[current];
  const price = priceOf(size.tab);
  const isLogo = current === LOGO;
  const isStrip = size.image === "strip";

  const goTo = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const next = Math.max(0, Math.min(SIZES.length - 1, index));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: next * rail.clientWidth, behavior: calm ? "auto" : "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    goTo(current + step);
  };

  return (
    <>
      <ul className={styles.rail} ref={railRef} tabIndex={0} aria-label="Sizes" onKeyDown={onKeyDown}>
        {SIZES.map((size, index) => (
          <li
            key={size.tab}
            className={[
              styles.size,
              index === current ? styles.active : "",
              index === 0 ? styles.smallest : "",
              size.image === "strip" ? styles.strip : "",
              index === LOGO ? styles.logoFace : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className={styles.sizeFace}>
              <strong>
                {size.value}
                {size.unit ? <small>{size.unit}</small> : null}
              </strong>
              <Image
                src={`/home/sizes/${size.image}.webp`}
                alt={size.name}
                width={size.width}
                height={1080}
                sizes="300px"
                loading={near ? "eager" : "lazy"}
                style={{ "--h": size.scale } as CSSProperties}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className={`${styles.wrap} ${styles.sizeNav}`}>
        <div className={styles.arrows}>
          <button type="button" aria-label="Previous size" disabled={current === 0} onClick={() => goTo(current - 1)}>
            <ArrowLeft className={styles.icon} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.sizeTabs} ref={tabsRef} role="group" aria-label="Pick a size">
          {SIZES.map((size, index) => (
            <button key={size.tab} type="button" aria-pressed={index === current} onClick={() => goTo(index)}>
              {size.tab}
            </button>
          ))}
        </div>
        <div className={styles.arrows}>
          <button
            type="button"
            aria-label="Next size"
            disabled={current === SIZES.length - 1}
            onClick={() => goTo(current + 1)}
          >
            <ArrowRight className={styles.icon} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={`${styles.wrap} ${styles.buy}`}>
        <p aria-live="polite">
          {isLogo ? (
            <>
              <b>Your logo on every sachet</b>
              <span>Send your artwork for a price. Printing takes 5 to 10 days after you approve it.</span>
            </>
          ) : (
            <>
              <b>{isStrip ? `1 kg strip, ${price} each` : `${size.tab} sachet, ${price} each`}</b>
              <span>No minimum order. The rate drops with quantity.</span>
            </>
          )}
        </p>
        <div>
          <a
            className={`${styles.button} ${styles.primary}`}
            href={whatsapp(
              isLogo
                ? "Hello, I want silica gel sachets printed with my logo.\nSachet size:\nQuantity:\nDelivery city / country:"
                : `Hello, I want to buy ${isStrip ? "container desiccant strips (1-5 kg)" : `${size.tab} silica gel sachets`}.\nQuantity:\nDelivery city / country:`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="whatsapp_click"
          >
            {isLogo ? "Order with my logo" : "Buy now"}
          </a>
          {isLogo ? (
            <Link className={`${styles.button} ${styles.outline}`} href="/private-label">
              See private label
            </Link>
          ) : (
            <button type="button" className={`${styles.button} ${styles.outline} ${styles.logoButton}`} onClick={() => goTo(LOGO)}>
              Add your logo
            </button>
          )}
        </div>
      </div>
    </>
  );
}
