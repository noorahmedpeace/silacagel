import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

import { DeferredChrome } from "@/components/deferred-chrome";
import { DeployRecovery } from "@/components/deploy-recovery";
import { HashAnchorScroll } from "@/components/hash-anchor-scroll";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  companyAddressLocality,
  companyAddressRegion,
  companyGeo,
  companyPostalCode,
  companyStreet,
  contactEmailChannels,
  googleMapsUrl,
  mainEmail,
  openingHoursClose,
  openingHoursDays,
  openingHoursOpen,
  phoneHref,
  serviceArea,
} from "@/lib/product-data";
import {
  absoluteUrl,
  brandAlternateNames,
  brandName,
  defaultSeoImage,
  googleSiteVerification,
  siteUrl,
} from "@/lib/seo";
import "./design-tokens.css";
import "./globals.css";

// GA4 measurement ID. Override via NEXT_PUBLIC_GA_ID in Vercel env if regenerated.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-BJS67Z0D0D";

// Optional Facebook App ID. Facebook's Sharing Debugger warns when fb:app_id
// is absent, but it is NOT required for link sharing to work. Left unset here
// so no invalid/empty tag is emitted; the moment a real ID is put in the
// NEXT_PUBLIC_FB_APP_ID env var (after creating an app at developers.facebook.com),
// the <meta property="fb:app_id"> below renders automatically.
const FB_APP_ID = process.env.NEXT_PUBLIC_FB_APP_ID?.trim();

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  // Not preloaded: on a slow phone it queued ahead of the first paint. The
  // size-matched fallback holds the layout until it lands.
  preload: false,
});

// Display face for the redesign - a clean, geometric premium sans with none
// of Space Grotesk's quirky letterforms. Drives every heading via
// --font-display, which globals.css builds as "DGW Stop" (a tighter full
// stop) followed by this face.
const display = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.drygelworld.com"),
  applicationName: brandName,
  title: "Silica Gel Manufacturer & Exporter | DryGelWorld",
  description:
    "Silica gel desiccant manufacturer and exporter since 1983. Industrial sachets, bulk beads, container desiccants, and private-label packets with SDS and COA support.",
  keywords: [
    "DryGelWorld",
    "silica gel manufacturer",
    "silica gel supplier",
    "silica gel exporter",
    "desiccant manufacturer",
    "industrial desiccant exporter",
    "container desiccant",
    "cargo desiccant supplier",
    "moisture absorber supplier",
    "silica gel packets bulk",
    "desiccant bags manufacturer",
    "private label desiccant packets",
    "food grade silica gel",
  ],
  openGraph: {
    // Keep aligned with the <title> above, a diverging og:title makes shared
    // links and SERP snippets tell two different stories.
    title: "Silica Gel Manufacturer & Exporter | DryGelWorld",
    description:
      "Factory-direct silica gel: bulk packets, cargo strips, and private label support. Premium moisture protection for global shipping.",
    url: siteUrl,
      siteName: brandName,
      images: [
        {
        url: defaultSeoImage,
        width: 1200,
        height: 630,
        alt: "DryGelWorld premium desiccants: silica gel packets, bulk beads, and cargo strips",
      },
    ],
    type: "website",
  },
  alternates: {
    // The home page is a single English page. It must NOT declare the
    // regional /export/[market] pages as its language alternates: those are
    // different-content pages with their own self-canonicals, so the cluster
    // was non-reciprocal and silently discarded by Google. The reciprocal
    // hreflang cluster now lives entirely on /export/[market] (see that
    // route's generateMetadata). Canonical is the slash-consistent absolute
    // URL so it byte-matches the sitemap and every JSON-LD @id.
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: googleSiteVerification,
  },
  twitter: {
    card: "summary_large_image",
    title: "Silica Gel Manufacturer & Exporter | DryGelWorld",
    description:
      "Factory-direct silica gel: bulk packets, cargo strips, and private label support.",
    images: [defaultSeoImage],
  },
};

// Next 16 requires the viewport to be a dedicated export, separate from
// `metadata`. Without this there is no <meta name="viewport"> at all, which
// breaks mobile rendering and mobile-first ranking. Do NOT add maximum-scale
// or user-scalable=no (accessibility + Google mobile-usability penalty).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // respects iOS safe-area for the bottom floats
  themeColor: "#0067c5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contactPoints = [
    {
      "@type": "ContactPoint",
      telephone: phoneHref,
      contactType: "primary business contact",
      areaServed: serviceArea,
      availableLanguage: ["en"],
      email: mainEmail,
    },
    ...contactEmailChannels.map((channel) => ({
      "@type": "ContactPoint",
      telephone: phoneHref,
      contactType: channel.schemaContactType,
      areaServed: serviceArea,
      availableLanguage: ["en"],
      email: channel.email,
    })),
  ];

  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <head>
        {/* Facebook app id (property=, as FB expects). Renders only when the
            NEXT_PUBLIC_FB_APP_ID env var is set, so there is never an invalid
            empty tag. Optional, sharing works without it. */}
        {FB_APP_ID ? <meta property="fb:app_id" content={FB_APP_ID} /> : null}
        {/* Discoverability for AI agents: point at the plain-text /llms.txt
            grounding file so crawlers find it without guessing. */}
        <link rel="alternate" type="text/plain" title="LLM guide (llms.txt)" href="/llms.txt" />
        {/* The hero LCP preload lives on the homepage itself (src/app/page.tsx),
            media-scoped and pointing at the optimized /_next/image URL the <img>
            actually fetches. It was previously here in the layout, which (a)
            preloaded the raw un-optimized webp the hero never uses, and (b) forced
            EVERY route to preload a homepage-only image. Both wasted bandwidth. */}
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <DeployRecovery />
        <ScrollProgress />
        <SiteHeader />
        <HashAnchorScroll />
        <span id="main-content" tabIndex={-1} />
        {children}
        <DeferredChrome />
        <SiteFooter />
        {/* The Vercel analytics and speed scripts were here. The site runs on
            Cloudflare, where both addresses are 404s on every page. */}
        {/* Internal-traffic switch. The owner's own IP is by far the largest
            source of sessions, which contaminates every rate this site
            measures — baseline, conversion rate, CTA performance. Visiting
            /?internal=1 once per browser marks that browser as internal and
            stops GA4 and Clarity from loading at all; /?internal=0 clears it.
            Runs before both loaders so nothing fires first.

            This is per-browser (localStorage), so it must be set on each
            device the team uses. It complements, and does not replace, the
            IP-based internal-traffic filter in the GA4 admin UI. */}
        <Script id="drygel-internal-flag" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var KEY = 'dgw-internal';
                var q = window.location.search;
                if (q.indexOf('internal=1') !== -1) localStorage.setItem(KEY, '1');
                else if (q.indexOf('internal=0') !== -1) localStorage.removeItem(KEY);
                // localhost / preview hosts are always internal. Local audit
                // runs (next start + Playwright) were reaching the production
                // Clarity project and polluting the very dead-click data this
                // week's UX audit was built on - localhost:3000 showed up as a
                // tracked page in the dashboard.
                // navigator.webdriver is true in plain headless / automated
                // Chrome (Puppeteer, Playwright, many link scanners). It does
                // NOT catch the hourly US "author page -> RFQ -> home" visitor
                // seen since 31 Aug 2026 - that one kept arriving after this
                // shipped, so it runs real or stealth Chrome. Cheap and safe,
                // not a bot filter.
                window.__drygelInternal = localStorage.getItem(KEY) === '1'
                  || location.hostname !== 'www.drygelworld.com'
                  || navigator.webdriver === true;
              } catch (e) {
                window.__drygelInternal = false;
              }
            })();
          `}
        </Script>
        <Script id="drygel-conversion-clicks" strategy="afterInteractive">
          {`
            (function () {
              if (window.__drygelClickTracking) return;
              window.__drygelClickTracking = true;
              window.__drygelEventQueue = window.__drygelEventQueue || [];
              window.__drygelTrackEvent = function (name, params) {
                var payload = params || {};
                if (window.__drygelGaLoaded && typeof window.gtag === 'function') {
                  window.gtag('event', name, payload);
                } else {
                  window.__drygelEventQueue.push({ name: name, params: payload });
                }
              };
              window.__drygelTrackClarity = function (name, reason) {
                var commands = [['event', name], ['set', 'last_conversion_event', name]];
                if (reason) commands.push(['upgrade', reason]);
                commands.forEach(function (args) {
                  if (typeof window.clarity === 'function') {
                    window.clarity.apply(window, args);
                  } else {
                    window.__drygelClarityQueue = window.__drygelClarityQueue || [];
                    window.__drygelClarityQueue.push(args);
                  }
                });
              };
              document.addEventListener('click', function (event) {
                var target = event.target && event.target.closest ? event.target.closest('a,button') : null;
                if (!target) return;
                var href = target.getAttribute('href') || '';
                var label = (target.innerText || target.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').trim().slice(0, 120);
                var base = { link_url: href || undefined, link_text: label || undefined };
                if (href.indexOf('mailto:') === 0) {
                  window.__drygelTrackEvent('email_click', Object.assign({}, base, { contact_method: 'email' }));
                  window.__drygelTrackClarity('email_sales_click', 'Email sales intent');
                  return;
                }
                if (href.indexOf('tel:') === 0) {
                  window.__drygelTrackEvent('phone_click', Object.assign({}, base, { contact_method: 'phone' }));
                  // Email and WhatsApp both tag the Clarity session; phone did
                  // not, so a buyer who tapped Call could not be found in
                  // session replay at all - the one contact method where you
                  // cannot read back what they wanted.
                  window.__drygelTrackClarity('phone_call_click', 'Phone call intent');
                  return;
                }
                if (href.indexOf('https://wa.me/') === 0 || href.indexOf('https://api.whatsapp.com/') === 0) {
                  window.__drygelTrackEvent('whatsapp_click', Object.assign({}, base, { contact_method: 'whatsapp' }));
                  window.__drygelTrackClarity('whatsapp_quote_click', 'WhatsApp quote intent');
                  return;
                }
                // /request-a-quote is matched by href, not by label. It used to
                // rely on the label regex below, and /quote|rfq/ does NOT match
                // "quotation" - so the silica gel calculator's main CTA, the one
                // carrying the buyer's calculated quantity, was the single
                // untracked link on the site. The container calculator's
                // equivalent only tracked because its label happened to read
                // "Request a quote for 4 kg". Verified in the browser, both
                // viewports, before and after.
                if (
                  href === '/contact' || href.indexOf('/contact') === 0 ||
                  href.indexOf('/request-a-quote') === 0 || href.indexOf('/samples') === 0 ||
                  /quote|rfq|quotation/i.test(label)
                ) {
                  window.__drygelTrackEvent('quote_cta_click', base);
                  window.__drygelTrackClarity('request_quote_click', 'Request quote intent');
                  return;
                }
                if (href.indexOf('#purchase-calculator') >= 0 || /calculator|requirement/i.test(label)) {
                  window.__drygelTrackEvent('calculator_click', base);
                  window.__drygelTrackClarity('calculator_intent', 'Calculator purchase intent');
                  return;
                }
                if (href.indexOf('/document') === 0 || /sds|coa|documents?/i.test(label)) {
                  window.__drygelTrackEvent('document_cta_click', base);
                }
              }, { passive: true });
            })();
          `}
        </Script>
        {/* Clarity loads once the page is interactive to capture short buying sessions. */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`
            // The flag script above runs beforeInteractive, and Next drops
            // beforeInteractive scripts outside the root layout tree - which is
            // exactly what the built-in 404 page is. So on a 404 the flag was
            // undefined and Clarity loaded even on localhost (verified 8 Aug).
            // Each loader now re-derives the host check itself; the flag stays
            // for the /?internal=1 per-browser switch.
            if (!(window.__drygelInternal || location.hostname !== 'www.drygelworld.com')) {
              // Idle-delayed like the GA4 loader below, but on a shorter fuse
              // (GA4 waits 8s; recordings are worth more than pageview pings).
              // Before this, Clarity was the one third-party script with no
              // delay at all: it evaluated and instrumented the DOM during the
              // hydration window, which showed up as long tasks on throttled
              // mobile. Cost of the delay: recordings begin ~4s into a session,
              // so the first taps of sub-4s bounces are not recorded.
              var loadClarity = function () {
                if (window.__drygelClarityLoaded) return;
                window.__drygelClarityLoaded = true;
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "xgf9cuhe4e");
                (window.__drygelClarityQueue || []).forEach(function(args) {
                  window.clarity.apply(window, args);
                });
                window.__drygelClarityQueue = [];
              };
              var scheduleClarity = function () {
                window.setTimeout(function () {
                  if ('requestIdleCallback' in window) {
                    window.requestIdleCallback(loadClarity, { timeout: 2500 });
                  } else {
                    loadClarity();
                  }
                }, 3500);
              };
              if (document.readyState === 'complete') {
                scheduleClarity();
              } else {
                window.addEventListener('load', scheduleClarity, { once: true });
              }
            }
          `}
        </Script>
        <Script id="ga4-idle-loader" strategy="afterInteractive">
          {`
            (function () {
              // Internal browser: never load GA4 at all, so owner/staff
              // sessions cannot skew the rates the site is measured on. The
              // hostname check is repeated here rather than trusted from the
              // flag - see the note on the Clarity loader above.
              if (window.__drygelInternal || location.hostname !== 'www.drygelworld.com') return;
              var measurementId = ${JSON.stringify(GA_ID)};
              var loadAnalytics = function () {
                if (window.__drygelGaLoaded) return;
                window.__drygelGaLoaded = true;
                window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
                window.gtag('js', new Date());
                window.gtag('config', measurementId, { anonymize_ip: true });
                var queuedEvents = window.__drygelEventQueue || [];
                queuedEvents.forEach(function (item) {
                  window.gtag('event', item.name, item.params || {});
                });
                window.__drygelEventQueue = [];
                var script = document.createElement('script');
                script.async = true;
                script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
                document.head.appendChild(script);
              };
              var scheduleAnalytics = function () {
                window.setTimeout(function () {
                  if ('requestIdleCallback' in window) {
                    window.requestIdleCallback(loadAnalytics, { timeout: 3000 });
                  } else {
                    loadAnalytics();
                  }
                }, 8000);
              };
              if (document.readyState === 'complete') {
                scheduleAnalytics();
              } else {
                window.addEventListener('load', scheduleAnalytics, { once: true });
              }
            })();
          `}
        </Script>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${absoluteUrl()}#organization`,
                  name: brandName,
                  legalName: "Kamran Enterprises",
                  alternateName: brandAlternateNames,
                  url: absoluteUrl(),
                  logo: {
                    "@type": "ImageObject",
                    url: absoluteUrl("/favicon-192x192.png"),
                    width: 192,
                    height: 192,
                  },
                  image: absoluteUrl("/dry-gel-world-banner.jpg"),
                  description:
                    "DryGelWorld is a silica gel desiccant manufacturer and exporter based in Karachi, Pakistan, manufacturing silica gel sachets since 1983. DryGelWorld supplies industrial moisture control products including silica gel packets, bulk silica gel, container desiccants, dry clay desiccants, and private-label desiccant sachets for international B2B buyers.",
                  // Disambiguation: Google's AI has conflated this entity with a
                  // similarly-named local "Drygel" ice-/gel-pack brand (wrong
                  // phone, wrong area). State plainly what DryGelWorld is and is
                  // not so the knowledge graph can separate the two.
                  disambiguatingDescription:
                    "DryGelWorld manufactures silica gel and industrial desiccants (moisture absorbers). It is not a gel-pack, ice-pack, or cold-pack brand, and is unrelated to any similarly named cold-pack company. Its only phone is +92 333 022 3337 and it operates from Gulshan-e-Iqbal, Karachi.",
                  foundingDate: "1983",
                  // No `founder` node. It previously named "Kamran, Waseem &
                  // Sons" as a Person - a family firm name, not an individual -
                  // and the real 1983 founder is not published anywhere on this
                  // site, so there is nothing truthful to put in its place.
                  //
                  // The named human in the graph is the current owner instead,
                  // which is both accurate and what a buyer or a crawler is
                  // actually looking for: a real, reachable person accountable
                  // for the business. The same Person is already published on
                  // the site through authors.ts.
                  employee: {
                    "@type": "Person",
                    name: "Noor Ahmed Khan",
                    // Must match the LinkedIn profile this node points to, or
                    // the sameAs corroborates nothing.
                    jobTitle: "Owner and Managing Director",
                    email: mainEmail,
                    telephone: phoneHref,
                    sameAs: ["https://www.linkedin.com/in/drygelworld/"],
                  },
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: companyStreet,
                    addressLocality: companyAddressLocality,
                    addressRegion: companyAddressRegion,
                    postalCode: companyPostalCode,
                    addressCountry: "PK",
                  },
                  contactPoint: contactPoints,
                  areaServed: [
                    "Worldwide",
                    "United Arab Emirates",
                    "Saudi Arabia",
                    "Qatar",
                    "United States",
                    "United Kingdom",
                    "Germany",
                    "Canada",
                    "Australia",
                    "European Union",
                    "Pakistan",
                  ],
                  knowsAbout: [
                    "Silica gel desiccant manufacturing",
                    "DIN 55473 and DIN 55474 desiccant unit sizing",
                    "MIL-D-3464E military desiccant standard",
                    "Industrial moisture control",
                    "Container desiccant for ocean freight",
                    "Dry clay desiccant",
                    "Private-label desiccant sachets",
                    "Export packaging protection",
                    "Pharmaceutical packaging desiccants",
                    "Electronics packaging moisture control",
                    "Food packaging desiccants",
                    "Leather and footwear export protection",
                  ],
                  isicV4: "8292",
                  hasCredential: {
                    "@type": "EducationalOccupationalCredential",
                    name: "ISO 9001:2015 - Packaging and Supply of Silica Desiccant",
                    credentialCategory: "Quality Management System Certification",
                    identifier: "9101225",
                    recognizedBy: {
                      "@type": "Organization",
                      name: "QMEC Group Intl (Essex, UK)",
                      url: "https://www.qmecgroup.org",
                    },
                  },
                  award: "ISO 9001:2015 certified (cert #9101225, valid to 09 Dec 2028)",
                  slogan: "Industrial silica gel desiccants for global moisture protection",
                  sameAs: [
                    "https://www.facebook.com/drygelworld",
                    "https://www.instagram.com/drygelworld",
                    "https://www.youtube.com/@DryGelWorld",
                    // The company Page, not /in/drygelworld. That slug is the
                    // owner's personal profile and it stays on the employee
                    // Person node above - listing a Person's profile as an
                    // Organization's own tells Google the two are one entity.
                    "https://www.linkedin.com/company/drygelworld",
                    "https://www.daraz.pk/shop/6ttbbzu2/",
                    "https://silicagelpk.com",
                    "https://www.wikidata.org/wiki/Q140185858",
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Industrial silica gel and desiccant supply programs",
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Silica gel desiccant sachet supply",
                          serviceType: "Industrial desiccant procurement",
                          category: "Industrial desiccants",
                          material: "Silicon dioxide",
                          areaServed: "Worldwide",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Shipping container desiccant supply",
                          serviceType: "Export moisture control procurement",
                          category: "Container and cargo desiccants",
                          material: "Silicon dioxide",
                          areaServed: "Worldwide",
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Private label desiccant packet supply",
                          serviceType: "OEM desiccant packaging",
                          category: "Private-label industrial packaging",
                          material: "Silicon dioxide",
                          areaServed: "Worldwide",
                        },
                      },
                    ],
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": `${absoluteUrl()}#website`,
                  name: brandName,
                  alternateName: brandAlternateNames,
                  url: absoluteUrl(),
                  publisher: {
                    "@id": `${absoluteUrl()}#organization`,
                  },
                  // SearchAction (sitelinks searchbox) intentionally omitted:
                  // /products has no query-param search, so advertising
                  // /products?query= was non-functional structured data. Re-add
                  // a potentialAction here only once on-site search is wired.
                },
                {
                  "@type": "LocalBusiness",
                  "@id": `${absoluteUrl()}#localbusiness`,
                  name: brandName,
                  // priceRange is deliberately omitted, not missing: it's an
                  // optional schema.org field meant to coarsely signal a
                  // walk-in consumer price tier ("$"/"$$$"/"Under $10"). This
                  // is a B2B wholesale manufacturer with MOQ-based unit
                  // pricing spanning ~4 orders of magnitude ($0.0035/sachet
                  // to bulk industrial), so any single value here would be
                  // either meaningless or actively misleading. The honest,
                  // schema.org-correct place for real pricing is per-product
                  // Offer.price (see products/[slug]/page.tsx), which is
                  // already implemented there.
                  parentOrganization: { "@id": `${absoluteUrl()}#organization` },
                  url: absoluteUrl(),
                  image: absoluteUrl(defaultSeoImage),
                  telephone: phoneHref,
                  email: mainEmail,
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: companyStreet,
                    addressLocality: companyAddressLocality,
                    addressRegion: companyAddressRegion,
                    postalCode: companyPostalCode,
                    addressCountry: "PK",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: companyGeo.latitude,
                    longitude: companyGeo.longitude,
                  },
                  hasMap: googleMapsUrl,
                  areaServed: serviceArea,
                  openingHoursSpecification: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: openingHoursDays,
                    opens: openingHoursOpen,
                    closes: openingHoursClose,
                  },
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
