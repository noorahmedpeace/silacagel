// Server-rendered "how ordering works" strip. Session recordings showed
// visitors hunting for a Buy button and bouncing, this makes the
// quote-based buying path explicit in plain language. Recordings later showed
// buyers clicking the step *text* itself ("Pay by bank transfer", the heading)
// as if it were a button and dead-clicking, so the actual next step is now a
// pair of real buttons at the end instead of a small text link.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsappNumber } from "@/lib/product-data";
import { SplitWords } from "@/components/ui/split-words";
import base from "./catalog/base.module.css";
import styles from "./how-to-order.module.css";

// The commercial terms buyers screen on: no MOQ, free samples, fast reply,
// 24h stock dispatch, are stated here rather than left to "quoted per
// requirement". A buyer who cannot find them assumes the worst and leaves.
export const orderSteps = [
  {
    title: "Tell us what you need",
    text: "Add to Quote, WhatsApp us, or fill the quote form, email and quantity are enough. There is no minimum order.",
  },
  {
    title: "Reply usually within the hour",
    text: "Most RFQs are answered within 1 hour during Karachi business hours (PKT), and same day otherwise, with pricing and delivery time for your country.",
  },
  {
    title: "Sample first, then we ship",
    text: "A 200-300 g sample is free; you pay the courier. Same day inside Karachi, or worldwide on your own DHL or courier account. Stock orders dispatch within 24 hours.",
  },
];

const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hi DryGelWorld, I'd like a quote for silica gel. Here's what I need:",
)}`;

export function HowToOrder() {
  return (
    <section className={styles.section}>
      <div className={base.wrap}>
        <h2 data-reveal>
          <SplitWords text="How to order, it takes 1 minute" styles={base} />
        </h2>
        <ol className={styles.steps}>
          {orderSteps.map((step, index) => (
            <li key={step.title}>
              <b aria-hidden="true">{index + 1}</b>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
            <ArrowRight className={base.icon} aria-hidden="true" />
          </Link>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className={`${base.button} ${base.dark}`}>
            WhatsApp us
          </a>
          <Link href="/pricing" className={base.textLink}>
            See indicative prices
          </Link>
        </div>
        <p className={styles.note}>No account, no checkout, every order starts with a quick inquiry.</p>
      </div>
    </section>
  );
}
