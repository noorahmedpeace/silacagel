import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import base from "@/components/catalog/base.module.css";
import { SplitWords } from "@/components/ui/split-words";

/** Closed questions beside their heading. Each question stays a real h3. The
 *  page that uses it owns the FAQPage JSON-LD. */
export function Questions({
  title,
  intro,
  faqs,
}: {
  title: string;
  intro?: ReactNode;
  faqs: { question: string; answer: ReactNode }[];
}) {
  return (
    <section className={base.faq} aria-label={title}>
      <div className={`${base.wrap} ${base.faqLayout}`}>
        <div>
          <h2 data-reveal>
            <SplitWords text={title} styles={base} />
          </h2>
          {intro ? <p className={base.lead}>{intro}</p> : null}
        </div>
        <div>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                <h3 style={{ font: "inherit", letterSpacing: "inherit" }}>{faq.question}</h3>
                <Plus aria-hidden="true" strokeWidth={2.2} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** FAQPage JSON-LD built from the same questions the page shows. */
export function FaqLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      }}
    />
  );
}
