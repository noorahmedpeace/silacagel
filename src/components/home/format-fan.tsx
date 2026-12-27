"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./home.module.css";

const FORMATS = [
  {
    name: "Silica gel sachets",
    size: "0.5g - 20g",
    text: "Silica gel sachets for cartons, unit packs, electronics, and leather, with printed private-label options.",
    href: "/silica-gel-packets",
    link: "View silica gel packets",
    image: "/products/format-sachets.webp",
    position: "50% 60%",
  },
  {
    name: "Paper sachets",
    size: "1g - 20g",
    text: "Breathable kraft paper sachets for food-adjacent, pharmaceutical, and general carton packing.",
    href: "/products/paper-sachets",
    link: "View paper sachets",
    image: "/products/catalog-kraft-indicating.webp",
    position: "60% 50%",
  },
  {
    name: "Indicating silica gel",
    size: "Orange & blue",
    text: "Beads that change colour as they saturate, so QC can read moisture state without instruments.",
    href: "/orange-silica-gel-supplier",
    link: "View indicating gel",
    image: "/home/indicating-beads.webp",
    position: "50% 50%",
  },
  {
    name: "Container strips",
    size: "1 - 5 kg",
    text: "High-capacity hanging strips that control container rain and condensation on long sea-freight routes.",
    href: "/container-desiccant-strips",
    link: "View container strips",
    image: "/products/format-container-strips.webp",
    position: "30% 50%",
  },
  {
    name: "Bulk silica gel beads",
    size: "1 - 25 kg",
    text: "Loose silica gel by the kg in sacks, drums, and jumbo bags for repackers and volume buyers.",
    href: "/bulk-silica-gel-desiccant",
    link: "View bulk beads",
    image: "/products/format-bulk-beads.webp",
    position: "50% 50%",
  },
  {
    name: "Desiccant dispensers",
    size: "Up to 250/min",
    text: "Machines that cut and place sachets on the packing line, for buyers running high-volume production.",
    href: "/dispensers",
    link: "View dispensers",
    image: "/dispenser-dt1200.webp",
    position: "60% 40%",
  },
];

/** Six formats as one fan: the one under the pointer or focus opens. On phones
 *  they become a swipe row where every card is already open. */
export function FormatFan() {
  const [open, setOpen] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step || !(event.target instanceof HTMLButtonElement)) return;
    event.preventDefault();
    const next = (open + step + FORMATS.length) % FORMATS.length;
    setOpen(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("h3 button")[next]?.focus();
  };

  return (
    <div className={`${styles.fan} ${styles.rise}`} data-reveal onKeyDown={onKeyDown}>
      {FORMATS.map((format, index) => (
        <article
          key={format.name}
          className={index === open ? styles.active : undefined}
          onClick={() => setOpen(index)}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setOpen(index);
          }}
        >
          <Image
            src={format.image}
            alt={format.name}
            fill
            sizes="(max-width: 1023px) 420px, 52vw"
            style={{ objectPosition: format.position }}
          />
          <h3>
            <button type="button" aria-expanded={index === open} onFocus={() => setOpen(index)}>
              {format.name}
            </button>
          </h3>
          <div className={styles.formatDetail}>
            <b>{format.size}</b>
            <p>{format.text}</p>
            <Link href={format.href}>
              {format.link}
              <ArrowRight className={styles.icon} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
