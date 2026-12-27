"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { QuoteForm } from "@/components/quote-form";
import base from "./base.module.css";
import { whatsappLink } from "./catalogue-entries";
import styles from "./detail.module.css";

type Picks = Record<string, string>;
const PicksContext = createContext<{ picks: Picks; pick: (label: string, value: string) => void }>({
  picks: {},
  pick: () => {},
});

/** Holds the size and colour a buyer picks, so the WhatsApp message and the
 *  quote form further down both start with it. */
export function ProductOptionsProvider({ children }: { children: ReactNode }) {
  const [picks, setPicks] = useState<Picks>({});
  const value = useMemo(
    () => ({ picks, pick: (label: string, choice: string) => setPicks((prev) => ({ ...prev, [label]: choice })) }),
    [picks],
  );
  return <PicksContext value={value}>{children}</PicksContext>;
}

export function ProductOptions({
  groups,
  productName,
  productSlug,
  message,
}: {
  groups: { label: string; options: string[] }[];
  productName: string;
  productSlug: string;
  message: string[];
}) {
  const { picks, pick } = useContext(PicksContext);
  const picked = groups.flatMap(({ label }) => (picks[label] ? [`${label}: ${picks[label]}`] : []));
  return (
    <>
      <div className={styles.options}>
        {groups.map(({ label, options }) => (
          <fieldset key={label}>
            <legend>{label}</legend>
            <div>
              {options.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name={`${productSlug}-${label}`}
                    value={option}
                    checked={picks[label] === option}
                    onChange={() => pick(label, option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className={styles.actions}>
        <a className={`${base.button} ${base.primary}`} href="#quote-form">
          Get a price quote
        </a>
        <a
          className={`${base.button} ${base.dark}`}
          href={whatsappLink([...message, ...picked])}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp us
        </a>
        <AddToCartButton
          productFullName={productName}
          productSlug={productSlug}
          className={styles.addToQuote}
          label="Add to quote list"
        />
      </div>
    </>
  );
}

export function ProductQuoteForm({ title, productName }: { title: string; productName: string }) {
  const { picks } = useContext(PicksContext);
  return (
    <QuoteForm
      title={title}
      defaultProduct={productName}
      compact
      instantChannel={false}
      pickedOption={Object.values(picks).join(", ")}
    />
  );
}
