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

// 22 Dec 2026 SEO audit: the Pakistan "price" pages print a PKR table read
// from the /pricing list, and their snippets stay whole.
import { formatPkr, pakistanPriceRows, pakistanPriceSpan } from "./pakistan-price-table";
import { beadSourcingStatement } from "./product-data";

describe("Pakistan price tables", () => {
  const all = priceGroups.flatMap((group) => group.items);

  it("print every /pricing item at its own PKR figure", () => {
    const rows = pakistanPriceRows();
    expect(rows.length).toBe(all.length);
    rows.forEach((row, index) => {
      expect(row.values[0]).toBe(formatPkr(all[index].unitPrice));
      expect(allText(row)).not.toMatch(/Infinity|NaN|undefined/);
    });
  });

  it("are on the pages Google shows for price searches", () => {
    for (const slug of ["silica-gel-manufacturer-pakistan", "silica-gel-packets", "silica-gel-supplier-karachi"] as const) {
      const table = seoLandingPages[slug].priceTable;
      expect(table?.rows.length).toBeGreaterThan(0);
      expect(allText(table)).toMatch(/PKR \d/);
    }
  });

  it("keep the Pakistan page snippet whole and priced", () => {
    const description = seoLandingPages["silica-gel-manufacturer-pakistan"].metaDescription;
    expect(description).toContain(pakistanPriceSpan);
    expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
  });
});

describe("bead sourcing wording", () => {
  it("says the beads are sourced, not synthesised", () => {
    expect(beadSourcingStatement).toMatch(/sourced/);
    expect(beadSourcingStatement).toMatch(/do not synthesise/);
    const pakistan = allText(seoLandingPages["silica-gel-manufacturer-pakistan"]);
    expect(pakistan).not.toMatch(/cobalt-free orange indicating gel,/);
    expect(pakistan).not.toMatch(/Local MOQs are lower/);
  });
});

describe("priced snippets", () => {
  it("quote a rupee figure and fit the SERP on every price-table page", () => {
    for (const slug of ["silica-gel-manufacturer-pakistan", "silica-gel-packets", "silica-gel-supplier-karachi"] as const) {
      const description = seoLandingPages[slug].metaDescription;
      expect(description).toMatch(/PKR \d/);
      expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
    }
  });
});

describe("size and per-kg price tables", () => {
  it("price every size page and keep the per-kg snippet whole", () => {
    for (const slug of ["1g-silica-gel-sachets", "2g-silica-gel-sachets", "5g-silica-gel-sachets", "10g-silica-gel-sachets", "silica-gel-per-kg"] as const) {
      const table = seoLandingPages[slug].priceTable;
      expect(table?.rows.length).toBeGreaterThan(0);
      expect(allText(table)).not.toMatch(/Infinity|NaN|undefined/);
    }
    const perKg = seoLandingPages["silica-gel-per-kg"].metaDescription;
    expect(perKg).toMatch(/PKR [\d,]+ to PKR [\d,]+ per kg/);
    // Loose-bead rates (owner-approved 22 Dec 2026) lead the per-kg table and snippet.
    const rows = seoLandingPages["silica-gel-per-kg"].priceTable?.rows ?? [];
    expect(rows.slice(0, 2).map((row) => row.values[0])).toEqual(["PKR 750", "PKR 1,000"]);
    expect(perKg).toContain("white PKR 750, blue PKR 1,000 per kg");
    expect(perKg.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
  });
});

// 26 Dec 2026: /buy-silica-gel answers "where can I buy silica gel".
describe("the buy page", () => {
  const page = seoLandingPages["buy-silica-gel"];

  it("prints rupee and dollar prices from the published list", () => {
    const rows = page.priceTable?.rows ?? [];
    expect(rows.slice(0, 2).map((row) => row.values[0])).toEqual(["PKR 750 per kg", "PKR 1,000 per kg"]);
    expect(rows.length).toBeGreaterThan(8);
    expect(allText(page)).not.toMatch(/Infinity|NaN|undefined/);
    // No dollar rate is published for loose beads.
    expect(rows.slice(0, 2).every((row) => !row.values[1].includes("$"))).toBe(true);
    expect(rows.slice(2).every((row) => row.values[1].includes("$"))).toBe(true);
  });

  it("keeps its title and snippet whole", () => {
    expect(page.title.length).toBeLessThanOrEqual(60);
    expect(page.metaDescription.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
    expect(page.metaDescription).toMatch(/PKR \d/);
  });

  it("offers FOB Karachi only and says the beads are sourced", () => {
    expect(allText(page)).not.toMatch(/\b(CIF|DAP|DDP)\b/);
    expect(allText(page)).toContain("do not synthesise");
  });
});

// 29 Dec 2026: one page per Pakistani price search, each with its own figure.
describe("the per-kg, blue and white price pages", () => {
  const slugs = ["silica-gel-per-kg", "blue-silica-gel-manufacturer", "white-silica-gel"] as const;

  it("show a priced table, title and snippet that are not cut short", () => {
    for (const slug of slugs) {
      const page = seoLandingPages[slug];
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.metaDescription.length).toBeLessThanOrEqual(META_DESCRIPTION_LIMIT);
      expect(page.metaDescription.length).toBeGreaterThanOrEqual(140);
      expect(page.metaDescription).toMatch(/PKR \d/);
      expect(allText(page)).not.toMatch(/Infinity|NaN|undefined/);
    }
  });

  it("price each colour at its own loose-bead rate", () => {
    const blue = seoLandingPages["blue-silica-gel-manufacturer"].priceTable;
    expect(blue?.rows[0].values[0]).toBe("PKR 1,000");
    expect(blue?.offer).toEqual({ low: 1000, high: 1000, count: 1 });
    const white = seoLandingPages["white-silica-gel"].priceTable;
    expect(white?.rows[0].values[0]).toBe("PKR 750");
    expect(allText(white?.rows)).not.toMatch(/blue/i);
    expect(white?.offer.count).toBe(white?.rows.length);
  });
});
