"use client";

// The short international RFQ on /worldwide-supply. It is a second face on the
// SAME pipeline as every other quote form (submitInquiry: validate -> store in
// Blob -> mail sales -> confirm to the buyer), not a second pipeline. Only the
// field set differs: an overseas buyer is asked for the ten things an FOB
// Karachi quotation needs and nothing else.
import { useEffect, useRef, useState } from "react";
import { submitInquiry, type InquiryFormInput } from "@/app/actions/submit-inquiry";
import { fireLeadConversion, readFirstTouch, sessionId } from "@/lib/lead-tracking";
import { salesEmail, whatsappNumber } from "@/lib/product-data";
import styles from "./rfq-form.module.css";

const SOURCE = "worldwide_supply";

// kg, MT and pieces are the three units the brief asks for. "MT" is stored as
// typed; the sales mail prints "<quantity> <unit>".
const UNITS = ["kg", "MT", "pieces"];

function track(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.__drygelTrackEvent?.(name, { form: SOURCE, ...params });
}

export function FobQuoteForm({ products }: { products: string[] }) {
  const [state, setState] = useState<"idle" | "submitting" | "done">("idle");
  const [error, setError] = useState("");
  const [inquiryId, setInquiryId] = useState("");
  // 0 until mount: Date.now() during render is impure (react-hooks/purity).
  const startedAt = useRef(0);
  const formStarted = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
    readFirstTouch();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;
    setError("");
    track("rfq_submit_attempt", { elapsed_ms: Date.now() - startedAt.current });
    const fd = new FormData(event.currentTarget);
    const v = (name: string) => String(fd.get(name) ?? "").trim();
    const ft = readFirstTouch();
    const destinationCountry = v("destinationCountry");
    const extra = v("message");

    const payload: InquiryFormInput = {
      companyName: v("companyName"),
      contactPerson: v("contactPerson"),
      email: v("email"),
      phone: v("phone"),
      // The form asks for one country, the destination. It is also the best
      // available answer to "where is this buyer", which the sales mail and the
      // dashboard both key on.
      country: destinationCountry,
      city: "",
      productName: v("productName"),
      quantity: v("quantity"),
      unit: v("unit"),
      packaging: v("packaging"),
      application: "",
      deliveryDate: "",
      destinationCountry,
      destinationPort: v("destinationPort"),
      // Stated on the lead itself so whoever quotes it does not have to work
      // out from the landing URL which terms the buyer was shown.
      message: `Terms shown to the buyer: FOB Karachi (worldwide supply page).${extra ? `\n\n${extra}` : ""}`,
      attachments: [],
      screen: `${window.screen.width}x${window.screen.height}`,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? "",
      language: navigator.language ?? "",
      referrer: document.referrer,
      landingPage: ft.landing,
      productPageUrl: "",
      utm: ft.utm,
      gclid: ft.gclid,
      sessionId: sessionId(),
      source: SOURCE,
      website2: v("website2"),
      formElapsedMs: Date.now() - startedAt.current,
    };

    setState("submitting");
    try {
      const result = await submitInquiry(payload);
      if (result.ok) {
        setInquiryId(result.id);
        setState("done");
        fireLeadConversion(result.id, SOURCE);
        return;
      }
      if (result.fallback) {
        // Neither the store nor the sales mail took it. Hand the buyer a
        // pre-filled email so the enquiry still leaves their machine.
        track("rfq_submit_fallback", { method: "mailto" });
        const subject = encodeURIComponent(`FOB Karachi RFQ: ${payload.productName}, ${payload.companyName}`);
        const body = encodeURIComponent(
          `Name: ${payload.contactPerson}\nCompany: ${payload.companyName}\nEmail: ${payload.email}\nWhatsApp: ${payload.phone}\nDestination: ${payload.destinationCountry} / ${payload.destinationPort}\nProduct: ${payload.productName}\nQuantity: ${payload.quantity} ${payload.unit}\nPackaging: ${payload.packaging}\n\n${extra}`,
        );
        window.location.href = `mailto:${salesEmail}?subject=${subject}&body=${body}`;
        setState("idle");
        return;
      }
      track("rfq_submit_error", { reason: result.error ?? "unknown" });
      setError(result.error ?? "Something went wrong. Please try again.");
      setState("idle");
    } catch {
      track("rfq_submit_error", { reason: "network" });
      setError("Something went wrong. Please try again or contact us on WhatsApp.");
      setState("idle");
    }
  }

  function onFirstFocus(event: React.FocusEvent<HTMLFormElement>) {
    if (formStarted.current) return;
    const target = event.target as HTMLElement;
    if (!/^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return;
    formStarted.current = true;
    track("rfq_form_start", { first_field: (target as HTMLInputElement).name || "" });
  }

  function onInvalid(event: React.FormEvent<HTMLFormElement>) {
    const target = event.target as HTMLInputElement;
    track("rfq_validation_error", { field: target.name || "", reason: target.validationMessage || "invalid" });
  }

  if (state === "done") {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <span className={styles.successIcon} aria-hidden="true">✓</span>
        <h3>Your FOB enquiry is with the export desk.</h3>
        <p>
          The reply is a quotation on FOB Karachi terms. Most requests are answered within 1 hour
          during Karachi business hours (PKT), and the same day otherwise.
        </p>
        {inquiryId && inquiryId !== "received" ? (
          <p className={styles.successId}>Inquiry ID: {inquiryId}</p>
        ) : null}
        <a
          className={styles.whatsapp}
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `Hello, I just submitted FOB Karachi enquiry ${inquiryId}. I'd like to discuss it.`,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Prefer WhatsApp? Message us directly
        </a>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      onFocusCapture={onFirstFocus}
      onInvalidCapture={onInvalid}
    >
      <section className={styles.section} aria-labelledby="fob-contact">
        <h3 className={styles.sectionTitle} id="fob-contact">Your details</h3>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span>Full name *</span>
            <input name="contactPerson" required autoComplete="name" />
          </label>
          <label className={styles.field}>
            <span>Company name *</span>
            <input name="companyName" required autoComplete="organization" />
          </label>
          <label className={styles.field}>
            <span>Business email *</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className={styles.field}>
            <span>WhatsApp number</span>
            <input name="phone" type="tel" autoComplete="tel" placeholder="With country code" />
          </label>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="fob-destination">
        <h3 className={styles.sectionTitle} id="fob-destination">Destination</h3>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span>Destination country *</span>
            <input name="destinationCountry" required autoComplete="country-name" />
          </label>
          <label className={styles.field}>
            <span>Destination port</span>
            <input name="destinationPort" placeholder="e.g. Jebel Ali, Mombasa, Rotterdam" />
          </label>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="fob-order">
        <h3 className={styles.sectionTitle} id="fob-order">Your order</h3>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span>Product required *</span>
            <select name="productName" required defaultValue="">
              <option value="" disabled>Select a product</option>
              {products.map((product) => (
                <option key={product} value={product}>{product}</option>
              ))}
              <option value="Other / multiple products">Other / multiple products</option>
            </select>
          </label>
          <label className={styles.field}>
            <span>Packaging requirements</span>
            <input name="packaging" placeholder="e.g. 5 g printed sachets, 25 kg bags" />
          </label>
          <label className={styles.field}>
            <span>Required quantity</span>
            <input name="quantity" inputMode="decimal" placeholder="e.g. 500" />
          </label>
          <label className={styles.field}>
            <span>Unit</span>
            <select name="unit" defaultValue="kg">
              {UNITS.map((unit) => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </label>
        </div>
        <label className={styles.field}>
          <span>Additional requirements</span>
          <textarea
            name="message"
            placeholder="Documents your customs needs, private-label print, repeat volume, target ship date"
          />
        </label>
      </section>

      {/* Honeypot. Same neutral label and vendor opt-outs as the main RFQ form:
          a password manager that fills it turns a real buyer into a silent drop. */}
      <label className={styles.hp} aria-hidden="true">
        Leave this field empty
        <input
          name="website2"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore=""
          data-lpignore="true"
          data-bwignore=""
          data-form-type="other"
        />
      </label>

      {error ? (
        <p className={styles.error} role="alert">{error}</p>
      ) : null}

      <div className={styles.actions}>
        <button className={styles.submit} type="submit" disabled={state === "submitting"}>
          {state === "submitting" ? "Sending…" : "Request FOB Quote"}
        </button>
        <a
          className={styles.whatsapp}
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hello, I'd like an FOB Karachi quotation from DryGelWorld.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Us
        </a>
      </div>

      <p className={styles.proofLine}>
        Quoted FOB Karachi in US dollars. International freight, insurance and destination charges
        are arranged by the buyer.
      </p>
    </form>
  );
}
