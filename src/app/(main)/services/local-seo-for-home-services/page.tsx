/*
 * LOCAL SEO FOR HOME SERVICES (live since the 26 Oct 2026 redesign). Markup
 * and copy live in src/components/rd/homeservices/ so Tailwind always scans
 * them; this route only holds metadata and JSON-LD.
 *
 * 1 Dec 2026 optimization (owner: "its ranking very very low around 46";
 * research in research_notes/Local SEO home services page Dec 2026/):
 * - Title leads with the head term (home services seo, 2,400/mo) plus
 *   "agency", the page's top GSC query family (home services seo agency /
 *   company at 23–31), and the URL phrase "local seo for home services"
 *   (880). "Contractors" stays out of the title, so /services/seo-for-
 *   contractors keeps "seo for contractors".
 * - The Service node names the page's phrases and lists the eight
 *   deliverables. FAQPage is built from HS_FAQS (plain text via faqText).
 *   Never add aggregateRating to a Service schema: GSC flags it.
 */

import type { Metadata } from "next";
import { HomeServicesSeoPage } from "@/components/rd/homeservices/HomeServicesSeoPage";
import {
  HS_FAQS,
  PRO_CARDS,
  faqText,
} from "@/components/rd/homeservices/content";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/shared/seoSchemas";

const PAGE_URL = "/services/local-seo-for-home-services";

export const metadata: Metadata = {
  title: {
    absolute: "Home Services SEO Agency | Local SEO for Home Services",
  },
  description:
    "Home services SEO and local SEO for contractors: Google Business Profile, service-area pages, reviews and AI search that turn Map Pack views into booked jobs.",
  keywords: [
    "home services seo",
    "home service seo",
    "local seo for home services",
    "seo for home services",
    "home services seo agency",
    "home services seo company",
    "local seo for home service businesses",
    "local seo for home service companies",
    "local seo for contractors",
    "seo for home service contractors",
    "seo for home service franchises",
    "home improvement seo",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zonic Media — Marketing Agency for Small & Mid-Size Businesses",
      },
    ],
    title: "Home Services SEO Agency | Zonic Media",
    description:
      "Local SEO for home service businesses, contractors and franchises: Map Pack rankings, AI answers and more booked jobs. Book a free local SEO audit.",
    url: PAGE_URL,
    type: "website",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Local SEO for Home Services", url: PAGE_URL },
]);

const serviceJsonLd = {
  ...buildServiceJsonLd({
    name: "Home Services SEO",
    description:
      "Home services SEO and local SEO for home service businesses, contractors and franchises: Google Business Profile optimization, service and town pages, technical SEO, citations, reviews, local links, AI search visibility and call and form tracking.",
    pageUrl: PAGE_URL,
    serviceType: "Local SEO",
    areaServed: "United States",
  }),
  alternateName: [
    "Local SEO for Home Services",
    "Home Service SEO",
    "Local SEO for Contractors",
    "SEO for Home Service Franchises",
    "Home Improvement SEO",
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Home service businesses, contractors and franchises",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Home Services SEO Services",
    itemListElement: PRO_CARDS.map((c) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: c.title },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `https://www.zonicllc.com${PAGE_URL}`,
  mainEntity: HS_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faqText(faq.answer),
    },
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
        id="local-seo-home-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeServicesSeoPage />
    </>
  );
}
