"use client";

import { useId, useMemo, useState, type CSSProperties } from "react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import {
  buildQuoteMessage,
  computeEstimate,
  countFormatter,
  currencyOptions,
  findCurrency,
  findOption,
  QUANTITY_MESSAGES,
  rateFormatter,
  totalFormatter,
  unitPriceFormatter,
  weightFormatter,
  type CurrencyCode,
} from "@/components/price-calculator-model";
import { priceGroups, priceOptions, whatsappNumber } from "@/lib/product-data";
import styles from "./home.module.css";

const PRESETS = [1000, 10000, 100000];

/** A figure whose digits roll to the new value. The digit reels are drawn by
 *  CSS, so the only readable text is the plain figure for assistive tech. */
function RollingFigure({ text }: { text: string }) {
  const characters = [...text];
  return (
    <>
      <span className={styles.srOnly}>{text}</span>
      <span className={styles.odometer} aria-hidden="true">
        {characters.map((character, index) => {
          // Keyed from the right, so units stay units when the figure grows.
          const place = characters.length - index;
          return /\d/.test(character) ? (
            <i key={`d${place}`} className={styles.digit} style={{ "--i": place, "--n": character } as CSSProperties} />
          ) : (
            <i key={`c${place}`} className={/[.,]/.test(character) ? styles.point : undefined}>
              {character}
            </i>
          );
        })}
      </span>
    </>
  );
}

/** The homepage estimator: format, quantity, value. All prices, rates and
 *  validation come from the shared calculator model. */
export function HomeEstimator({ heading, description }: { heading: string; description: string }) {
  const id = useId();
  const [formatKey, setFormatKey] = useState(priceOptions[0]?.key ?? "");
  const [quantity, setQuantity] = useState("1000");
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>("USD");

  const option = findOption(formatKey) ?? priceOptions[0];
  const currency = findCurrency(currencyCode);
  const estimate = useMemo(() => computeEstimate({ option, quantity, currency }), [option, quantity, currency]);
  const error = estimate.issue ? QUANTITY_MESSAGES[estimate.issue] : null;

  const { symbol, locale } = currency;
  const total = estimate.isValid ? `${symbol}${totalFormatter(locale, estimate.total).format(estimate.total)}` : "-";
  const rate = estimate.showPerThousand
    ? `${symbol}${rateFormatter(locale).format(estimate.perThousand)} per 1,000 pieces`
    : `${symbol}${unitPriceFormatter(locale, estimate.unitPrice).format(estimate.unitPrice)} per piece`;
  const weight =
    estimate.kilograms >= 1
      ? `${weightFormatter.format(estimate.kilograms)} kg`
      : `${weightFormatter.format(estimate.grams)} g`;

  const sendOnWhatsApp = () => {
    if (!estimate.isValid || !option) return;
    const message = buildQuoteMessage(option, estimate, currency);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className={styles.estimatorForm} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{heading}</h3>
      <p className={styles.estimatorIntro}>{description}</p>

      <div className={styles.fields}>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${id}-format`}>Format</label>
          <select id={`${id}-format`} value={formatKey} onChange={(event) => setFormatKey(event.target.value)}>
            {priceGroups.map((group) => (
              <optgroup key={group.title} label={group.title}>
                {group.items.map((item) => (
                  <option key={item.label} value={`${group.title}-${item.label}`}>
                    {item.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${id}-quantity`}>Quantity (pieces)</label>
          <input
            id={`${id}-quantity`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            suppressHydrationWarning
          />
          {error ? (
            <p className={styles.fieldError} id={`${id}-error`} role="alert">
              {error}
            </p>
          ) : null}
          <div className={styles.presets} role="group" aria-label="Common quantities">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={quantity.trim() === String(preset)}
                onClick={() => setQuantity(String(preset))}
              >
                {countFormatter.format(preset)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.readout}>
        <div className={styles.readoutHead}>
          <span>Estimated order value</span>
          <label>
            <span className={styles.srOnly}>Display currency</span>
            <select value={currencyCode} onChange={(event) => setCurrencyCode(event.target.value as CurrencyCode)}>
              {currencyOptions.map((item) => (
                <option key={item.code}>{item.code}</option>
              ))}
            </select>
          </label>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {/* The figure shrinks to fit its card, down to very large orders. */}
          <strong style={{ "--fs": `${Math.min(20, 158 / total.length)}cqi` } as CSSProperties}>
            <RollingFigure text={total} />
          </strong>
          <p>
            {estimate.isValid
              ? `${rate}, ${weight} total`
              : "Enter a quantity to see the estimated value and shipping weight."}
          </p>
        </div>
        <small>
          {currency.code === "PKR" ? "Domestic Pakistan price schedule." : "Fixed export price schedule."} Excludes
          freight, duties, and destination charges. Not an Incoterm-qualified quote: final pricing depends on format,
          quantity, destination, documents, and dispatch schedule.
        </small>
        {estimate.hasBulkSignal ? (
          <small>
            This is a bulk-volume requirement. Ask the export desk for tiered pricing when you send the request.
          </small>
        ) : null}
      </div>

      <div className={styles.estimatorActions}>
        <button
          type="button"
          className={`${styles.button} ${styles.primary}`}
          data-intent="purchase calculator quote"
          disabled={!estimate.isValid}
          onClick={sendOnWhatsApp}
        >
          Send on WhatsApp
        </button>
        <AddToCartButton
          productFullName={`Silica Gel ${option?.label ?? "sachets"} (${option?.groupTitle ?? "custom size"})`}
          productSlug={`calculator-${(option?.key ?? "custom").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className={`${styles.button} ${styles.emailButton}`}
          label="Get price by email"
        />
      </div>
    </section>
  );
}
