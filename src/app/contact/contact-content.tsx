"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { QuoteForm } from "@/components/quote-form";
import {
  companyAddressFull,
  contactEmailChannels,
  createMailtoHref,
  displayPhone,
  googleMapsUrl,
  mainEmail,
  mapEmbedUrl,
  openingHoursDisplay,
  phoneHref,
  factoryAddressFull,
  factoryMapEmbedUrl,
  whatsappNumber,
} from "@/lib/product-data";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import heroStyles from "@/components/site/page-hero.module.css";
import { Heading, PageShell, Section } from "@/components/site/sections";

const whatsappPrefill = encodeURIComponent(
  "Hello, I am requesting a Dry Gel World export quotation. Product type, quantity, destination, and documents are below.",
);

// Export and sales channels lead the directory; general/support follow.
const channelPriority: Record<string, number> = { export: 0, sales: 1, general: 2, support: 3 };
const orderedEmailChannels = [...contactEmailChannels].sort(
  (a, b) => (channelPriority[a.id] ?? 9) - (channelPriority[b.id] ?? 9),
);

// Carries a ?product= from the URL through to the quote page's prefill.
export function ContactContentFromQuery({ hero }: { hero: ReactNode }) {
  const raw = useSearchParams().get("product")?.trim().slice(0, 120);
  const rfqHref = raw ? `/request-a-quote?product=${encodeURIComponent(raw)}` : "/request-a-quote";
  return <ContactContent rfqHref={rfqHref} hero={hero} />;
}

export function ContactActionsFromQuery() {
  const raw = useSearchParams().get("product")?.trim().slice(0, 120);
  return <ContactActions rfqHref={raw ? `/request-a-quote?product=${encodeURIComponent(raw)}` : "/request-a-quote"} />;
}

export function ContactActions({ rfqHref }: { rfqHref: string }) {
  return (
    <div className={heroStyles.actions}>
      <Link href={rfqHref} className={`${base.button} ${base.primary}`}>
        Request a quote
      </Link>
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I need SDS / COA support for a silica gel procurement inquiry.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base.button} ${base.ghost}`}
      >
        Request SDS / COA
      </a>
    </div>
  );
}

export function ContactContent({ rfqHref, hero }: { rfqHref: string; hero: ReactNode }) {
  // Two-thirds of human sessions are on PC, where a tel: link does nothing
  // and Clarity recorded the number being clicked repeatedly as a dead click.
  // Copying the number and saying so gives the click a visible result.
  const [phoneCopied, setPhoneCopied] = useState(false);
  function copyPhone() {
    try {
      void navigator.clipboard?.writeText(displayPhone);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2400);
    } catch {
      /* clipboard unavailable: the tel: href still runs on phones */
    }
  }

  return (
    <PageShell>
      {hero}

      <section className={kit.section} id="rfq" aria-label="Contact the desk">
        <div className={`${base.wrap} ${kit.contactGrid}`}>
          <div className={kit.ways}>
            <a href={`https://wa.me/${whatsappNumber}?text=${whatsappPrefill}`} target="_blank" rel="noopener noreferrer">
              <span>WhatsApp</span>
              <b>Instant chat</b>
            </a>
            <a href={`tel:${phoneHref}`} onClick={copyPhone} aria-live="polite">
              <span>{phoneCopied ? "Number copied" : "Direct line"}</span>
              <b>{displayPhone}</b>
            </a>
            <a href={createMailtoHref(mainEmail, "DryGelWorld primary inquiry")} rel="nofollow">
              <span>Owner&apos;s desk</span>
              <b>{mainEmail}</b>
            </a>
            {/* Local retail / small-quantity channel. Daraz is Pakistan-only,
                so it is labelled as such. */}
            <a href="https://www.daraz.pk/shop/6ttbbzu2/" target="_blank" rel="noopener noreferrer">
              <span>Buy in Pakistan</span>
              <b>Daraz store</b>
            </a>
            <div>
              <span>Hours</span>
              <b>{openingHoursDisplay}</b>
            </div>
          </div>

          <div className={kit.formCard}>
            <Heading text="Firm pricing comes from one short form." />
            <p>
              Indicative PKR and USD bands are published on the <Link href="/pricing">pricing page</Link>. For a firm rate,
              send the format, quantity, destination port and any documents you need. The factory export desk usually
              replies within 1 hour in the Karachi daytime, and the same day otherwise.
            </p>
            {/* The form itself, not a link to it. Clarity, Aug-Sep 2026: every
                Google Ads click landed on this page and none reached
                /request-a-quote. The full RFQ stays one click away. */}
            <QuoteForm title="Send your requirement" headingLevel={3} compact />
            <p>
              <Link href={rfqHref}>Need the full export form, with documents and file upload? Open it here</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Export and sales channels lead; general and support follow. */}
      <Section tone="tint" title="Email the right desk">
        <div className={`${kit.ways} ${kit.waysWide}`}>
          {orderedEmailChannels.map((channel) => (
            <a href={createMailtoHref(channel.email, channel.defaultSubject)} key={channel.id} rel="nofollow">
              <b>{channel.email}</b>
              <span>
                {channel.label}. {channel.purpose}
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section title="Where we are">
        <div className={kit.places}>
          <div>
            <h3>Head Office, Gulshan-e-Iqbal</h3>
            <address>{companyAddressFull}</address>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
              View on Google Maps
            </a>
            <iframe
              className={kit.map}
              title="DryGelWorld head office - Gulshan-e-Iqbal, Karachi"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div>
            <h3>Manufacturing Factory, North Karachi Industrial Area</h3>
            <address>{factoryAddressFull}</address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(factoryAddressFull)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps
            </a>
            <iframe
              className={kit.map}
              title="DryGelWorld manufacturing factory - North Karachi Industrial Area, Karachi"
              src={factoryMapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
