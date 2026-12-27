import type { Metadata } from "next";
import { productCatalog } from "@/lib/product-data";
import { absoluteUrl, breadcrumbJsonLd, pageOpenGraph, siteName } from "@/lib/seo";
import { seoImages } from "@/lib/seo-images";
import { HowToOrder } from "@/components/how-to-order";
import { RevealRoot } from "@/components/ui/reveal-root";
import base from "@/components/catalog/base.module.css";
import { CobaltBeads } from "@/components/catalog/cobalt-beads";
import { FaqSection } from "@/components/catalog/faq-section";
import { FormatLineup } from "@/components/catalog/format-lineup";
import { ProductCatalogue } from "@/components/catalog/product-catalogue";

const productsFaqs = [
  {
    question: "What's the difference between silica gel sachets, beads, and cargo strips?",
    answer:
      "Sachets (0.5g-20g) and carton packs (25g-500g) protect individual product packs and cartons; loose beads serve repackers and bulk industrial moisture control; cargo strips (1kg-5kg) hang at the container ceiling for sea-freight condensation control. Size is matched to enclosed volume, transit time, and route humidity.",
  },
  {
    question: "Should I choose silica gel or clay desiccant?",
    answer:
      "Silica gel adsorbs about 35% more per gram and has the cleaner document story for regulated cargo (pharma, electronics, leather). Activated clay costs less per kg for bulk industrial loadings on shorter, climate-stable routes. Many export programs use both at different cargo tiers.",
  },
  {
    question: "Do you offer private-label or custom-printed sachets?",
    answer:
      "Yes. Printed, private-label silica gel sachets are available with your branding and carton labeling. Confirm packet text, material, MOQ, and document needs at the RFQ stage.",
  },
];

const pageTitle = "Silica Gel Products | Sachets, Bulk Beads & Strips";
const pageDescription =
  "Browse silica gel sachets, bulk beads, container desiccant strips, dry clay desiccant, and PPE for B2B export buyers. SDS and COA support.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: pageOpenGraph(pageTitle, pageDescription, "/products"),
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <RevealRoot className={base.shell}>
      <main>
        <FormatLineup productCount={productCatalog.length} />
        <ProductCatalogue />
        <HowToOrder />
        <CobaltBeads />
        <FaqSection title="Silica gel & desiccant product FAQs" faqs={productsFaqs} />
      </main>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${absoluteUrl("/products")}#hub`,
                name: "Silica Gel & Desiccant Product Catalog",
                description: metadata.description,
                url: absoluteUrl("/products"),
                image: absoluteUrl(seoImages.silicaGelSachets.src),
                inLanguage: "en",
                isPartOf: {
                  "@type": "WebSite",
                  url: absoluteUrl(),
                  name: siteName,
                },
                // No `hasPart` array of bare Product objects here: Google
                // validates each as a Product rich result and rejects it for
                // lacking offers/review/aggregateRating ("11 invalid items").
                // The ItemList below lists the catalogue by URL, and each
                // product page carries its own full Product + Offer schema.
                mainEntity: { "@id": `${absoluteUrl("/products")}#list` },
              },
              {
                "@type": "ItemList",
                "@id": `${absoluteUrl("/products")}#list`,
                itemListElement: productCatalog.map((product, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: product.name,
                  url: absoluteUrl(`/products/${product.slug}`),
                })),
              },
              {
                "@type": "FAQPage",
                "@id": `${absoluteUrl("/products")}#faq`,
                mainEntity: productsFaqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
              breadcrumbJsonLd([
                { name: "Home", href: "/" },
                { name: "Products", href: "/products" },
              ]),
            ],
          }),
        }}
      />
    </RevealRoot>
  );
}
