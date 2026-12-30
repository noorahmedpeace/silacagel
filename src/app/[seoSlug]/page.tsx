import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingPage } from "@/components/seo-landing-page";
import {
  getSeoLandingPage,
  highIntentSeoLandingSlugs,
  isSeoLandingSlug,
  landingPageMetadata,
  type SeoLandingSlug,
} from "@/lib/seo-landing-pages";

type SeoSlugPageProps = {
  params: Promise<{
    seoSlug: string;
  }>;
};

// Pages outside the high-intent group that have no folder of their own. Left out
// of the build until 31 Dec 2026, they were rendered on every visit and failed.
const OTHER_SLUGS = [
  "silica-gel-supplier-faisalabad",
  "silica-gel-supplier-gujranwala",
  "silica-gel-supplier-hyderabad",
  "silica-gel-supplier-islamabad",
  "silica-gel-supplier-lahore",
  "silica-gel-supplier-multan",
  "silica-gel-supplier-peshawar",
  "silica-gel-supplier-sialkot",
  "grain-storage-desiccant-supplier",
  "rice-export-container-desiccant",
  "spice-dry-fruit-desiccant-supplier",
] satisfies SeoLandingSlug[];

export function generateStaticParams() {
  return [...highIntentSeoLandingSlugs, ...OTHER_SLUGS].map((seoSlug) => ({ seoSlug }));
}

export async function generateMetadata({ params }: SeoSlugPageProps): Promise<Metadata> {
  const { seoSlug } = await params;

  if (!isSeoLandingSlug(seoSlug)) {
    return {};
  }

  return landingPageMetadata(seoSlug);
}

export default async function DynamicSeoLandingPage({ params }: SeoSlugPageProps) {
  const { seoSlug } = await params;

  if (!isSeoLandingSlug(seoSlug)) {
    notFound();
  }

  return <SeoLandingPage page={getSeoLandingPage(seoSlug)} />;
}
