import Link from "next/link";
import base from "@/components/catalog/base.module.css";
import type { Metadata } from "next";
import { breadcrumbJsonLd } from "@/lib/seo";
import { seoImages, getBlogSeoImage } from "@/lib/seo-images";
import { blogArticles } from "./articles";
import { blogCover } from "@/lib/blog-covers";
import { heroStyles, PageHero } from "@/components/site/page-hero";
import { PageShell, PictureCards, Section } from "@/components/site/sections";

export const metadata: Metadata = {
  title: "Silica Gel Buyer Guides | DryGelWorld",
  description:
    "Buyer guides for silica gel procurement, sachet sizing, container desiccants, indicating gel, SDS, COA, private label, pharma, and food packaging.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Silica Gel Buyer Guides | DryGelWorld",
    description:
      "Buyer guides for silica gel procurement, sachet sizing, container desiccants, indicating gel, SDS, COA, private label, pharma, and food packaging.",
    url: "/blog",
    images: [
      {
        url: seoImages.desiccantSizing.src,
        width: seoImages.desiccantSizing.width,
        height: seoImages.desiccantSizing.height,
        alt: seoImages.desiccantSizing.alt,
      },
    ],
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
            ]),
          ),
        }}
      />
      <PageHero
        size="slim"
        scene="post-moisture-protection-for-international-shipping"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
        title={<>Practical silica gel &amp; desiccant guides for global buyers.</>}
        lead="Guides on sizing, sourcing, documents and moisture protection, written by our export desk to answer the questions procurement teams ask before they order."
      >
        <div className={heroStyles.actions}>
          <Link href="/guides/silica-gel-buyer-guide" className={`${base.button} ${base.primary}`}>
            Read the buyer guide
          </Link>
          <Link href="/tools" className={`${base.button} ${base.ghost}`}>
            Open the calculators
          </Link>
        </div>
      </PageHero>
      <Section title="Latest guides & how-tos.">
        <PictureCards
          lead
          items={blogArticles.map((article) => ({
            href: `/blog/${article.slug}`,
            title: article.title,
            text: article.description,
            image: blogCover(article.slug, getBlogSeoImage(article.slug)),
          }))}
        />
      </Section>
    </PageShell>
  );
}
