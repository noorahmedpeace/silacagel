import type { Metadata } from "next";
import { absoluteUrl, brandName, breadcrumbJsonLd } from "@/lib/seo";
import { customerReferences, totalCustomersSupplied } from "@/lib/customer-references";
import { SupplyWall } from "@/components/supply-wall";
import { CustomerExplorer } from "@/components/customer-explorer";
import { googleMapsUrl } from "@/lib/product-data";
import base from "@/components/catalog/base.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Closing, LinkCards, PageShell, Points, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "DryGelWorld Reviews | Customer Supply References",
  description:
    "Who DryGelWorld supplies: named pharmaceutical, textile, rice and industrial customers, with company sites linked where confirmed. No self-issued ratings.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const total = customerReferences.length;
  const linked = customerReferences.filter((c) => c.href).length;

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Reviews", href: "/reviews" },
  ]);

  // Deliberately no Review or AggregateRating node. Google does not accept
  // self-serving review markup, an organisation rating itself on its own site,
  // and publishing it risks a manual action in exchange for a rich result that
  // would never have rendered. Real reviews sit on the Google Business Profile,
  // which Google reads directly and which this page links to instead.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "DryGelWorld customer supply references",
        description: "Named companies supplied with silica gel and desiccant products, grouped by sector.",
        url: absoluteUrl("/reviews"),
        isPartOf: { "@type": "WebSite", "@id": `${absoluteUrl()}#website`, name: brandName },
      },
      { "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        scene="yard"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Reviews", href: "/reviews" },
        ]}
        title="Who DryGelWorld supplies."
        lead={`Checking whether this supplier is real before you send an enquiry? We supply ${totalCustomersSupplied}+ companies. ${total} of them are named below, grouped by sector, with ${linked} company websites linked so you can look them up yourself.`}
      >
        <div className={heroStyles.actions}>
          <a className={`${base.button} ${base.primary}`} href="#customers">
            See the customers
          </a>
        </div>
      </PageHero>

      {/* Wall first, then the searchable list: the wall shows scale in one
          glance, the list is what a reader works with once that lands. */}
      <Section
        title="The supply wall."
        intro={`${total} of them, moving. Hover any column to stop it and read a card; every card with a confirmed website links straight to it.`}
      >
        <SupplyWall />
      </Section>

      <Section
        id="customers"
        tone="white"
        title="Supplied by sector."
        intro="The same list, searchable. Filter by your own sector or search a name, then open a card to see what we supply into that industry and to visit the company’s own site."
      >
        <CustomerExplorer />
      </Section>

      <Section
        title="Names, not praise."
        intro="A testimonial on a supplier’s own website cannot be checked by the person reading it. A company name that resolves to a real business can be. So this page lists who bought, and leaves the opinions to the people who have them."
      >
        <Points
          wide
          points={[
            { title: "Written testimonials", text: "None published. Nobody here has been asked to say anything about us." },
            {
              title: "Star ratings on this page",
              text: "None. A rating a company issues about itself is worth nothing to a buyer.",
            },
            {
              title: "Order quantities, prices, dates",
              text: "Not published. What a customer buys is their commercial information.",
            },
          ]}
        />
      </Section>

      <Section
        tone="tint"
        title="Other ways to check us."
        intro="A customer list is one signal. These are the rest, and none of them needs you to take our word for anything."
      >
        <LinkCards
          items={[
            {
              href: googleMapsUrl,
              title: "Google Business Profile",
              text: "Reviews there are dated, attached to real Google accounts, and outside our control. If you have bought from us, that is where a review actually counts.",
            },
            {
              href: "/documentation",
              title: "Certificates and data sheets",
              text: "ISO 9001:2015 registration, safety data sheets, and batch certificates of analysis from the source mill. All downloadable without asking us first.",
            },
            {
              href: "/case-studies",
              title: "Anonymous case studies",
              text: "What the requirement was, what was supplied, and what changed. Written without naming the customer or inventing numbers.",
            },
          ]}
        />
      </Section>

      <Closing
        title="Ready to compare a quote?"
        text="Send the product, quantity and destination. The factory desk replies with a price."
        primary={{ href: "/request-a-quote", label: "Request a Quote" }}
        secondary={{ href: "/samples", label: "Order free samples" }}
      />
    </PageShell>
  );
}
