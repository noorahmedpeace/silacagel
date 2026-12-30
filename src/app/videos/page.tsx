import Link from "next/link";
import type { Metadata } from "next";
import { absoluteUrl, breadcrumbJsonLd, brandName } from "@/lib/seo";
import base from "@/components/catalog/base.module.css";
import kit from "@/components/site/kit.module.css";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { Closing, PageShell } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Silica Gel Videos | DryGelWorld Desiccant Manufacturer",
  description:
    "Watch DryGelWorld silica gel videos showing packets, beads, container desiccants, and export supply from Karachi, Pakistan.",
  alternates: {
    canonical: "/videos",
  },
  openGraph: {
    title: "Silica Gel Videos | DryGelWorld Desiccant Manufacturer",
    description:
      "DryGelWorld product videos for export buyers evaluating silica gel desiccants.",
    url: "/videos",
    type: "website",
  },
};

// Self-hosted video assets live in /public/videos. Titles and descriptions are
// brand/product-accurate; refine per-clip once exact content is confirmed, and
// add `embedUrl` here once the clips are live on the YouTube channel
// (https://www.youtube.com/@DryGelWorld) for the strongest video ranking.
const UPLOAD_DATE = "2026-06-24";

type SiteVideo = {
  title: string;
  description: string;
  file: string;
  poster: string;
  /** https://www.youtube.com/embed/<id>, once this exact clip is on the channel. */
  embedUrl?: string;
};

const videos: SiteVideo[] = [
  {
    title: "DryGelWorld: Silica Gel Desiccant Manufacturer and Exporter in Karachi, Pakistan",
    description:
      "Company overview: who we are and what we make. DryGelWorld has manufactured and exported silica gel desiccant from Karachi, Pakistan since 1983, supplying packets, bulk beads, and container desiccants to B2B buyers worldwide.",
    file: "/videos/drygelworld-silica-gel-manufacturer-karachi.mp4",
    poster: "/video-covers/drygelworld-silica-gel-manufacturer-karachi.webp",
  },
  {
    title: "DryGelWorld Silica Gel Packets & Container Desiccants",
    description:
      "Product walkthrough: silica gel packets and container desiccant strips, and where each one fits in export cartons or ocean-freight containers.",
    file: "/videos/drygelworld-silica-gel-packets-container-desiccant.mp4",
    poster: "/video-covers/drygelworld-silica-gel-packets-container-desiccant.webp",
  },
  {
    title: "DryGelWorld Silica Gel Desiccant Product Showcase",
    description:
      "Inside the range: desiccant products used in packaging, container loading, and warehouse storage before they reach the buyer.",
    file: "/videos/drygelworld-desiccant-production-packaging.mp4",
    poster: "/video-covers/drygelworld-desiccant-production-packaging.webp",
  },
  {
    title: "DryGelWorld Industrial Silica Gel Desiccant Supply",
    description:
      "What we ship: sachets, bulk beads, and cargo strips for exporters and packaging buyers, with SDS and COA documentation on request.",
    file: "/videos/drygelworld-industrial-desiccant-export-supply.mp4",
    poster: "/video-covers/drygelworld-industrial-desiccant-export-supply.webp",
  },
  {
    title: "Silica Gel Beads Close-Up Visualization",
    description:
      "A close-up look at silica gel beads, the amorphous silicon dioxide material that does the actual moisture absorption.",
    file: "/videos/silica-beads-glass-container-3d.mp4",
    poster: "/video-covers/silica-beads-glass-container-3d.webp",
  },
];


export default function VideosPage() {
  return (
    <PageShell>
      <PageHero
        size="slim"
        scene="kraft"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Videos", href: "/videos" },
        ]}
        title="See DryGelWorld in action."
        lead={
          <>
            Silica gel packets, beads, and container desiccants in use, for buyers who want to see how each format works before they
            send an RFQ. For more, follow{" "}
            <a href="https://www.youtube.com/@DryGelWorld" rel="me noopener noreferrer" target="_blank">
              @DryGelWorld on YouTube
            </a>
            .
          </>
        }
      >
        <div className={heroStyles.actions}>
          <Link href="/request-a-quote" className={`${base.button} ${base.primary}`}>
            Request a quote
          </Link>
          <Link href="/products" className={`${base.button} ${base.ghost}`}>
            See all products
          </Link>
        </div>
      </PageHero>

      <section className={kit.section} aria-label="Videos">
        <div className={base.wrap}>
          <ul className={kit.films}>
            {videos.map((v) => (
              <li key={v.file}>
                <video controls preload="metadata" poster={v.poster}>
                  <source src={v.file} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <h2>{v.title}</h2>
                <p>{v.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing
        title="Want to hold one?"
        text="Sample material is free (200 to 300 g). You cover the courier."
        primary={{ href: "/samples", label: "Order free samples" }}
        secondary={{ href: "/request-a-quote", label: "Request a Quote" }}
      />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              ...videos.map((v) => ({
                "@type": "VideoObject",
                "@id": `${absoluteUrl("/videos")}#${v.file.split("/").pop()?.replace(/\.mp4$/, "")}`,
                name: v.title,
                description: v.description,
                thumbnailUrl: absoluteUrl(v.poster),
                uploadDate: UPLOAD_DATE,
                contentUrl: absoluteUrl(v.file),
                ...(v.embedUrl ? { embedUrl: v.embedUrl } : {}),
                inLanguage: "en",
                publisher: {
                  "@type": "Organization",
                  "@id": `${absoluteUrl()}#organization`,
                  name: brandName,
                  url: absoluteUrl(),
                },
              })),
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Videos", href: "/videos" },
              ]),
            ],
          }),
        }}
      />
    </PageShell>
  );
}
