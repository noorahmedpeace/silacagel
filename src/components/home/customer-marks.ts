/**
 * How each customer appears in the homepage strip, in display order. Names and
 * links stay in `customerReferences`; this only adds the trimmed logo files and
 * the text shown beside a mark that does not spell out the company name.
 * Three companies have no usable logo file, so they appear by name only.
 */
export type CustomerMark = {
  /** Must match a `customerReferences` name. */
  name: string;
  logo?: string;
  width?: number;
  height?: number;
  /** Display height in pixels, balanced by eye across the strip. */
  show?: number;
  /** Printed next to the logo; omitted when the logo already reads as the name. */
  label?: string;
};

export const customerMarks: CustomerMark[] = [
  { name: "GSK", logo: "/home/logos/gsk.png", width: 128, height: 128, show: 44, label: "GSK" },
  { name: "Hilton Pharma", logo: "/home/logos/hilton.png", width: 87, height: 88, show: 60 },
  { name: "Trious Pharma", logo: "/customer-logos/trious.svg", width: 44, height: 44, show: 44, label: "Trious Pharma" },
  { name: "PharmEvo", logo: "/home/logos/pharmevo.png", width: 256, height: 123, show: 60 },
  { name: "Al Rahim Textile", logo: "/home/logos/al-rahim.png", width: 101, height: 54, show: 44, label: "Al Rahim Textile" },
  { name: "Lucky Textile Mills", label: "Lucky Textile Mills" },
  { name: "IC Pharma", logo: "/home/logos/ic-pharma.png", width: 182, height: 192, show: 44, label: "IC Pharma" },
  { name: "Schazoo Zaka Pharma", logo: "/home/logos/schazoo.png", width: 128, height: 128, show: 64 },
  { name: "L.C.I. Pakistan", logo: "/home/logos/lci.png", width: 116, height: 128, show: 44, label: "L.C.I. Pakistan" },
  { name: "AGP Pakistan", logo: "/home/logos/agp.png", width: 117, height: 48, show: 44 },
  { name: "Barrett Hodgson Pakistan", logo: "/home/logos/barrett-hodgson.png", width: 128, height: 128, show: 44, label: "Barrett Hodgson Pakistan" },
  { name: "Hinucon Pharma", logo: "/home/logos/hinucon.png", width: 107, height: 111, show: 64 },
  { name: "Tabros Pharma", logo: "/home/logos/tabros.png", width: 40, height: 43, show: 44, label: "Tabros Pharma" },
  { name: "Intex Pakistan", label: "Intex Pakistan" },
  { name: "Davis Pharma", logo: "/home/logos/davis.png", width: 115, height: 115, show: 44, label: "Davis Pharma" },
  { name: "Neutro Pharma", logo: "/home/logos/neutro.png", width: 1026, height: 540, show: 58 },
  { name: "Genetics Pharma", logo: "/home/logos/genetics.png", width: 67, height: 67, show: 44, label: "Genetics Pharma" },
  { name: "Hi Nutrition", logo: "/home/logos/hinutrition.png", width: 206, height: 132, show: 62 },
  { name: "High-Q Pharma", logo: "/home/logos/highq.png", width: 124, height: 124, show: 44, label: "High-Q Pharma" },
  { name: "D.L. Nash", logo: "/home/logos/dlnash.png", width: 128, height: 128, show: 44, label: "D.L. Nash" },
  { name: "Utopia Industries", logo: "/home/logos/utopia.png", width: 142, height: 52, show: 52 },
  { name: "Irfan Numan Rice Mill", label: "Irfan Numan Rice Mill" },
  { name: "Premier Cables", logo: "/home/logos/premier-cables.png", width: 114, height: 110, show: 44, label: "Premier Cables" },
  { name: "Matco Rice", logo: "/home/logos/matco.png", width: 128, height: 128, show: 62 },
  { name: "J.K. Spinning Mills", logo: "/home/logos/jk-group.png", width: 127, height: 127, show: 44, label: "J.K. Spinning Mills" },
];
