import type { Metadata } from "next";
import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { LinkCards, PageShell, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageShell>
      <PageHero
        scene="spheres"
        crumbs={[{ name: "Home", href: "/" }]}
        title="This page is not here."
        lead="The address may be old or mistyped. These links cover most of what buyers look for."
      >
        <div className={heroStyles.actions}>
          <Link href="/products" className={`${base.button} ${base.primary}`}>
            See all products
          </Link>
          <Link href="/" className={`${base.button} ${base.ghost}`}>
            Go to the homepage
          </Link>
        </div>
      </PageHero>
      <Section title="Where to next">
        <LinkCards
          items={[
            { href: "/pricing", title: "Prices", text: "PKR and USD reference prices for every size." },
            { href: "/tools/silica-gel-calculator", title: "Calculator", text: "How much silica gel your pack needs." },
            { href: "/documentation", title: "Documents", text: "ISO certificate, SDS and COA to download." },
            { href: "/contact", title: "Contact", text: "WhatsApp, phone and email for the factory desk." },
          ]}
        />
      </Section>
    </PageShell>
  );
}
