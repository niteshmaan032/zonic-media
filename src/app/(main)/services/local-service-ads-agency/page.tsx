/*
 * Local Service Ads (LSA) agency (30 Nov 2026): new service page, built on
 * its own components in src/components/rd/lsa/. It owns "local service ads
 * agency / management", "google local service ads agency / management" and
 * the LSA questions; /services/google-ads keeps Google Ads management and
 * links here for LSA. Research: research_notes/LSA agency page/.
 *
 * 16 Dec 2026 update (owner: almost no impressions or clicks): title with
 * both exact phrases, trades in the lead, HVAC/plumbing/roofing and
 * "questions to ask" sections, 16 FAQs, Google sources, WebPage
 * dateModified. See content.ts and research_notes/LSA page optimization
 * Dec 2026/. 29 Dec 2026: who-does-what and Google Ads move tables, FAQs
 * 16 → 14 (research_notes/Service pages Dec 29 2026/).
 */

import type { Metadata } from "next";
import { FAQ, META, PAGE_URL, SERVICES } from "@/components/rd/lsa/content";
import { LsaPage } from "@/components/rd/lsa/LsaPage";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/shared/seoSchemas";

export const metadata: Metadata = {
  title: { absolute: META.title },
  description: META.description,
  keywords: META.keywords,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: META.title,
    description: META.description,
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zonic Media — Digital Marketing Agency for Home Services & Contractors",
      },
    ],
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Local Service Ads Agency", url: PAGE_URL },
]);

// NOTE: never add aggregateRating to a Service schema — GSC flags it.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local Service Ads Management",
  serviceType: "Google Local Services Ads Management",
  alternateName: [
    "Local Service Ads Agency",
    "LSA Management",
    "Google Local Services Ads Agency",
  ],
  url: `${SITE_URL}${PAGE_URL}`,
  description:
    "Google Local Services Ads (LSA) setup and management for home service businesses and contractors: Google Verified paperwork, job types and service areas, budget and bid targets, reviews through the Google Business Profile, lead handling, monthly reporting and the move to pay-per-lead campaigns in Google Ads.",
  provider: {
    "@type": "Organization",
    "@id": "https://www.zonicllc.com/#organization",
    name: "Zonic Media",
    url: "https://www.zonicllc.com",
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Home service businesses and contractors",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Local Service Ads Management Services",
    itemListElement: SERVICES.items.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title },
    })),
  },
};

// Freshness for crawlers and AI tools: a hidden dateModified only, no
// visible "Updated" line (owner rule). Bump it when the copy changes.
const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}${PAGE_URL}`,
  url: `${SITE_URL}${PAGE_URL}`,
  name: META.title,
  description: META.description,
  datePublished: "2026-11-30",
  dateModified: "2026-12-29",
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${SITE_URL}${PAGE_URL}`,
  mainEntity: FAQ.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LsaPage />
    </>
  );
}
