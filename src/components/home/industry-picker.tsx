"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

export type Industry = { name: string; description: string; href: string; image: string };

/** Hover, focus or a first tap shows an industry; the next tap opens its page. */
export function IndustryPicker({ industries }: { industries: Industry[] }) {
  const [current, setCurrent] = useState(0);
  const touchedClosed = useRef(false);

  return (
    <div className={styles.industryPick}>
      <ul>
        {industries.map((industry, index) => (
          <li key={industry.name}>
            <Link
              href={industry.href}
              className={index === current ? styles.active : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setCurrent(index);
              }}
              onPointerDown={(event) => {
                touchedClosed.current = event.pointerType !== "mouse" && index !== current;
              }}
              onFocus={() => setCurrent(index)}
              onClick={(event) => {
                if (touchedClosed.current) event.preventDefault();
                touchedClosed.current = false;
                setCurrent(index);
              }}
            >
              <h3>
                <span>{industry.name}</span>
              </h3>
              <small>{industry.description}</small>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`${styles.industryView} ${styles.photoReveal}`} data-reveal>
        {industries.map((industry, index) => (
          <Image
            key={industry.name}
            src={industry.image}
            alt={industry.name}
            fill
            sizes="(max-width: 760px) 100vw, 54vw"
            className={index === current ? styles.active : undefined}
          />
        ))}
      </div>
    </div>
  );
}
