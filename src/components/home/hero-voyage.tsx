"use client";

import { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitWords } from "./split-words";
import styles from "./home.module.css";

/**
 * The opening scene, driven by the page scroll: a container leaves the ship,
 * its doors open, the inside sweats, and a sachet dries the air.
 *
 * The ship, sachet and container interior are illustrations, not plant photos,
 * and nothing on the page presents them as our own site. All the copy is server
 * rendered. The scene code (a hand-written WebGL container, no library) loads
 * on the visitor's first move, since nothing in it shows before they scroll;
 * without it, or under reduced motion, the same three messages stack as
 * ordinary panels.
 */
const SHIP_ALT = "Container ship at sea at dusk";
const ship = getImageProps({ src: "/home/ship.webp", alt: SHIP_ALT, fill: true, sizes: "93vw" }).props;
// Phones see a 390px slice of the scene, so they get that slice as its own
// file: sharper than the full picture and half the bytes. voyage-scene.ts knows
// the crop.
const shipPhone = getImageProps({ src: "/home/ship-phone.webp", alt: SHIP_ALT, fill: true, sizes: "400px" }).props;

export function HeroVoyage() {
  const stageRef = useRef<HTMLElement>(null);
  // Everything past the first screen of this scene waits for the page itself:
  // the interior, the blurred ship, the sachet and the scene code.
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const signs = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
    const stopListening = () => signs.forEach((sign) => window.removeEventListener(sign, arm));
    const arm = () => {
      stopListening();
      setArmed(true);
    };
    signs.forEach((sign) => window.addEventListener(sign, arm, { passive: true }));
    // A reload or a jump link can land part-way down with no event to follow.
    const landed = requestAnimationFrame(() => {
      if (window.scrollY > 0) arm();
    });
    return () => {
      cancelAnimationFrame(landed);
      stopListening();
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!armed || !stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("./voyage-scene")
      .then(({ startVoyage }) => {
        if (!cancelled) stop = startVoyage(stage, styles.scene);
      })
      // A failed chunk leaves the ship and headline in place, which still works.
      .catch(() => {});
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [armed]);

  return (
    <section className={styles.stage} id="hero" data-nav="dark" data-armed={armed ? "" : undefined} ref={stageRef}>
      <div className={styles.pin} data-v="pin">
        <div className={styles.scenery}>
          {armed ? (
            <Image
              className={`${styles.layer} ${styles.inside}`}
              data-v="inside"
              src="/home/container-inside.webp"
              alt=""
              fill
              sizes="(max-width: 760px) 600px, 108vw"
              loading="eager"
            />
          ) : null}
          <picture>
            <source media="(max-width: 760px)" srcSet={shipPhone.srcSet} sizes={shipPhone.sizes} />
            <img
              {...ship}
              alt={SHIP_ALT}
              className={`${styles.layer} ${styles.ship}`}
              data-v="ship"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          {armed ? (
            <Image
              className={`${styles.layer} ${styles.ship} ${styles.shipSoft}`}
              data-v="soft"
              src="/home/ship-soft.webp"
              alt=""
              fill
              sizes="640px"
              loading="eager"
            />
          ) : null}
        </div>
        <div className={`${styles.layer} ${styles.shade}`} data-v="shade" />
        <canvas className={styles.canvas} data-v="rain" aria-hidden="true" />
        <div className={styles.sachet} data-v="sachet" role="img" aria-label="White silica gel sachet, illustration">
          <span className={styles.string} />
        </div>

        <div className={`${styles.say} ${styles.sayFirst}`} data-in="-1" data-out=".075">
          <h1>
            <SplitWords text="Industrial silica gel for cargo that has to arrive dry." water />
          </h1>
          <p>
            Sachets, beads, and container strips straight from our factory. No minimum order, and SDS, COA and export
            documents with every shipment.
          </p>
          <div className={styles.actions}>
            <Link href="/request-a-quote" className={`${styles.button} ${styles.primary}`}>
              Request a quote
              <ArrowRight className={styles.icon} aria-hidden="true" />
            </Link>
            <Link href="/samples" className={`${styles.button} ${styles.ghost}`}>
              Get free samples
            </Link>
          </div>
        </div>
        <div className={styles.say} data-in=".322" data-out=".415">
          <h2>
            <SplitWords text="At sea, the container starts to sweat." water />
          </h2>
          <p>Warm air meets cold steel. Water drips onto your cartons.</p>
        </div>
        <div className={styles.say} data-in=".42" data-out="2">
          <h2>
            <SplitWords text="So the silica gel goes in first." />
          </h2>
          <p>It pulls the moisture out of the air, and your cargo arrives dry.</p>
        </div>
      </div>
    </section>
  );
}
