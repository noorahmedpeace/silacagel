import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Closing, PageShell, PhotoSplit, Points } from "@/components/site/sections";

// Rewritten 18 Sep 2026 (11-Sep audit P0-5). The previous page sold two
// invented machines ("DT-1200", "DT-1500") with fabricated specs, an "ROI in
// 6 months" claim attributed to non-existent "average clients", a placement
// guarantee, and a cleanroom-standards claim. DryGelWorld does not
// manufacture dispensing machinery. What the factory actually supplies to
// buyers who run dispensers is the CONSUMABLE: sachets in formats matched to
// third-party dispensing equipment. This page now says exactly that and
// nothing more.

export const metadata: Metadata = {
  title: "Desiccant Packets for Dispenser Lines | DryGelWorld",
  description:
    "Silica gel sachets for automated dispensing and insertion equipment: size, material and packaging matched to your machine. Factory-direct from Karachi.",
  alternates: {
    canonical: "/dispensers",
  },
};

const fitPoints = [
  {
    title: "Sachet sizes matched to your feeder",
    desc: "Sachets from 0.5 g to 20 g and packets to 500 g, produced to consistent dimensions so a mechanical feeder or manual insertion station handles them predictably.",
  },
  {
    title: "Materials to your machine's spec",
    desc: "Paper and non-woven sachet materials selected against your equipment and application - send the machine make/model or its packet specification with the RFQ.",
  },
  {
    title: "Packaging for line-side use",
    desc: "Cartons and inner bags organised for line-side replenishment, with counts per carton agreed up front so floor stock stays countable.",
  },
  {
    title: "Documents with every shipment",
    desc: "SDS, COA, and a DMF-free statement, backed by an ISO 9001:2015 quality system for silica desiccant - the paperwork your QA asks for before a consumable goes on the line.",
  },
];

export default function DispensersPage() {
  return (
    <PageShell>
      {/* Hub pages carried no BreadcrumbList while every leaf page under them
          did - the site told Google the tree everywhere except at the branch. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Dispensers", href: "/dispensers" },
            ]),
          ),
        }}
      />
      <PageHero
        scene="night"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Dispensers", href: "/dispensers" },
        ]}
        title="Sachets built for your dispensing equipment."
        lead="DryGelWorld manufactures the consumable, not the machine: silica gel sachets and packets produced to the size, material, and packaging your dispensing or insertion equipment expects."
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
          </Link>
          <Link href="/samples" className={`${base.button} ${base.ghost}`}>
            Get free samples
          </Link>
        </div>
      </PageHero>

      <PhotoSplit
        image={{
          src: "/images/packaging/new-packaging-machine-wide-shot.webp",
          alt: "Automatic packing machine with a conveyor and film reel",
        }}
        title="Matching the sachet to the machine."
        intro="If your line inserts desiccant automatically, or you are specifying a line that will, send the machine's packet specification and we quote against it."
      >
        <Points points={fitPoints.map((point) => ({ title: point.title, text: point.desc }))} />
      </PhotoSplit>

      <Closing
        title="Send your machine's packet spec."
        text="Dimensions, material, unit weight, and count per carton, or simply the equipment make and model, and our export desk works from its documentation. No minimum order quantity on standard formats; printed private-label sachets are the only exception."
        primary={{ href: "/request-a-quote", label: "Request a Dispenser-Format Quote" }}
        secondary={{ href: "/samples", label: "Order free samples" }}
      />
    </PageShell>
  );
}
