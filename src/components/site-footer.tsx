import Link from "next/link";
import { ArrowRight, ChevronDown, Factory, FileCheck2, Globe2, ShieldCheck } from "lucide-react";
import {
  companyAddressFull,
  contactEmailChannels,
  createMailtoHref,
  displayPhone,
  mainEmail,
  phoneHref,
  whatsappNumber,
} from "@/lib/product-data";
import { supplierComparisons } from "@/lib/supplier-compare-data";
import styles from "./site-footer.module.css";
import { FooterPour } from "./footer-pour";
import { SocialLinks } from "./social-links";

type FooterLink = { label: string; href: string };
type FooterColumn = {
  title: string;
  links: FooterLink[];
  viewAll?: { label: string; href: string };
};

// Footer-length supplier names: prefer the parenthetical abbreviation when the
// data provides one ("(ISG)"), otherwise drop any "/ alias" tail.
function supplierShortName(name: string): string {
  const abbrev = name.match(/\(([^)]+)\)/);
  if (abbrev) return abbrev[1];
  return name.split(" / ")[0].trim();
}

// Built from the same data as /compare/suppliers, so a supplier added there
// appears here without a second edit.
const supplierMatchups = supplierComparisons.map((comparison) => ({
  label: supplierShortName(comparison.name),
  href: `/compare/suppliers/${comparison.slug}`,
}));

const footerColumns: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { label: "Where to buy silica gel", href: "/buy-silica-gel" },
      { label: "Silica gel (overview)", href: "/silica-gel" },
      { label: "Silica gel packets", href: "/silica-gel-packets" },
      // The all-sizes page replaces the 1g link here; 1g and the other size
      // pages are linked from it, and the column keeps its height.
      { label: "Silica gel sachets, 0.5-20 g", href: "/silica-gel-sachets" },
      {
        label: "Bulk silica gel desiccant",
        href: "/bulk-silica-gel-desiccant",
      },
      { label: "Silica gel per kg", href: "/silica-gel-per-kg" },
      { label: "White silica gel", href: "/white-silica-gel" },
      { label: "Indicating silica gel", href: "/indicating-silica-gel" },
      {
        label: "Non-indicating silica gel",
        href: "/non-indicating-silica-gel",
      },
      {
        label: "Food grade silica gel",
        href: "/food-grade-silica-gel-supplier",
      },
      { label: "Blue silica gel", href: "/blue-silica-gel-manufacturer" },
      { label: "Orange silica gel", href: "/orange-silica-gel-supplier" },
      { label: "Silica gel beads", href: "/silica-gel-beads" },
    ],
    viewAll: { label: "View all products", href: "/products" },
  },
  {
    title: "Resources",
    links: [
      { label: "Request a sample", href: "/samples" },
      { label: "Indicative pricing", href: "/pricing" },
      { label: "All buyer resources", href: "/guides" },
      { label: "All calculators & tools", href: "/tools" },
      {
        label: "Container dosage calculator",
        href: "/tools/container-desiccant-calculator",
      },
      { label: "Silica gel calculator", href: "/tools/silica-gel-calculator" },
      {
        label: "DIN 55473 unit calculator",
        href: "/tools/desiccant-unit-calculator",
      },
      {
        label: "Silica gel buyer guide",
        href: "/guides/silica-gel-buyer-guide",
      },
      {
        label: "Desiccant quantity guide",
        href: "/guides/desiccant-quantity-guide",
      },
      { label: "Desiccant comparisons", href: "/compare" },
      { label: "Documents (SDS, COA)", href: "/documentation" },
      { label: "Technical FAQ", href: "/faq" },
    ],
    viewAll: { label: "Visit the buyer blog", href: "/blog" },
  },
  {
    // Pakistan supply is a different buyer from the export markets above: PKR
    // prices, road delivery from the Karachi factory, WhatsApp first. It used
    // to be one Karachi link buried in the export column.
    title: "Supply in Pakistan",
    links: [
      {
        label: "Silica gel supplier Karachi",
        href: "/silica-gel-supplier-karachi",
      },
      {
        label: "Silica gel supplier Lahore",
        href: "/silica-gel-supplier-lahore",
      },
      {
        label: "Silica gel supplier Faisalabad",
        href: "/silica-gel-supplier-faisalabad",
      },
      {
        label: "Silica gel supplier Sialkot",
        href: "/silica-gel-supplier-sialkot",
      },
      {
        label: "Silica gel supplier Islamabad",
        href: "/silica-gel-supplier-islamabad",
      },
      {
        label: "Silica gel supplier Multan",
        href: "/silica-gel-supplier-multan",
      },
      {
        label: "Silica gel supplier Gujranwala",
        href: "/silica-gel-supplier-gujranwala",
      },
      {
        label: "Silica gel supplier Peshawar",
        href: "/silica-gel-supplier-peshawar",
      },
      {
        label: "Silica gel supplier Hyderabad",
        href: "/silica-gel-supplier-hyderabad",
      },
      {
        label: "Silica gel manufacturer Pakistan",
        href: "/silica-gel-manufacturer-pakistan",
      },
      {
        label: "Contract packing services",
        href: "/contract-packaging-services",
      },
      { label: "Prices in PKR", href: "/pricing" },
    ],
    viewAll: {
      label: "Request a PKR quote",
      href: "/request-a-quote?destination=Pakistan",
    },
  },
  {
    title: "Industries",
    links: [
      { label: "Pharmaceutical desiccant", href: "/pharmaceutical-desiccant" },
      {
        label: "Electronic packaging desiccant",
        href: "/electronic-packaging-desiccant",
      },
      {
        label: "Electronics packaging",
        href: "/industries/electronics-packaging",
      },
      { label: "Pharma packaging", href: "/industries/pharma-packaging" },
      {
        label: "Leather and footwear export",
        href: "/industries/leather-footwear-export",
      },
      { label: "Food packaging", href: "/industries/food-packaging" },
      // The industry page 301s here since 5 Nov 2026 (next.config.ts).
      { label: "Container shipping", href: "/shipping-container-desiccant-supplier" },
      {
        label: "Textile and garment export",
        href: "/industries/textile-garment-export",
      },
      { label: "Automotive parts", href: "/industries/automotive-parts" },
      {
        label: "Defence and ammunition",
        href: "/industries/defense-and-ammunition-packaging",
      },
      { label: "Case studies", href: "/case-studies" },
    ],
    viewAll: { label: "All industries", href: "/industries" },
  },
  {
    title: "Export Markets",
    links: [
      { label: "Silica gel exporter (terms)", href: "/silica-gel-exporter" },
      { label: "Worldwide supply, FOB Karachi", href: "/worldwide-supply" },
      { label: "UAE silica gel supplier", href: "/export/uae" },
      { label: "Saudi Arabia supplier", href: "/export/saudi-arabia" },
      { label: "Qatar supplier", href: "/export/qatar" },
      { label: "USA export", href: "/export/usa" },
      { label: "UK supplier", href: "/export/uk" },
      { label: "Germany supplier", href: "/export/germany" },
      { label: "India supplier", href: "/export/india" },
    ],
    viewAll: { label: "All export markets", href: "/export" },
  },
  {
    title: "Desiccant Range",
    links: [
      { label: "Bentonite clay desiccant", href: "/clay-desiccant-supplier" },
      {
        label: "Industrial desiccant supplier",
        href: "/industrial-desiccant-supplier",
      },
      { label: "Desiccant bags supplier", href: "/desiccant-bags-supplier" },
      {
        label: "Moisture absorber supplier",
        href: "/moisture-absorber-supplier",
      },
      {
        label: "Container desiccant strips",
        href: "/container-desiccant-strips",
      },
      {
        label: "Shipping container desiccant",
        href: "/shipping-container-desiccant-supplier",
      },
      { label: "Dry clay exporter Europe", href: "/dry-clay-exporter-europe" },
    ],
    viewAll: { label: "View all formats", href: "/products" },
  },
  {
    // Split out of "Company" (Sep 2026). Two different intents were sharing one
    // column: a buyer checking who we are, and a buyer asking what we can make
    // for them.
    title: "Manufacturing",
    links: [
      { label: "Silica gel manufacturer", href: "/silica-gel-manufacturer" },
      { label: "Silica gel supplier", href: "/silica-gel-supplier" },
      // OEM and private-label packets 301 to /private-label since 5 Nov 2026,
      // so one link carries all three.
      { label: "Private label and OEM", href: "/private-label" },
      {
        label: "Contract packaging services",
        href: "/contract-packaging-services",
      },
      { label: "Bulk & wholesale supply", href: "/bulk-silica-gel-desiccant" },
      { label: "Soap packing services", href: "/soap-packing-services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      // GSC, 13 Aug: /reviews came back "Crawled - currently not indexed".
      // robots allowed, fetch successful, in the sitemap - but the whole site
      // pointed one single link at it, from the homepage. Google looked and
      // judged it peripheral. It belongs here on merit anyway: it is the
      // named-customer page, which is what a buyer checking credentials wants
      // next to About and Certifications.
      { label: "Customers we supply", href: "/reviews" },
      { label: "Certifications", href: "/certifications" },
      { label: "Contact", href: "/contact" },
      { label: "Media kit", href: "/media-kit" },
      { label: "Videos", href: "/videos" },
    ],
  },
];

// Two closed folders instead of a hundred open links. <details> keeps every
// link in the HTML, so crawlers and find-in-page still reach them.
const COMPARE = "Compare Suppliers";
const folders: { title: string; groups: string[] }[] = [
  {
    title: "Products, industries and company",
    groups: ["Products", "Desiccant Range", "Industries", "Manufacturing", "Company"],
  },
  {
    title: "Export, tools and comparisons",
    groups: ["Export Markets", "Supply in Pakistan", "Resources", COMPARE],
  },
];

const trustBadges = [
  { icon: ShieldCheck, label: "ISO 9001:2015 certified", href: "/documentation" },
  { icon: FileCheck2, label: "COA with every batch on request" },
  { icon: Factory, label: "Manufacturing since 1983" },
  { icon: Globe2, label: "190+ countries shipped (company figure)" },
];

function LinkGroup({ column }: { column: FooterColumn }) {
  return (
    <nav aria-label={`${column.title} footer links`} className={styles.column}>
      <h3>{column.title}</h3>
      <ul className={styles.linkList}>
        {column.links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
        {column.viewAll ? (
          <li>
            <Link className={styles.viewAll} href={column.viewAll.href}>
              {column.viewAll.label} <span aria-hidden="true">→</span>
            </Link>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}

function SupplierLinks() {
  return (
    <nav aria-label="Supplier comparison links" className={styles.column}>
      <h3>{COMPARE}</h3>
      <ul className={styles.linkList}>
        {supplierMatchups.map((matchup) => (
          <li key={matchup.href}>
            <Link href={matchup.href}>DryGelWorld vs {matchup.label}</Link>
          </li>
        ))}
        <li>
          <Link className={styles.viewAll} href="/compare/suppliers">
            All supplier comparisons <span aria-hidden="true">→</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const whatsappMessage = encodeURIComponent(
    "Hello, I'm requesting a Dry Gel World silica gel export quote. Please advise pricing, lead time, documentation, and shipping terms.",
  );

  return (
    <footer
      className={styles.footer}
      data-nav="dark"
      aria-label="Dry Gel World footer navigation"
    >
      <FooterPour />

      <div className={styles.top} data-floor="narrow">
        <h2>Find the right silica gel supply path.</h2>
        <p>
          Compare product formats, export support, and private label, or go
          straight to your industry guide.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/request-a-quote">
            Request Export Quote
          </Link>
          <a
            className={styles.whatsapp}
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <Link className={styles.textLink} href="/products">
            View Products
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
          </Link>
        </div>
      </div>

      <div className={styles.emails} data-floor="wide" aria-label="Email directory" role="group">
        <a
          className={styles.mainEmail}
          href={createMailtoHref(mainEmail, "DryGelWorld primary inquiry")}
          rel="nofollow"
        >
          <span>Email us directly</span>
          <strong>{mainEmail}</strong>
        </a>
        {contactEmailChannels.map((channel) => (
          <a
            className={styles.email}
            href={createMailtoHref(channel.email, channel.defaultSubject)}
            key={channel.id}
            rel="nofollow"
          >
            <span>{channel.shortLabel}</span>
            <strong>{channel.email}</strong>
          </a>
        ))}
      </div>

      <div className={styles.folders}>
        {folders.map((folder) => (
          <details className={styles.folder} key={folder.title}>
            <summary>
              {folder.title}
              <ChevronDown aria-hidden="true" size={18} strokeWidth={2} />
            </summary>
            <div className={styles.groups}>
              {folder.groups.map((title) =>
                title === COMPARE ? (
                  <SupplierLinks key={title} />
                ) : (
                  footerColumns
                    .filter((column) => column.title === title)
                    .map((column) => <LinkGroup column={column} key={title} />)
                ),
              )}
            </div>
          </details>
        ))}
      </div>

      <div className={styles.trustRow}>
        {trustBadges.map((badge) => (
          <span className={styles.trustBadge} key={badge.label}>
            <badge.icon aria-hidden="true" size={18} strokeWidth={1.8} />
            {badge.href ? <Link href={badge.href}>{badge.label}</Link> : badge.label}
          </span>
        ))}
        <SocialLinks className={styles.social} />
      </div>

      <div className={styles.bottomBar}>
        <span className={styles.copyright}>
          © 2026 DryGelWorld. All rights reserved.
        </span>
        <div className={styles.bottomMeta}>
          {/* No human-facing /sitemap.xml link: it renders as raw XML (poor UX)
              and Google already discovers it via robots.txt (see robots.ts). */}
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-use">Terms</Link>
          <address>{companyAddressFull}</address>
          <a href={`tel:${phoneHref}`}>{displayPhone}</a>
        </div>
      </div>
    </footer>
  );
}
