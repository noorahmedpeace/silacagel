"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { opensDark } from "@/lib/opens-dark";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Apple,
  BookOpen,
  Boxes,
  Calculator,
  Car,
  CircleDollarSign,
  ChevronDown,
  Container,
  Cpu,
  Factory,
  FileText,
  Footprints,
  Globe,
  HandHelping,
  HardHat,
  Home,
  Layers,
  Library,
  MapPin,
  Menu,
  Newspaper,
  Package,
  Pill,
  Scale,
  Shield,
  Ship,
  ShoppingBag,
  Shirt,
  Sparkles,
  Tag,
  Target,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { HeaderSearch } from "./header-search";
import { displayPhone, phoneHref, mainEmail, productCatalog } from "@/lib/product-data";
import { flagFor } from "@/lib/flags";
import { useQuoteCart } from "@/lib/use-quote-cart";
import styles from "./site-header.module.css";

type NavLink = { label: string; href: string; icon: LucideIcon; desc?: string; /** Shown instead of the icon. */ picture?: string };
type NavGroup = {
  label: string;
  icon: LucideIcon;
  accent: string;
  href?: string;
  children: NavLink[];
  /** Subdued trailing group rendered after the main grid (e.g. PPE supplies). */
  trailingLabel?: string;
  trailing?: NavLink[];
};

const navGroups: NavGroup[] = [
  {
    label: "Products",
    icon: Boxes,
    accent: "#0067c5",
    href: "/products",
    children: [
      { label: "All products", href: "/products", icon: Boxes, desc: "Full silica gel & desiccant range" },
      { label: "Paper sachets", href: "/products/paper-sachets", icon: Package, desc: "Breathable B2B default sachets" },
      { label: "Retail sachets", href: "/products/retail-sachets", icon: ShoppingBag, desc: "Printed consumer-ready packets" },
      { label: "Bulk silica gel (by kg)", href: "/products/bulk-industrial", icon: Layers, desc: "By kg, drums & jumbo bags" },
      { label: "Cargo container strips", href: "/products/container-strips", icon: Container, desc: "1-5 kg cargo hanging strips" },
      { label: "Calcium chloride strips", href: "/products/calcium-chloride-container-strip", icon: Container, desc: "High-uptake hanging strips" },
      { label: "Calcium chloride bulk", href: "/products/calcium-chloride-container-bulk", icon: Layers, desc: "Bulk bags for cargo moisture" },
      { label: "Dry clay desiccant", href: "/products/dry-clay-desiccant", icon: Shield, desc: "Cost-tier container moisture control" },
      { label: "Humidity indicator cards", href: "/products/humidity-indicator-cards", icon: Target, desc: "Visual RH check for dry packs" },
    ],
    trailingLabel: "Other supplies (PPE)",
    trailing: [
      { label: "Powder-free nitrile gloves", href: "/products/powder-free-blue-nitrile-gloves", icon: HandHelping, desc: "Blue examination gloves" },
      { label: "Powdered nitrile gloves", href: "/products/powdered-nitrile-examination-gloves", icon: HandHelping, desc: "Examination gloves, powdered" },
      { label: "Bouffant hair nets", href: "/products/hair-nets", icon: HardHat, desc: "Food & factory hair nets" },
      { label: "Beard covers", href: "/products/beard-covers", icon: HardHat, desc: "Disposable PPE beard covers" },
    ],
  },
  {
    label: "Industries",
    icon: Factory,
    accent: "#0d9488",
    href: "/industries",
    children: [
      { label: "All industries", href: "/industries", icon: Factory, desc: "Desiccants by application" },
      { label: "Electronics", href: "/industries/electronics-packaging", icon: Cpu, desc: "PCBs, devices, MSL components" },
      { label: "Pharma", href: "/industries/pharma-packaging", icon: Pill, desc: "Bottles, blisters, secondary packs" },
      { label: "Food packaging", href: "/industries/food-packaging", icon: Apple, desc: "Dry goods & food cartons" },
      { label: "Leather & footwear", href: "/industries/leather-footwear-export", icon: Footprints, desc: "Mould risk on long hauls" },
      { label: "Textile & garment", href: "/industries/textile-garment-export", icon: Shirt, desc: "Mildew & dye-migration control" },
      { label: "Container shipping", href: "/shipping-container-desiccant-supplier", icon: Ship, desc: "Container rain & condensation" },
      { label: "Automotive parts", href: "/industries/automotive-parts", icon: Car, desc: "Rust on exported metal parts" },
      { label: "Defense & ammunition", href: "/industries/defense-and-ammunition-packaging", icon: Target, desc: "Corrosion control to MIL/DIN spec" },
    ],
  },
  {
    label: "Export",
    icon: Globe,
    accent: "#16a34a",
    href: "/export",
    children: [
      { label: "Export hub", href: "/export", icon: Globe, desc: "Incoterms, MOQ & markets" },
      { label: "Worldwide supply", href: "/worldwide-supply", icon: Ship, picture: flagFor("world"), desc: "FOB Karachi: who arranges what" },
      { label: "Silica gel supplier", href: "/silica-gel-supplier", icon: Globe, desc: "All formats, worldwide delivery" },
      { label: "USA", href: "/export/usa", icon: MapPin, picture: flagFor("usa") },
      { label: "United Kingdom", href: "/export/uk", icon: MapPin, picture: flagFor("uk") },
      { label: "Germany", href: "/export/germany", icon: MapPin, picture: flagFor("germany") },
      { label: "UAE", href: "/export/uae", icon: MapPin, picture: flagFor("uae") },
      { label: "Saudi Arabia", href: "/export/saudi-arabia", icon: MapPin, picture: flagFor("saudi-arabia") },
      { label: "India", href: "/export/india", icon: MapPin, picture: flagFor("india") },
      { label: "Canada", href: "/export/canada", icon: MapPin, picture: flagFor("canada") },
      { label: "Australia", href: "/export/australia", icon: MapPin, picture: flagFor("australia") },
      { label: "Africa", href: "/export/africa", icon: MapPin, picture: flagFor("africa") },
    ],
  },
  // Co-packing sits after the desiccant path, not second in the bar. Leading
  // with soap wrapping and flow-wrap reads as a general packing trader, which
  // undercuts the desiccant-manufacturer positioning the rest of the site is
  // built on. The pages keep their URLs and stay one click away.
  {
    label: "Services",
    icon: Sparkles,
    accent: "#b45309",
    href: "/contract-packaging-services",
    children: [
      { label: "Private label desiccants", href: "/private-label", icon: Tag, desc: "OEM sachet branding on our products" },
      { label: "Contract packaging", href: "/contract-packaging-services", icon: Package, desc: "We pack your product on our lines" },
      { label: "Soap packing & wrapping", href: "/soap-packing-services", icon: Sparkles, desc: "Flow-wrap soap bars in pearlized BOPP" },
      { label: "Flow wrap co-packing", href: "/flow-wrap-packing-services", icon: Layers, desc: "Pillow-pack, published specs & limits" },
    ],
  },
  {
    label: "Resources",
    icon: BookOpen,
    accent: "#7c3aed",
    children: [
      { label: "Request a sample", href: "/samples", icon: FileText, desc: "See the product before a bulk order" },
      { label: "Indicative pricing", href: "/pricing", icon: CircleDollarSign, desc: "USD ranges, MOQ & Incoterms" },
      { label: "All buyer resources", href: "/guides", icon: BookOpen, desc: "Guides, glossary, comparisons & tools" },
      { label: "Silica gel buyer guide", href: "/guides/silica-gel-buyer-guide", icon: BookOpen, desc: "Definitive procurement reference" },
      { label: "Desiccant quantity guide", href: "/guides/desiccant-quantity-guide", icon: BookOpen, desc: "How much desiccant per container" },
      { label: "Desiccant glossary", href: "/guides/desiccant-glossary", icon: Library, desc: "Desiccant terms A-Z" },
      { label: "Compare desiccants", href: "/compare", icon: Scale, desc: "Silica gel vs other desiccants" },
      { label: "Compare suppliers", href: "/compare/suppliers", icon: Scale, desc: "DryGelWorld vs other suppliers" },
      { label: "Blog", href: "/blog", icon: Newspaper, desc: "Buyer guides & how-tos" },
      { label: "Videos", href: "/videos", icon: Video, desc: "Product & manufacturer footage" },
      { label: "Documents", href: "/documentation", icon: FileText, desc: "SDS, COA, DMF-free statement" },
      { label: "Customer references", href: "/case-studies", icon: Shield, desc: "Selected silica gel supply references" },
      { label: "All calculators & tools", href: "/tools", icon: Calculator, desc: "Every sizing tool in one place" },
      { label: "Requirement calculator", href: "/tools/container-desiccant-calculator", icon: Calculator, desc: "Size desiccant per container" },
      { label: "Silica gel calculator", href: "/tools/silica-gel-calculator", icon: Calculator, desc: "Sachet count, weight, and cost by pieces, carton, or kg" },
    ],
  },
];

// Low-frequency trust/credibility links live in the slim utility bar above the
// main nav (NN/g "utility navigation"), not as a sixth mega-menu peer.
const utilityLinks = [
  { label: "Samples", href: "/samples" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

function tint(accent: string, amount: number) {
  return `color-mix(in srgb, ${accent} ${amount}%, white)`;
}

function isGroupActive(group: NavGroup, pathname: string) {
  if (group.href && pathname === group.href) return true;
  return [...group.children, ...(group.trailing ?? [])].some(
    (child) => pathname === child.href || (child.href !== "/" && pathname.startsWith(`${child.href}/`)),
  );
}


export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [onDark, setOnDark] = useState(opensDark(pathname));
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);
  const pressedWithMouse = useRef(false);
  const cart = useQuoteCart();
  // On a product page the quote button takes that product along.
  const pageProduct = productCatalog.find((product) => pathname === `/products/${product.slug}`);
  const quoteHref = pageProduct
    ? `/request-a-quote?product=${encodeURIComponent(pageProduct.name)}`
    : "/request-a-quote";

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // The bar gets shorter once the page has moved. Not while a menu is open: the
  // menu hangs from the bar and would jump up with it.
  useEffect(() => {
    if (openMenu) return;
    const updateHeaderState = () => setIsScrolled(window.scrollY > 24);
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    return () => window.removeEventListener("scroll", updateHeaderState);
  }, [openMenu]);

  // Touch has no "mouse left the menu", so a tap anywhere else closes it.
  useEffect(() => {
    if (!openMenu) return;
    const closeOutside = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [openMenu]);

  // The bar is glass, so its text follows what is behind it: white over any
  // section marked data-nav="dark", ink everywhere else. The observed band is
  // the strip of screen the bar sits on. A page can swap its opening section
  // after load (a Suspense fallback giving way to the real one), so new marked
  // sections are picked up and removed ones forgotten.
  useEffect(() => {
    const behind = new Set<Element>();
    const watched = new Set<Element>();
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.isConnected) behind.add(entry.target);
          else behind.delete(entry.target);
        }
        setOnDark(behind.size > 0);
      },
      { rootMargin: "-3.5% 0px -95% 0px" },
    );
    const sync = () => {
      frame = 0;
      let removed = false;
      let added = false;
      for (const section of watched) {
        if (section.isConnected) continue;
        observer.unobserve(section);
        watched.delete(section);
        behind.delete(section);
        removed = true;
      }
      document.querySelectorAll('[data-nav="dark"]').forEach((section) => {
        if (watched.has(section)) return;
        watched.add(section);
        observer.observe(section);
        added = true;
      });
      // A new section reports itself; a removal on its own has to be reported here.
      if (removed && !added) setOnDark(behind.size > 0);
    };
    sync();
    const changes = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(sync);
    });
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      changes.disconnect();
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    // Keep the scrollbar's space while the page is locked, or everything shifts
    // sideways by its width.
    document.documentElement.style.scrollbarGutter = mobileOpen ? "stable" : "";
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.scrollbarGutter = "";
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);


  return (
    <header
      className={`${styles.headerWrap} ${isScrolled ? styles.headerWrapScrolled : ""} ${onDark ? styles.onDark : ""}`}
    >
      <div className={styles.utilityBar}>
        <div className={styles.utilityInner}>
          <div className={styles.utilityLeft}>
            <span className={styles.utilityBadge}>ISO 9001:2015</span>
            <a href={`tel:${phoneHref}`} className={styles.utilityLink}>{displayPhone}</a>
            <a href={`mailto:${mainEmail}`} className={styles.utilityLink}>{mainEmail}</a>
          </div>
          <nav className={styles.utilityRight} aria-label="Utility">
            {utilityLinks.map((l) => (
              <Link key={l.href} href={l.href} className={styles.utilityLink}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className={styles.navShell}>
        <div className={styles.header}>
          <Link className={styles.brand} href="/" aria-label="Dry Gel World home">
            <span className={styles.brandMark} aria-hidden="true">
              {/* The company's actual mark, the blue/silver sphere. */}
              <Image
                src="/images/brand/logo-ball.png"
                alt=""
                width={34}
                height={34}
                priority
                className={styles.brandBall}
              />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandWordmark}>
                DRYGEL<span className={styles.brandWordAccent}>WORLD</span>
              </span>
              <span className={styles.brandSubline}>MOISTURE CONTROL · SINCE 1983</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Primary" ref={navRef}>
            {/* No desktop "Home" link, the logo is the home link. Dropping it
                keeps the six mega-menu groups from overflowing the nav column. */}
            {navGroups.map((group, index) => {
              const open = openMenu === group.label;
              const active = isGroupActive(group, pathname);
              const GroupIcon = group.icon;
              const alignRight = index >= navGroups.length - 2;
              return (
                <div
                  className={styles.navItemWrap}
                  key={group.label}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse") return;
                    window.clearTimeout(closeTimer.current);
                    setOpenMenu(group.label);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType !== "mouse") return;
                    // A short grace period, so a slightly crooked mouse path
                    // does not shut the menu on the way to a link.
                    window.clearTimeout(closeTimer.current);
                    closeTimer.current = window.setTimeout(
                      () => setOpenMenu((current) => (current === group.label ? null : current)),
                      180,
                    );
                  }}
                >
                  <button
                    type="button"
                    className={`${styles.navItem} ${styles.navTrigger} ${active ? styles.navItemActive : ""}`}
                    style={active ? { color: group.accent } : undefined}
                    aria-haspopup="true"
                    aria-expanded={open}
                    onPointerDown={(event) => {
                      pressedWithMouse.current = event.pointerType === "mouse";
                    }}
                    onClick={(event) => {
                      // The mouse has already opened this menu by pointing at it,
                      // so its click must not shut it. Touch and keys do toggle.
                      const keep = event.detail > 0 && pressedWithMouse.current;
                      setOpenMenu((current) => (current === group.label && !keep ? null : group.label));
                    }}
                  >
                    <GroupIcon
                      size={16}
                      strokeWidth={2.2}
                      className={styles.triggerIcon}
                      style={{ color: group.accent }}
                      aria-hidden="true"
                    />
                    {group.label}
                    <ChevronDown
                      size={13}
                      className={`${styles.triggerChevron} ${open ? styles.triggerChevronOpen : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`${styles.dropdown} ${open ? styles.dropdownOpen : ""} ${alignRight ? styles.dropdownRight : ""}`}
                    role="menu"
                    aria-label={group.label}
                    style={{ borderTopColor: group.accent, "--accent": group.accent } as CSSProperties}
                  >
                    <div className={styles.dropdownScroll}>
                    <div className={styles.dropdownHead}>
                      <span
                        className={styles.dropdownHeadIcon}
                        style={{ color: group.accent, background: tint(group.accent, 14) }}
                      >
                        <GroupIcon size={15} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      {group.label}
                    </div>
                    <div className={styles.dropdownGrid}>
                      {group.children.map((child) => {
                        const ItemIcon = child.icon;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            draggable={false}
                            className={styles.dropdownCard}
                            onClick={() => setOpenMenu(null)}
                          >
                            {child.picture ? (
                              <Image
                                src={child.picture}
                                alt=""
                                width={38}
                                height={38}
                                unoptimized
                                draggable={false}
                                className={styles.cardFlag}
                              />
                            ) : (
                            <span
                              className={styles.cardIcon}
                              style={{ color: group.accent, background: tint(group.accent, 12) }}
                            >
                              <ItemIcon size={18} strokeWidth={2} aria-hidden="true" />
                            </span>
                            )}
                            <span className={styles.cardText}>
                              <span className={styles.cardTitle}>{child.label}</span>
                              {child.desc ? <span className={styles.cardDesc}>{child.desc}</span> : null}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    {group.trailing?.length ? (
                      <div className={styles.dropdownTrailing}>
                        <span className={styles.dropdownTrailingLabel}>{group.trailingLabel}</span>
                        <div className={styles.dropdownGrid}>
                          {group.trailing.map((child) => {
                            const ItemIcon = child.icon;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                draggable={false}
                                className={`${styles.dropdownCard} ${styles.dropdownCardMuted}`}
                                onClick={() => setOpenMenu(null)}
                              >
                                <span className={styles.cardIcon}>
                                  <ItemIcon size={16} strokeWidth={2} aria-hidden="true" />
                                </span>
                                <span className={styles.cardText}>
                                  <span className={styles.cardTitle}>{child.label}</span>
                                  {child.desc ? <span className={styles.cardDesc}>{child.desc}</span> : null}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className={styles.headerActions}>
            <div className={styles.headerSearchSlot}>
              <HeaderSearch />
            </div>

            <span className={styles.ctaSlot}>
              <Link href={quoteHref} className={styles.navCta}>
                <span className={styles.navCtaFull}>Request Quote</span>
                <span className={styles.navCtaShort}>Quote</span>
              </Link>
              {cart.length ? (
                <span className={styles.ctaCount} role="status" aria-label={`${cart.length} in your quote list`}>
                  {cart.length}
                </span>
              ) : null}
            </span>

            <button
              type="button"
              className={styles.menuToggle}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X size={22} strokeWidth={2.4} /> : <Menu size={22} strokeWidth={2.4} />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className={styles.mobileDrawer} aria-label="Mobile navigation">
            <Link href="/" className={styles.mobileHome} onClick={() => setMobileOpen(false)}>
              <Home size={18} strokeWidth={2.2} aria-hidden="true" />
              Home
            </Link>

            <div className={styles.mobileSearch}>
              <HeaderSearch variant="block" />
            </div>

            {navGroups.map((group) => {
              const expanded = mobileExpanded === group.label;
              const GroupIcon = group.icon;
              return (
                <div className={styles.mobileGroup} key={group.label}>
                  <button
                    type="button"
                    className={styles.mobileGroupBtn}
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpanded((current) => (current === group.label ? null : group.label))
                    }
                  >
                    <span className={styles.mobileGroupLabel}>
                      <span
                        className={styles.dropdownHeadIcon}
                        style={{ color: group.accent, background: tint(group.accent, 14) }}
                      >
                        <GroupIcon size={15} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      {group.label}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`${styles.triggerChevron} ${expanded ? styles.triggerChevronOpen : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded ? (
                    <div className={styles.mobileCardList}>
                      {group.children.map((child) => {
                        const ItemIcon = child.icon;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={styles.dropdownCard}
                            onClick={() => {
                              setMobileOpen(false);
                              setMobileExpanded(null);
                            }}
                          >
                            {child.picture ? (
                              <Image
                                src={child.picture}
                                alt=""
                                width={38}
                                height={38}
                                unoptimized
                                draggable={false}
                                className={styles.cardFlag}
                              />
                            ) : (
                            <span
                              className={styles.cardIcon}
                              style={{ color: group.accent, background: tint(group.accent, 12) }}
                            >
                              <ItemIcon size={18} strokeWidth={2} aria-hidden="true" />
                            </span>
                            )}
                            <span className={styles.cardText}>
                              <span className={styles.cardTitle}>{child.label}</span>
                              {child.desc ? <span className={styles.cardDesc}>{child.desc}</span> : null}
                            </span>
                          </Link>
                        );
                      })}
                      {group.trailing?.length ? (
                        <>
                          <span className={styles.dropdownTrailingLabel}>{group.trailingLabel}</span>
                          {group.trailing.map((child) => {
                            const ItemIcon = child.icon;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`${styles.dropdownCard} ${styles.dropdownCardMuted}`}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileExpanded(null);
                                }}
                              >
                                <span className={styles.cardIcon}>
                                  <ItemIcon size={16} strokeWidth={2} aria-hidden="true" />
                                </span>
                                <span className={styles.cardText}>
                                  <span className={styles.cardTitle}>{child.label}</span>
                                  {child.desc ? <span className={styles.cardDesc}>{child.desc}</span> : null}
                                </span>
                              </Link>
                            );
                          })}
                        </>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <div className={styles.mobileUtility}>
              {utilityLinks.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div className={styles.mobileContactRow}>
              <a href={`tel:${phoneHref}`}>{displayPhone}</a>
              <a href={`mailto:${mainEmail}`}>{mainEmail}</a>
            </div>

            <Link
              href={quoteHref}
              className={styles.mobileDrawerCta}
              onClick={() => setMobileOpen(false)}
            >
              Request Quote{cart.length ? ` (${cart.length})` : ""}
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
