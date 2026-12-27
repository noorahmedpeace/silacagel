import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { SplitWords } from "@/components/ui/split-words";
import base from "./base.module.css";
import { tidy } from "./tidy";

type Question = { question: string; answer: string };

/** Questions beside their heading. The page that uses it owns the FAQPage JSON-LD. */
export function FaqSection({ title, faqs, children }: { title: string; faqs: Question[]; children?: ReactNode }) {
  return (
    <section className={base.faq} aria-labelledby="faq-heading">
      <div className={`${base.wrap} ${base.faqLayout}`}>
        <div>
          <h2 id="faq-heading" data-reveal>
            <SplitWords text={title} styles={base} />
          </h2>
          {children}
        </div>
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>
                {tidy(faq.question)}
                <Plus aria-hidden="true" strokeWidth={2.2} />
              </summary>
              <p>{tidy(faq.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
