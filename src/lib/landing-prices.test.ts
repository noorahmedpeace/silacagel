import { describe, expect, it } from "vitest";
import { priceGroups, usdBandRange } from "./product-data";
import { compactMetaDescription, META_DESCRIPTION_LIMIT } from "./seo";
import { seoLandingPages } from "./seo-landing-pages";
import { silicaGelExporterPage, silicaGelSachetsPage } from "./seo-landing-pages-export";

// Guards the 28 Nov 2026 fixes: prices on landing pages are the /pricing bands,
// nothing renders a broken number, and the export pages' search snippets are
// not cut short.
const allText = (value: unknown) => JSON.stringify(value);

describe("export landing pages", () => {
  it("never print a broken number", () => {
    for (const page of [silicaGelExporterPage, silicaGelSachetsPage]) {
      expect(allText(page)).not.toMatch(/Infinity|NaN|undefined/);
    }
  });

  it("show every sachet at the same USD band as /pricing", () => {
    const rows = silicaGelSachetsPage.comparison?.rows ?? [];
    const sachets = priceGroups
      .filter((group) => group.title === "Small Sizes" || group.title === "Paper Sachet")
      .flatMap((group) => group.items);
    expect(rows.length).toBe(sachets.length);
    sachets.forEach((item, index) => {
      expect(rows[index].values[1]).toBe(usdBandRange(item.exportUsd * 1000));
    });
  });

  it("keep their meta descriptions whole", () => {
    for (const page of [silicaGelExporterPage, silicaGelSachetsPage]) {
      expect(page.metaDescription.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
      expect(compactMetaDescription(page.metaDescription)).toBe(page.metaDescription);
    }
  });

  it("are registered as landing pages", () => {
    expect(seoLandingPages["silica-gel-exporter"]).toBe(silicaGelExporterPage);
    expect(seoLandingPages["silica-gel-sachets"]).toBe(silicaGelSachetsPage);
  });
});

describe("Roman Urdu rate FAQ", () => {
  it("quotes rupee figures from the price list", () => {
    const faq = seoLandingPages["silica-gel-manufacturer-pakistan"].faqs.find((item) =>
      item.question.startsWith("Silica gel ka rate"),
    );
    expect(faq?.answer).toMatch(/Rs \d/);
    expect(faq?.answer).not.toMatch(/Infinity|NaN|undefined/);
  });
});
