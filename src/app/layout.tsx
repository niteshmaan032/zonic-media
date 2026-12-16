import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "@/app/globals.css";
// Trimmed Bootstrap (42 KB instead of 227 KB): only the selectors the public
// pages use — see scripts/build-bootstrap-trimmed.mjs. The admin area imports
// the full bootstrap.min.css in its own layout. (Sept 2026 CWV work.)
import "@/app/style/bootstrap.trimmed.css";
import "@/app/style/service-lead-form.css";
import "@/app/style/google-fonts.css";
// Redesign (Oct 2026): prefixed `tw:` utilities, no global reset, scans only
// src/components/rd — cannot affect un-migrated pages. See style/tailwind.css.
import "@/app/style/tailwind.css";
import localFont from "next/font/local";
import VercelInsights from "@/app/components/VercelInsights";
import GhlExternalTracking from "@/app/components/GhlExternalTracking";
import Loader from "@/app/components/Loader";
import SmoothScroll from "@/app/components/SmoothScroll";
import { AnimationGate } from "@/components/rd/AnimationGate";
import AnalyticsProvider from "@/app/components/AnalyticsProvider";

// Floating call/WhatsApp widgets are code-split so their JavaScript loads after
// the page has painted (Sept 2026 CWV work). Markup is still server-rendered.
const SiteFloatingWidgets = dynamic(
  () => import("@/app/components/SiteFloatingWidgets")
);

const neueHaas = localFont({
  src: [
    {
      path: "./fonts/neue-haas-display/NeueHaasDisplayRoman.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/neue-haas-display/NeueHaasDisplayMedium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/neue-haas-display/NeueHaasDisplayBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
});

const SITE_URL = "https://www.zonicllc.com";

const postalAddressJsonLd = {
  "@type": "PostalAddress",
  streetAddress: "8 The Green, STE B",
  addressLocality: "Dover",
  addressRegion: "DE",
  postalCode: "19901",
  addressCountry: "US",
};

const sameAsLinks = [
  "https://www.linkedin.com/company/zonic-media/",
  "https://www.facebook.com/zonicmediallc/",
  "https://www.instagram.com/zonicmedia",
  "https://www.youtube.com/@ZonicMediaDelaware",
  "https://www.trustpilot.com/review/zonicllc.com",
  "https://clutch.co/profile/zonic-media",
];

const knowsAboutTopics = [
  "Google Business Profile reinstatement",
  "Google Business Profile verification",
  "Google Business Profile optimization",
  "Local SEO",
  "Google Map Pack ranking",
  "Web design for small businesses",
  "Google Ads management",
  "Answer engine optimization (AEO)",
  "Generative engine optimization (GEO)",
  "Digital marketing for small business",
  "Internet marketing and online advertising",
  "Lead generation for local businesses",
  "Search engine marketing (SEO and PPC)",
];

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Zonic Media",
  legalName: "Zonic Media LLC",
  alternateName: ["Zonic Media LLC", "Zonic LLC", "zonicllc.com"],
  description:
    "Full-service digital marketing agency and SEO company (internet marketing, online advertising and lead generation) for businesses of every size: local SEO, Google Business Profile reinstatement and optimization, web design, Google Ads and AI search optimization (AEO/GEO). Serving clients across the United States.",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/logo.webp`,
  },
  email: "contact@zonicllc.com",
  telephone: "+13027269736",
  address: postalAddressJsonLd,
  sameAs: sameAsLinks,
  knowsAbout: knowsAboutTopics,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+13027269736",
    contactType: "customer service",
    email: "contact@zonicllc.com",
    areaServed: ["US", "CA", "GB", "AU", "AE", "IN"],
    availableLanguage: ["English"],
    // Phone and email hours, as in the footer. They used to sit on the
    // business node as office opening hours, which with the Dover
    // registered address read as a staffed walk-in office (16 Dec 2026).
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  // Single type (ProfessionalService is a LocalBusiness subtype) and NO
  // aggregateRating. Google's Rich Results Test built two "Zonic Media"
  // review-snippet items from this node + the Organization node above and
  // flagged "Review has multiple aggregate ratings" (Aug 2026). Self-serving
  // ratings on LocalBusiness/Organization are ineligible for stars per
  // Google's review-snippet guidelines, so the markup could only ever produce
  // errors. Keep the 5.0/21 Clutch rating in visible page text instead —
  // never re-add it as structured data anywhere.
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#local-business`,
  name: "Zonic Media",
  description:
    "Full-service digital marketing agency and SEO company delivering local SEO, AI search optimization, web design, Google Ads and growth solutions for businesses of every size.",
  url: SITE_URL,
  telephone: "+13027269736",
  email: "contact@zonicllc.com",
  image: `${SITE_URL}/images/logo.webp`,
  logo: `${SITE_URL}/images/logo.webp`,
  address: postalAddressJsonLd,
  priceRange: "$$",
  // No openingHoursSpecification: the Dover address is a registered
  // address with no staff, so it gets no walk-in hours (16 Dec 2026).
  // Contact hours sit on the Organization's contactPoint.
  areaServed: ["United States", "Canada", "United Kingdom", "Australia", "United Arab Emirates", "India"],
  sameAs: sameAsLinks,
  knowsAbout: knowsAboutTopics,
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Zonic Media",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zonic Media | Digital Agency",
    template: "%s | Zonic Media",
  },
  description:
    "Zonic Media delivers premium web design, SEO, Google Ads, and digital marketing solutions to help businesses scale online.",
  icons: {
    icon: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "Zonic Media",
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zonic Media — Marketing Agency for Small & Mid-Size Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@zonicmedia",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>

        {/* Manrope + Inter are self-hosted (see style/google-fonts.css) and are
            only used by the lead form at the bottom of each page, so they are
            not preloaded: the browser fetches them after first paint instead of
            ahead of the hero text (Sept 2026 CWV work). */}

        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />

        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteJsonLd),
          }}
        />

        {/* Clutch's widget.js is no longer loaded here. ClutchWidget.tsx
            injects it on demand when a widget scrolls near the viewport
            (Sept 2026 CWV work), so pages without the widget never fetch it. */}

        {/* GHL external form tracking is loaded by <GhlExternalTracking />
            in <body> on the first interaction (or 5 s after load). */}
      </head>

      <body className={neueHaas.className}>
        {/* ✅ Analytics only on real domain */}
        <AnalyticsProvider />
        <GhlExternalTracking />

        <Loader />
        <SmoothScroll>{children}</SmoothScroll>
        <AnimationGate />
        {/* The GoHighLevel (LeadConnector) chat widget is injected per-page
            inside SiteFloatingWidgets — only on pages without a phone/SMS
            opt-in form — so it passes GHL's compliance review. Loading it
            globally here would put the widget on the same pages as our lead
            forms and trigger a "multiple opt-in sources" rejection. */}
        <SiteFloatingWidgets />
        <VercelInsights />
      </body>
    </html>
  );
}
