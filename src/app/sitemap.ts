import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { seoLandingPages, isNoindexLandingSlug } from "@/lib/seo-landing-pages";
import { productCatalog } from "@/lib/product-data";
import {
  getBlogSeoImage,
  getCompareSeoImage,
  getExportMarketSeoImage,
  getIndustrySeoImage,
  getLandingSeoImage,
  seoImages,
} from "@/lib/seo-images";
import { exportMarkets } from "./export/markets";
import { blogArticles, getArticlePublication } from "./blog/articles";
import { comparePages } from "@/lib/compare-data";
import { supplierComparisons } from "@/lib/supplier-compare-data";
import { caseStudies } from "@/lib/case-study-data";
import { FACTORY_PHOTO_SLUGS, factoryPhotos } from "@/lib/facility-photos";

// Industry slugs are mirrored from src/app/industries/[industry]/page.tsx - keep both in sync.
// Exception: "container-shipping" still has page data there but is a 301
// source since 5 Nov 2026 (-> /shipping-container-desiccant-supplier), so it
// is deliberately left out of this list.
const INDUSTRY_SLUGS = [
  "electronics-packaging",
  "pharma-packaging",
  "leather-footwear-export",
  "food-packaging",
  "textile-garment-export",
  "automotive-parts",
  "defense-and-ammunition-packaging",
] as const;

// The export-desk byline is used by zero articles and reads as a second copy
// of the company story; it stays live (media-kit links it) but noindexed.
const AUTHOR_SLUGS = ["noor-ahmed-khan"] as const;

// Landing slugs that are 301 redirect sources in next.config.ts. They must NOT
// appear in the sitemap (submitting a redirecting URL earns a GSC "Page with
// redirect" notice and wastes crawl budget). Keep in sync with next.config
// redirects(), every internal redirect whose source is otherwise a
// seoLandingPages key belongs here.
const REDIRECTED_SLUGS = new Set<string>([
  "food-grade-silica-gel",
  "blue-silica-gel",
  "orange-silica-gel",
  "electronics-packaging",
  "silica-gel-manufacturer-exporter",
  "silica-gel-exporter-usa",
  "silica-gel-exporter-canada",
  "silica-gel-exporter-germany",
  "cargo-desiccant-supplier",
  "container-desiccants-for-exporters",
  "container-desiccant-supplier-worldwide",
  "silica-gel-packets-manufacturer",
  "silica-gel-packets-wholesale",
  "moisture-absorber-manufacturer",
  "shipping-container-moisture-control",
  "container-desiccant",
  "container-desiccant-supplier",
  "bentonite-clay",
  "documents",
  // Duplicate-cluster consolidation, 4 Sep 2026 (see next.config.ts).
  "desiccant-manufacturer",
  "industrial-desiccant",
  "packaging-desiccant-manufacturer",
  "desiccant-bags",
  "desiccants-for-pharma-industry",
  "hair-nets-for-food-industry",
  // Duplicate-cluster consolidation, 5 Nov 2026 (see next.config.ts).
  // "drygelworld" and "private-label-desiccant-packets" have their own app
  // routes but are also landing keys, so the landing loop below would emit
  // them (drygelworld only stayed out because it was a STATIC_ROUTES entry).
  "private-label-silica-gel-supplier",
  "private-label-desiccant-packets",
  "oem-silica-gel-manufacturer",
  "silica-gel-supplier-uk",
  "global-silica-gel-supplier",
  "silica-gel-manufacturer-china-alternative",
  "hair-net-supplier",
  "food-grade-hair-nets",
  "disposable-hair-nets",
  "beard-cover-supplier",
  "drygelworld",
]);

const STATIC_ROUTES = [
  "",
  "/about",
  "/pricing",
  "/products",
  "/contact",
  "/request-a-quote",
  "/privacy-policy",
  "/terms-of-use",
  "/samples",
  "/faq",
  "/blog",
  "/case-studies",
  "/reviews",
  "/documentation",
  "/certifications",
  "/dispensers",
  // "/bulk-sales" and "/drygelworld" left this list on 5 Nov 2026: both are
  // 301 sources now (see next.config.ts).
  "/private-label",
  "/videos",
  "/contract-packaging-services",
  "/soap-packing-services",
  "/flow-wrap-packing-services",
  "/export",
  "/worldwide-supply",
  "/compare",
  "/compare/suppliers",
  "/guides",
  "/guides/silica-gel-buyer-guide",
  "/guides/desiccant-glossary",
  "/guides/desiccant-quantity-guide",
  "/media-kit",
  "/industries",
  "/tools",
  "/tools/container-desiccant-calculator",
  "/tools/silica-gel-calculator",
  "/tools/desiccant-unit-calculator",
] as const;

const staticRouteImages: Partial<Record<(typeof STATIC_ROUTES)[number], string[]>> = {
  "/tools/silica-gel-calculator": [seoImages.desiccantSizing.src],
  "/tools/desiccant-unit-calculator": [seoImages.desiccantSizing.src],
  "": [seoImages.defaultOg.src, seoImages.silicaGelSachets.src],
  "/products": [seoImages.silicaGelSachets.src, seoImages.industrialBulk.src, seoImages.containerDesiccant.src],
  "/blog": [seoImages.buyerGuideProcess.src, seoImages.desiccantSizing.src],
  "/export": [seoImages.exportRouteHumidity.src, seoImages.exportLogistics.src],
  "/worldwide-supply": ["/facility/warehouse-aisle-rolls-bags.webp", seoImages.containerDesiccant.src],
  // Every photo listed for a page is one the page shows.
  "/about": [
    ...factoryPhotos.map((photo) => photo.src),
    "/facility/warehouse-bulk-bags.webp",
    "/facility/nonwoven-fabric-rolls.webp",
    "/facility/bulk-stock-made-in-china.webp",
  ],
  "/certifications": [
    "/facility/production-floor-sachet-line.webp",
    "/facility/warehouse-bulk-bags.webp",
    "/facility/finished-sachet-inventory.webp",
  ],
  "/compare": [
    seoImages.silicaGelVsClay.src,
    seoImages.silicaGelVsMolecularSieve.src,
    seoImages.silicaGelVsOxygenAbsorber.src,
  ],
  "/guides/silica-gel-buyer-guide": [seoImages.buyerGuideProcess.src],
  "/guides/desiccant-quantity-guide": [seoImages.containerHumidityDamage.src],
  "/case-studies": [seoImages.moistureProtection.src],
  "/private-label": [seoImages.privateLabelPackaging.src],
  "/documentation": [seoImages.pharmaDesiccant.src],
};

function sitemapImages(paths: string[]) {
  return paths.map((path) => absoluteUrl(path));
}

export default function sitemap(): MetadataRoute.Sitemap {
  // lastmod policy (28 Sep 2026): emit lastModified ONLY where a real
  // per-page date exists (blog articles, markets with updatedAt). The
  // previous shared constant stamped 190 URLs with one identical date -
  // including 11 pages created after it - and a provably wrong lastmod gets
  // the signal discounted for the whole file. Per the sitemaps spec, no
  // lastmod is better than a false one.
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    entries.push({
      url: absoluteUrl(route),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.7,
      images: sitemapImages(staticRouteImages[route] ?? [seoImages.defaultOg.src]),
    });
  }

  for (const product of productCatalog) {
    entries.push({
      url: absoluteUrl(`/products/${product.slug}`),
      changeFrequency: "monthly",
      priority: 0.85,
      images: sitemapImages([product.heroImage]),
    });
  }

  // Slugs that also have a bespoke static route (e.g. "/private-label") are
  // emitted above in the STATIC_ROUTES loop; skip them here so the URL is not
  // listed twice with divergent metadata.
  const staticRouteSlugs = new Set(STATIC_ROUTES.map((r) => r.replace(/^\//, "")));

  for (const slug of Object.keys(seoLandingPages)) {
    if (REDIRECTED_SLUGS.has(slug)) continue; // don't sitemap a 301 source
    if (staticRouteSlugs.has(slug)) continue; // already emitted as a static route
    if (isNoindexLandingSlug(slug)) continue; // thin permutation page, noindexed
    const page = seoLandingPages[slug as keyof typeof seoLandingPages];
    const image = getLandingSeoImage(page);

    entries.push({
      url: absoluteUrl(`/${slug}`),
      changeFrequency: "monthly",
      priority: 0.8,
      images: sitemapImages([
        image.src,
        ...(FACTORY_PHOTO_SLUGS.includes(slug) ? factoryPhotos.map((photo) => photo.src) : []),
      ]),
    });
  }

  for (const slug of INDUSTRY_SLUGS) {
    const image = getIndustrySeoImage(slug);

    entries.push({
      url: absoluteUrl(`/industries/${slug}`),
      changeFrequency: "monthly",
      priority: 0.7,
      images: sitemapImages([image.src]),
    });
  }

  for (const market of exportMarkets) {
    const image = getExportMarketSeoImage(market.slug);

    entries.push({
      url: absoluteUrl(`/export/${market.slug}`),
      ...(market.updatedAt ? { lastModified: new Date(market.updatedAt) } : {}),
      changeFrequency: "monthly",
      priority: 0.7,
      images: sitemapImages([image.src]),
    });
  }

  for (const article of blogArticles) {
    const image = getBlogSeoImage(article.slug);
    // Per-article freshness: use the real updatedAt date so Google sees genuine
    // per-URL lastmod instead of one shared sitemap date across all articles.
    const articleLastModified = new Date(getArticlePublication(article.slug).updatedAt);

    entries.push({
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: articleLastModified,
      changeFrequency: "monthly",
      priority: 0.6,
      images: sitemapImages([image.src]),
    });
  }

  for (const page of comparePages) {
    const image = getCompareSeoImage(page.slug);

    entries.push({
      url: absoluteUrl(`/compare/${page.slug}`),
      changeFrequency: "monthly",
      priority: 0.8,
      images: sitemapImages([image.src]),
    });
  }

  for (const comparison of supplierComparisons) {
    entries.push({
      url: absoluteUrl(`/compare/suppliers/${comparison.slug}`),
      changeFrequency: "monthly",
      priority: 0.65,
      images: sitemapImages([seoImages.defaultOg.src]),
    });
  }

  for (const slug of AUTHOR_SLUGS) {
    entries.push({
      url: absoluteUrl(`/authors/${slug}`),
      changeFrequency: "yearly",
      priority: 0.4,
    });
  }

  for (const study of caseStudies) {
    entries.push({
      url: absoluteUrl(`/case-studies/${study.slug}`),
      changeFrequency: "monthly",
      priority: 0.75,
      images: sitemapImages([study.image]),
    });
  }

  return entries;
}
