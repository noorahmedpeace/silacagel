"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { submitInquiry, type InquiryFormInput } from "@/app/actions/submit-inquiry";
import { fireLeadConversion } from "@/lib/lead-tracking";
import {
  ppeProductSlugs,
  productCatalog,
  productIndicativeUsd,
  whatsappNumber,
  salesEmail,
} from "@/lib/product-data";
import { addToCart, clearCart, removeFromCart, type CartItem } from "@/lib/quote-cart";
import { useQuoteCart } from "@/lib/use-quote-cart";
import { catalogueEntries } from "@/components/catalog/catalogue-entries";
import { EvidencePack } from "@/components/evidence-pack";
import styles from "./rfq-form.module.css";

// GA4 via the layout's queue; no-op when analytics is not loaded (internal
// sessions, headless automation), so it can never throw inside a submit.
function track(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.__drygelTrackEvent?.(name, params);
}

// "pieces" exists because the calculator quotes sachet counts, not weight.
// Without it a piece count had to be smuggled into the quantity field and
// came out of the mailer as "5000 pcs kg".
const UNITS = ["kg", "pieces", "cartons", "pallets", "containers"];
const COUNTRIES = [
  "United States", "United Kingdom", "Germany", "UAE", "Saudi Arabia", "Qatar",
  "India", "Canada", "Australia", "Vietnam", "Bangladesh", "Indonesia",
  "Malaysia", "Turkey", "Brazil", "Mexico", "Pakistan",
];
const MAX_FILES = 3;
const MAX_SIZE = 20 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|docx|xlsx|png|jpe?g|webp)$/i;

type Attachment = { name: string; url: string; size: number };

type FirstTouch = {
  landing: string;
  referrer: string;
  utm: { source: string; medium: string; campaign: string; term: string; content: string };
  gclid: string;
};

function readFirstTouch(): FirstTouch {
  const empty: FirstTouch = {
    landing: "", referrer: "",
    utm: { source: "", medium: "", campaign: "", term: "", content: "" },
    gclid: "",
  };
  try {
    const saved = sessionStorage.getItem("dgw-first-touch");
    if (saved) return JSON.parse(saved) as FirstTouch;
    const q = new URLSearchParams(location.search);
    const ft: FirstTouch = {
      landing: location.href,
      referrer: document.referrer,
      utm: {
        source: q.get("utm_source") ?? "",
        medium: q.get("utm_medium") ?? "",
        campaign: q.get("utm_campaign") ?? "",
        term: q.get("utm_term") ?? "",
        content: q.get("utm_content") ?? "",
      },
      gclid: q.get("gclid") ?? "",
    };
    sessionStorage.setItem("dgw-first-touch", JSON.stringify(ft));
    return ft;
  } catch {
    return empty;
  }
}

function sessionId(): string {
  try {
    let id = sessionStorage.getItem("dgw-session-id");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("dgw-session-id", id);
    }
    return id;
  } catch {
    return "";
  }
}

// The long form collapses into a short thank-you, which used to leave a phone
// looking at the footer. Bring the confirmation into view and focus it.
function showConfirmation(el: HTMLDivElement | null) {
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "center", behavior: "instant" });
}

export function RfqForm({
  defaultProduct = "",
  defaultQuantity = "",
  defaultUnit = "kg",
  defaultApplication = "",
  defaultDestinationCountry = "",
}: {
  defaultProduct?: string;
  defaultQuantity?: string;
  /** Preselects the unit so a caller sending a piece count is not
   *  silently reinterpreted as kilograms. */
  defaultUnit?: string;
  defaultApplication?: string;
  defaultDestinationCountry?: string;
}) {
  const [state, setState] = useState<"idle" | "submitting" | "done">("idle");
  const [error, setError] = useState("");
  const [inquiryId, setInquiryId] = useState("");
  const [files, setFiles] = useState<Attachment[]>([]);
  const [uploading, setUploading] = useState(false);
  const cart = useQuoteCart();
  // The product a link brought along sits on the list with the saved ones.
  const [linked, setLinked] = useState<CartItem | null>(() =>
    defaultProduct
      ? {
          name: defaultProduct,
          slug: productCatalog.find((p) => p.name === defaultProduct || p.rfqLabel === defaultProduct)?.slug ?? "from-link",
        }
      : null,
  );
  const items = linked ? [linked, ...cart.filter((item) => item.slug !== linked.slug)] : cart;
  const [amounts, setAmounts] = useState<Record<string, string>>({});
  // Only "Other / multiple products" stays in the select; a real product goes
  // straight onto the list.
  const [otherChoice, setOtherChoice] = useState("");
  // 0 until mount: Date.now() during render is impure (react-hooks/purity);
  // the effect below stamps the real open time.
  const startedAt = useRef(0);
  const formStarted = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    readFirstTouch();
  }, []);

  function chooseProduct(name: string) {
    const product = productCatalog.find((p) => p.name === name);
    if (product) addToCart({ name: product.name, slug: product.slug });
    setOtherChoice(product ? "" : name);
  }

  function removeItem(slug: string) {
    if (linked?.slug === slug) setLinked(null);
    removeFromCart(slug);
  }

  // "Get a Price Quote" on a product page landed here with no price in sight;
  // three of the eight human arrivals in August left within five seconds.
  // Show the same indicative USD band the product page and /pricing publish.
  const matchedProduct = productCatalog.find((p) => p.name === defaultProduct);
  const indicative = matchedProduct ? productIndicativeUsd[matchedProduct.slug] : undefined;

  async function onPickFiles(list: FileList | null) {
    if (!list) return;
    setError("");
    const picked = Array.from(list).slice(0, MAX_FILES - files.length);
    for (const file of picked) {
      if (!ALLOWED_EXT.test(file.name)) {
        setError(`"${file.name}" is not an allowed type (PDF, DOCX, XLSX, or image).`);
        continue;
      }
      if (file.size > MAX_SIZE) {
        setError(`"${file.name}" is larger than 20 MB.`);
        continue;
      }
      setUploading(true);
      try {
        const blob = await upload(`rfq-uploads/${file.name}`, file, {
          access: "public",
          handleUploadUrl: "/api/rfq-upload",
        });
        setFiles((prev) => [...prev, { name: file.name, url: blob.url, size: file.size }]);
      } catch {
        setError(`Could not upload "${file.name}". You can submit without it or try again.`);
      } finally {
        setUploading(false);
      }
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;
    setError("");
    track("rfq_submit_attempt", { elapsed_ms: Date.now() - startedAt.current });
    const fd = new FormData(event.currentTarget);
    const v = (name: string) => String(fd.get(name) ?? "");
    const ft = readFirstTouch();

    const listed = items.length > 1;
    const cartLines = listed
      ? `Products in this request:\n${items
          .map((item) => `- ${item.name}${amounts[item.slug]?.trim() ? `: ${amounts[item.slug].trim()}` : ""}`)
          .join("\n")}\n${otherChoice ? "- Other products too\n" : ""}\n`
      : items.length && otherChoice
        ? "Also interested in other products.\n\n"
        : "";

    const payload: InquiryFormInput = {
      companyName: v("companyName"),
      contactPerson: v("contactPerson"),
      email: v("email"),
      phone: v("phone"),
      country: v("country"),
      city: v("city"),
      productName: listed ? `${items.length} products (listed in the message)` : (items[0]?.name ?? v("productName")),
      quantity: v("quantity"),
      unit: v("unit"),
      packaging: v("packaging"),
      application: v("application"),
      deliveryDate: v("deliveryDate"),
      destinationCountry: v("destinationCountry"),
      destinationPort: v("destinationPort"),
      message: cartLines + v("message"),
      attachments: files,
      screen: `${window.screen.width}x${window.screen.height}`,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? "",
      language: navigator.language ?? "",
      referrer: document.referrer,
      landingPage: ft.landing,
      productPageUrl: /\/products\//.test(document.referrer) ? document.referrer : "",
      utm: ft.utm,
      gclid: ft.gclid,
      sessionId: sessionId(),
      source: "rfq_form",
      website2: v("website2"),
      formElapsedMs: Date.now() - startedAt.current,
    };

    setState("submitting");
    try {
      const result = await submitInquiry(payload);
      if (result.ok) {
        setInquiryId(result.id);
        setState("done");
        clearCart();
        fireLeadConversion(result.id, "rfq_form");
        return;
      }
      if (result.fallback) {
        track("rfq_submit_fallback", { method: "mailto" });
        const subject = encodeURIComponent(`RFQ: ${payload.productName}, ${payload.companyName}`);
        const body = encodeURIComponent(
          `Company: ${payload.companyName}\nContact: ${payload.contactPerson}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nCountry: ${payload.country}\nProduct: ${payload.productName}\nQuantity: ${payload.quantity} ${payload.unit}\nDestination: ${payload.destinationCountry}\n\n${payload.message}`,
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

  // Funnel instrumentation. Until now the only RFQ events were the CTA click
  // and the stored lead, so a buyer who filled six fields and left (Clarity,
  // 19 Aug) was indistinguishable from one who never touched the form.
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
      <div ref={showConfirmation} tabIndex={-1} className={styles.success} role="status" aria-live="polite">
        <span className={styles.successIcon} aria-hidden="true">✓</span>
        <h2>Thank you for your inquiry!</h2>
        <p>Our export team has received your request and will contact you shortly.</p>
        <p>
          <strong>
            Most RFQs are answered within 1 hour during Karachi business hours (PKT), and same day
            otherwise.
          </strong>
        </p>
        {inquiryId && inquiryId !== "received" ? (
          <p className={styles.successId}>Inquiry ID: {inquiryId}</p>
        ) : null}
        <a
          className={styles.whatsapp}
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `Hello, I just submitted RFQ ${inquiryId}. I'd like to discuss it.`,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Prefer WhatsApp? Message us directly
        </a>
        <EvidencePack />
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={onSubmit}
      onFocusCapture={onFirstFocus}
      onInvalidCapture={onInvalid}
      noValidate={false}
    >
      {indicative && matchedProduct ? (
        <p className={styles.proofLine}>
          Indicative export reference for {matchedProduct.rfqLabel ?? matchedProduct.name}: USD{" "}
          {indicative.lowPrice} - {indicative.highPrice} per unit, ex-factory (
          <a href="/pricing" target="_blank" rel="noopener noreferrer">full price list</a>). Your
          firm rate follows quantity and destination.
        </p>
      ) : null}
      <section className={styles.section} aria-labelledby="rfq-product">
        <h2 className={styles.sectionTitle} id="rfq-product">
          {items.length > 1 ? `Your ${items.length} products` : items.length ? "Your product" : "Product information"}
        </h2>
        {items.length ? (
          <ul className={styles.items} aria-label="Products in this request">
            {items.map((item) => {
              const picture = catalogueEntries.find((entry) => entry.slug === item.slug)?.image;
              return (
                <li key={item.slug}>
                  {picture ? <Image src={picture} alt="" width={72} height={72} /> : null}
                  <strong>{item.name}</strong>
                  {items.length > 1 ? (
                    <input
                      value={amounts[item.slug] ?? ""}
                      onChange={(event) => setAmounts({ ...amounts, [item.slug]: event.target.value })}
                      aria-label={`Quantity of ${item.name}`}
                      placeholder="Quantity, e.g. 500 kg"
                      maxLength={60}
                    />
                  ) : null}
                  <button type="button" onClick={() => removeItem(item.slug)} aria-label={`Remove ${item.name}`}>
                    <X size={18} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span>{items.length ? "Add another product" : "Product *"}</span>
            {/* Default straight to the incoming product. The old branch selected
                "__custom" for an off-catalog product, but no option carries that
                value - the injected option below uses the product string itself -
                so the select fell back to the disabled placeholder and the whole
                prefill was lost. That is the live path for the container
                calculator, whose product is not in productCatalog. */}
            <select
              name="productName"
              required={!items.length}
              value={otherChoice}
              onChange={(event) => chooseProduct(event.target.value)}
            >
              <option value="" disabled={!items.length}>
                {items.length ? "Choose to add it to the list" : "Select a product"}
              </option>
              <optgroup label="Silica gel &amp; desiccants">
                {productCatalog.filter((p) => !ppeProductSlugs.has(p.slug)).map((p) => (
                  <option key={p.slug} value={p.name}>{p.rfqLabel ?? p.name}</option>
                ))}
              </optgroup>
              <optgroup label="Other supplies (PPE)">
                {productCatalog.filter((p) => ppeProductSlugs.has(p.slug)).map((p) => (
                  <option key={p.slug} value={p.name}>{p.rfqLabel ?? p.name}</option>
                ))}
              </optgroup>
              <option value="Other / multiple products">Other / multiple products</option>
            </select>
          </label>
          {items.length > 1 ? null : (
            <>
          <label className={styles.field}>
            <span>Quantity</span>
            <input name="quantity" inputMode="decimal" placeholder="e.g. 500" defaultValue={defaultQuantity} />
          </label>
          <label className={styles.field}>
            <span>Unit</span>
            <select name="unit" defaultValue={defaultUnit}>
              {UNITS.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </label>
            </>
          )}
          <label className={styles.field}>
            <span>Packaging preference</span>
            <input name="packaging" placeholder="e.g. printed 5g sachets, 25kg bags" />
          </label>
          <label className={styles.field}>
            <span>Application / industry</span>
            <input name="application" placeholder="e.g. leather export, electronics" defaultValue={defaultApplication} />
          </label>
          <label className={styles.field}>
            <span>Required delivery date</span>
            <input name="deliveryDate" type="date" />
          </label>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="rfq-company">
        <h2 className={styles.sectionTitle} id="rfq-company">Company information</h2>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span>Company name *</span>
            <input name="companyName" required autoComplete="organization" />
          </label>
          <label className={styles.field}>
            <span>Contact person</span>
            <input name="contactPerson" autoComplete="name" />
          </label>
          <label className={styles.field}>
            <span>Business email *</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className={styles.field}>
            <span>Phone / WhatsApp</span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label className={styles.field}>
            <span>Country</span>
            <input name="country" list="rfq-countries" autoComplete="country-name" />
            <datalist id="rfq-countries">
              {COUNTRIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </label>
          <label className={styles.field}>
            <span>City</span>
            <input name="city" autoComplete="address-level2" />
          </label>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="rfq-shipping">
        <h2 className={styles.sectionTitle} id="rfq-shipping">Shipping</h2>
        <div className={styles.grid2}>
          <label className={styles.field}>
            <span>Destination country</span>
            <input name="destinationCountry" list="rfq-countries" defaultValue={defaultDestinationCountry} />
          </label>
          <label className={styles.field}>
            <span>Destination port</span>
            <input name="destinationPort" placeholder="e.g. Jebel Ali, Hamburg" />
          </label>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="rfq-details">
        <h2 className={styles.sectionTitle} id="rfq-details">Additional details</h2>
        <label className={styles.field}>
          <span>Message / requirements</span>
          <textarea name="message" placeholder="Specs, compliance needs, target price, repeat volume…" />
        </label>
        <div className={styles.uploadBox}>
          <span>Attach specs or documents (PDF, DOCX, XLSX, images, max 20 MB, up to {MAX_FILES} files)</span>
          <input
            type="file"
            accept=".pdf,.docx,.xlsx,.png,.jpg,.jpeg,.webp"
            multiple
            aria-label="Upload attachments"
            disabled={uploading || files.length >= MAX_FILES}
            onChange={(e) => onPickFiles(e.target.files)}
          />
          {uploading ? <span aria-live="polite">Uploading…</span> : null}
          {files.map((f) => (
            <span className={styles.fileRow} key={f.url}>
              <span aria-hidden="true">▮</span> {f.name} ({Math.round(f.size / 1024)} KB)
              <button type="button" onClick={() => setFiles(files.filter((x) => x.url !== f.url))} aria-label={`Remove ${f.name}`}>
                ×
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* Honeypot, humans never see or fill this. */}
      {/* Honeypot. The label used to read "Website", the exact token password
          managers match when filling a saved company record; a filled honeypot
          returns a fake success and the lead is gone. Neutral text plus the
          vendor opt-out attributes keep autofill away from it. */}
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

      <p className={styles.proofLine}>ISO 9001:2015 · Cert No. 9101225 · SDS &amp; COA with every batch · Reply usually within 1 hour (PKT business hours)</p>

      <div className={styles.actions}>
        <button className={styles.submit} type="submit" disabled={state === "submitting" || uploading}>
          {state === "submitting" ? "Sending…" : "Submit Quote Request"}
        </button>
        <a
          className={styles.whatsapp}
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I'd like a quotation from DryGelWorld.")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Us
        </a>
      </div>

      {/* The pack was only rendered in the success state, so a buyer got the
          SDS, COA, TDS, ISO certificate and DMF-free statement only after
          submitting, and QA screens a supplier on the paperwork BEFORE it sends
          an RFQ. It sat above the fields until Nov 2026, which pushed the first
          input ~380px further down on a phone; it now follows the button, still
          on the page before anyone submits. EvidencePack filters on
          `available`, so a missing file never renders as a dead link. */}
      <EvidencePack className={styles.introDocs} />
    </form>
  );
}
