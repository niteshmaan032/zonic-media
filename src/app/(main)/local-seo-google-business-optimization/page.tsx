import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import "@/app/style/gbpLanding.css";
import "@/app/style/localOpt.css";

import Footer from "@/app/components/Footer";
import MapPackLeadForm from "@/app/components/MapPackLeadForm";
import HashScrollLink from "@/app/components/HashScrollLink";
import LenisIframeGuard from "@/app/components/LenisIframeGuard";
import { SITE_CONTACT } from "@/shared/siteConfig";
import { buildBreadcrumbJsonLd } from "@/shared/seoSchemas";
import { GoogleRatingBadge } from "@/components/rd/dfw-kit/visuals";

/* ---------------------------------------------------------------------------
   POSITIONING (updated 24 Nov 2026, keyword research across GSC, Semrush,
   Bing and ~35 competitor pages) — read this before editing the copy.

   This is the GBP optimization SERVICE page. It targets the buying terms
   whose Google top 10 are service pages:
     · gmb optimization service(s), google my business optimization services
     · google business profile optimization service(s), gbp optimization services
     · gmb seo service / gmb seo company / gmb seo, google business profile
       management services, google maps seo
   It keeps the Map Pack ranking-mechanics content (proximity, relevance,
   prominence, geo-grid) that already ranks.

   The informational head term "google business profile optimization" (4,400/mo)
   and "how to optimize google business profile" are all how-to guides on
   Google — they belong to the blog checklist post, which this page links to.

   CHROME + base type come from gbpLanding.css (.gbp-lp); localOpt.css re-themes
   it to the /services/gbp-reinstatement-service palette and type scale. The
   page keeps its own top bar (Meta-ads landing) but uses the site Footer.
--------------------------------------------------------------------------- */

// Title, H1 and URL deliberately unchanged on 28 Dec 2026: the page was
// recovering from its 16 Dec fall and they carry the phrases it ranks for.
const PAGE_TITLE = "GMB Optimization Services & GMB SEO | Google Business Profile";
const PAGE_DESCRIPTION =
  "GMB optimization services and Google Maps SEO for local businesses: categories, posts, reviews, citations and a monthly geo-grid report. Free scan.";

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.zonicllc.com/local-seo-google-business-optimization",
  url: "https://www.zonicllc.com/local-seo-google-business-optimization",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  dateModified: "2026-12-28",
  isPartOf: { "@id": "https://www.zonicllc.com/#website" },
  about: {
    "@id":
      "https://www.zonicllc.com/local-seo-google-business-optimization#service",
  },
};

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "gmb optimization service",
    "gmb optimization services",
    "google my business optimization services",
    "gmb seo service",
    "gmb seo company",
    "gbp optimization services",
    "google business profile management services",
    "local seo agency",
    "google business profile optimization service",
    "google business profile optimization services",
    "google my business optimization service",
    "optimize google business profile",
    "how to optimize google business page",
    "google my business optimization tips",
    "local seo services",
    "local seo company",
    "google maps ranking",
    "map pack seo",
    "geo grid rank tracking",
    "google maps marketing company",
    "google business profile marketing agency",
    "google my business marketing agency",
    "map marketing company",
    "google business marketing company",
  ],
  alternates: { canonical: "/local-seo-google-business-optimization" },
  openGraph: {
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zonic Media — Marketing Agency for Small & Mid-Size Businesses",
      },
    ],
    title: "GMB Optimization Services & GMB SEO | Zonic Media",
    description:
      "Google Business Profile optimization and management for local businesses, with a free geo-grid scan of your service area.",
    url: "/local-seo-google-business-optimization",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GMB Optimization Services & GMB SEO | Zonic Media",
    description:
      "Google Business Profile optimization and management, tracked on a monthly geo-grid scan. Free scan to start.",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "/" },
  {
    name: "Google Business Profile Optimization",
    url: "/local-seo-google-business-optimization",
  },
]);

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id":
    "https://www.zonicllc.com/local-seo-google-business-optimization#service",
  name: "GMB Optimization Service",
  alternateName: [
    "Google Business Profile Optimization Service",
    "Google My Business Optimization Services",
    "GMB SEO Service",
    "Google Business Profile Management",
    "Google Maps SEO",
    "Local 3-Pack ranking service",
  ],
  serviceType: "Google Business Profile Optimization",
  description:
    "Zonic Media optimizes and manages Google Business Profiles for local businesses: categories, services, description, photos, posts, review requests and replies, citation consistency and profile protection, with a monthly report of Map Pack rankings across the whole service area, calls and direction requests.",
  url: "https://www.zonicllc.com/local-seo-google-business-optimization",
  provider: {
    "@type": "Organization",
    "@id": "https://www.zonicllc.com/#organization",
    name: "Zonic Media",
    telephone: "+1-302-726-9736",
    email: "contact@zonicllc.com",
  },
  audience: {
    "@type": "BusinessAudience",
    name: "Local and service-area businesses that are verified on Google but not ranking in the Map Pack",
  },
  // Same figures as the visible pricing cards below.
  offers: [
    {
      "@type": "Offer",
      name: "Free geo-grid rank scan",
      price: "0",
      priceCurrency: "USD",
      description:
        "A free geo-grid scan showing where the business ranks in the Map Pack across every part of its service area.",
    },
    {
      "@type": "Offer",
      name: "Map Pack Growth (Google Business Profile optimization and management)",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "597",
        priceCurrency: "USD",
        unitText: "month",
      },
      description: "Month to month, no lock-in.",
    },
    {
      "@type": "Offer",
      name: "Multi-Location (3+ locations)",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "397",
        priceCurrency: "USD",
        unitText: "location per month",
      },
    },
  ],
};

/* ----------------------------------------------------------------- content */

// Rendered twice back to back — the track animates to -50%, so the second
// copy is what makes the loop seamless.
const tickerItems = [
  <>
    <b>1500+</b> Google Business Profiles optimized
  </>,
  <>
    ★ <b>5.0</b> rating on Google
  </>,
  <>Free geo-grid scan of your service area</>,
  <>No long-term contracts</>,
  <>Working remotely with businesses worldwide</>,
  <>Map Pack, &ldquo;near me&rdquo; and AI local answers</>,
];

const navLinks = [
  { href: "#lo-factors", label: "Ranking factors" },
  { href: "#lo-why", label: "Why you're not ranking" },
  { href: "#lo-levers", label: "What we change" },
  { href: "#lo-pricing", label: "Pricing" },
  { href: "#lo-faq", label: "FAQ" },
];

/* A 5×5 geo-grid: rank at the business pin vs rank at the edge of the area.
   The centre cell (0) is the pin itself. */
const geoGrid = [
  18, 14, 11, 15, 21, 12, 6, 4, 7, 16, 9, 3, 0, 2, 12, 11, 5, 3, 6, 17, 19, 13,
  10, 14, 22,
];

const rankBand = (rank: number) => {
  if (rank === 0) return "is-pin";
  if (rank <= 3) return "is-top";
  if (rank <= 10) return "is-mid";
  return "is-low";
};

const factors = [
  {
    name: "Distance (Proximity)",
    weight: 45,
    lever: "Mostly fixed",
    cls: "is-fixed",
    body: "How close the searcher is to your address when they search. It is the strongest single factor in the Map Pack and the one you have least control over — which is exactly why a business can sit at #1 outside its own front door and be invisible four miles away. You cannot move proximity, but you can stop it being the only thing carrying you.",
  },
  {
    name: "Relevance",
    weight: 30,
    lever: "Fully yours",
    cls: "is-open",
    body: "How well Google understands that you do the specific thing being searched for. Primary category does most of the work here, then services, attributes and the wording on your site. This is the fastest lever in local search: a category correction can change a whole service area's rankings inside a fortnight.",
  },
  {
    name: "Prominence",
    weight: 25,
    lever: "Yours, slowly",
    cls: "is-partial",
    body: "How well known Google thinks you are — review count and velocity, consistency of your details across the web, local press and links, and general brand signals. It moves slowly, but it is what lets a business outrank a nearer competitor. Prominence is how you beat proximity.",
  },
];

const whyNotRanking = [
  {
    n: "01",
    title: "Your Primary Category Doesn't Match the Search",
    body: "A general contractor set to \"Construction company\" will not rank for \"bathroom remodeler\" no matter how good the profile is. Primary category is the single biggest relevance signal, and the wrong one caps your ceiling everywhere in the area.",
  },
  {
    n: "02",
    title: "Your Service Area is Drawn Wrong",
    body: "Too large and Google dilutes you across places you'll never win; too small and you disappear from the suburbs that actually convert. Service-area businesses in particular get this wrong, then blame the profile.",
  },
  {
    n: "03",
    title: "You're Only Measuring Rank at Your Own Address",
    body: "Checking your ranking from the office tells you almost nothing — you're standing at the point of maximum proximity. A single average rank number hides that you're #2 in one neighbourhood and #19 in the next. This is what the grid scan is for.",
  },
  {
    n: "04",
    title: "Review Velocity Has Stalled",
    body: "A profile with 80 reviews and none in eight months reads as less active than a competitor with 40 and one a week. Google weighs recency and pace, not just the total, and stalled velocity shows up as a slow slide down the pack.",
  },
  {
    n: "05",
    title: "Your Details Don't Match Across the Web",
    body: "A different suite number on your site, an old phone on a directory, a former trading name on an aggregator — each mismatch chips at prominence. It rarely causes a dramatic drop; it quietly stops you climbing.",
  },
  {
    n: "06",
    title: "Competitors are Simply Doing More of It",
    body: "The Map Pack is comparative, not absolute. If three competitors added photos, posts and reviews all year and you didn't, you'll fall even though nothing about your profile got worse. Local rankings decay without maintenance.",
  },
];

const levers = [
  {
    n: "01",
    title: "Grid-Scan First, So we're Fixing the Real Problem",
    body: "Before touching anything we scan your rankings across a grid of points spanning the service area, for the terms that actually bring work. That map tells us whether you have a relevance problem, a prominence problem, or a coverage problem — three different jobs.",
  },
  {
    n: "02",
    title: "Category and Service Alignment",
    body: "Primary category set to the highest-intent match, secondaries chosen so they widen coverage without muddying relevance, and the services list built out to mirror how customers actually phrase the job.",
  },
  {
    n: "03",
    title: "Service-Area Geometry",
    body: "Coverage redrawn around where you genuinely compete and want to work, rather than an optimistic radius. For service-area businesses this is usually the biggest single change available.",
  },
  {
    n: "04",
    title: "Review Velocity, Not Review Count",
    body: "A repeatable request flow so reviews arrive steadily instead of in bursts, with replies on every one. Pace and recency are what the algorithm reads.",
  },
  {
    n: "05",
    title: "Consistency and Local Prominence",
    body: "Details reconciled everywhere Google cross-checks them, plus the local links and mentions that separate a known business from a listed one. Slow, but it's what beats a closer competitor.",
  },
  {
    n: "06",
    title: "Re-Scan and Compare",
    body: "The same grid, the same terms, monthly. You see coverage change square by square instead of trusting a single number that could move for any reason.",
  },
];

const pricing = [
  {
    name: "Grid Scan & Diagnosis",
    price: "0",
    from: "Free, one per business",
    desc: "The scan and the read on it. You get the map of where you rank across the area and a plain explanation of what's capping you.",
    features: [
      { text: "Geo-grid scan of your service area", dim: false },
      { text: "Up to 3 priority search terms", dim: false },
      { text: "Category and service-area review", dim: false },
      { text: "Competitor comparison in the pack", dim: false },
      { text: "Written diagnosis and priorities", dim: false },
      { text: "Ongoing ranking work", dim: true },
      { text: "Monthly re-scan reporting", dim: true },
    ],
    btn: "Get the free scan",
    note: "No card, no commitment",
    featured: false,
  },
  {
    name: "Map Pack Growth",
    price: "597",
    per: "/mo",
    from: "Month to month, no lock-in",
    desc: "The ongoing work: relevance and coverage fixed, prominence built, and the grid re-scanned every month so you can see it move.",
    features: [
      { text: "Everything in Grid Scan & Diagnosis", dim: false },
      { text: "Category & service buildout", dim: false },
      { text: "Service-area geometry rework", dim: false },
      { text: "Review request flow & replies", dim: false },
      { text: "Consistency cleanup across the web", dim: false },
      { text: "Local links & mentions", dim: false },
      { text: "Monthly grid re-scan & report", dim: false },
    ],
    btn: "Start Map Pack Growth",
    note: "Cancel any time · Reporting you can read",
    featured: true,
    badge: "Most chosen",
  },
  {
    name: "Multi-Location",
    price: "397",
    per: "/loc/mo",
    from: "Volume rate, minimum 3 locations",
    desc: "For brands and agencies running several profiles, where coverage overlap between locations is its own problem.",
    features: [
      { text: "Everything in Map Pack Growth", dim: false },
      { text: "Per-location grid scanning", dim: false },
      { text: "Overlap & cannibalisation analysis", dim: false },
      { text: "Cross-location consistency audit", dim: false },
      { text: "Dedicated account manager", dim: false },
      { text: "White-Label Reporting", dim: false },
      { text: "Agency partner program access", dim: false },
    ],
    btn: "Get a multi-location quote",
    note: "Min. 3 locations · Custom onboarding",
    featured: false,
  },
];

const faqs = [
  {
    q: "Why do I rank #1 at my office but disappear a few miles away?",
    a: "Because proximity is the strongest factor in the Map Pack, and at your own address you are standing at the point where it is strongest. Google builds a different result for every searcher based on where they are, so there is no single \"my ranking\" — there is a ranking at every point in your service area. Checking from the office is the most flattering possible test. A geo-grid scan checks from dozens of points instead, which is usually the first time an owner sees the actual shape of their visibility.",
  },
  {
    q: "What is a geo-grid scan and why does it matter?",
    a: "It queries your target search terms from a grid of coordinates spread across your service area and records your Map Pack position at each one, producing a map of green, amber and red squares. It matters because the average rank number most tools report can stay flat while your coverage collapses in the neighbourhoods that actually generate work. The grid shows the shape of the problem, which is what tells you whether to fix relevance, coverage, or prominence.",
  },
  {
    q: "Can I outrank a competitor who is physically closer to the searcher?",
    a: "Yes, though not everywhere. Proximity is the heaviest factor but it is not the only one, and a business with stronger relevance and prominence regularly beats a nearer competitor with a thin profile. What is not realistic is outranking a well-run competitor at their own front door. The honest goal is to widen the area where you place in the top three, not to win every square on the grid.",
  },
  {
    q: "How long does it take to move in the Map Pack?",
    a: "Relevance changes move fastest — a corrected primary category or a properly built service list often shows up within two to four weeks. Coverage changes from service-area work land in a similar window. Prominence is the slow one: review velocity and local links compound over three to six months. Anyone promising top-three across a whole metro in thirty days is describing the proximity effect at a single point, not a real ranking change.",
  },
  {
    q: "What is Google Business Profile optimization?",
    a: "It is the work of making your Google Business Profile complete, accurate and active so it ranks in the Map Pack for the searches that bring you jobs: the right primary and secondary categories, a full services list, a clear description, real photos, regular posts, steady reviews with replies, and the same name, address and phone everywhere online. Our GMB optimization services do that work and then measure where the profile ranks across your whole service area with a geo-grid scan.",
  },
  {
    q: "How much do GMB optimization services cost?",
    a: "Our geo-grid scan is free. Google Business Profile optimization and management is $597 a month, month to month. Businesses with three or more locations pay $397 per location per month. Both plans cover categories, services, weekly posts, review requests and replies, listing cleanup and the monthly report.",
  },
  {
    q: "Is GMB the same as Google Business Profile?",
    a: "Yes. Google renamed Google My Business to Google Business Profile in 2021. It is the same free listing on Google Search and Maps, so GMB optimization, GBP optimization and Google Business Profile optimization all mean the same work.",
  },
  {
    q: "What is Google Maps SEO?",
    a: "Google Maps SEO is the work that helps a business show higher in Google Maps and in the Map Pack on Google Search. Most of it happens on the Business Profile: categories, services, reviews, photos and posts. A matching website and consistent listings support it.",
  },
  {
    q: "Is GBP optimization a one-time fix or monthly?",
    a: "Both parts matter. The build-out (categories, services, description, photos) happens in the first month. After that, rankings decay without fresh posts, new reviews and consistency checks, because competitors keep working on theirs. Our Map Pack Growth plan covers both at $597 a month, month to month with no lock-in, and the geo-grid scan to start is free.",
  },
  {
    q: "Do I need a website to rank on Google Maps?",
    a: "No, a Business Profile can rank without one. A website does help: it supports relevance for the services you list and turns profile views into calls. If you don't have one, our web design team can build it alongside the profile work.",
  },
  {
    q: "Do I keep ownership of my Google Business Profile?",
    a: "Always. You stay the owner, and we are added as a manager, so you can remove our access at any time. We never need your Google password.",
  },
  {
    q: "How do I choose a Google Business Profile optimization company?",
    a: "Ask how many profiles they have managed, what the monthly report shows, what the price is in writing, and who owns the profile. Avoid anyone who guarantees a ranking or says they work for Google. Zonic Media has optimized 1,500+ profiles, publishes its prices and is added only as a manager, so you stay the owner.",
  },
  {
    q: "What do you report each month?",
    a: "Three things: the same geo-grid scan on the same search terms, the calls your profile produced and the direction requests it received. You can see both where you rank and whether customers are acting on it.",
  },
  {
    q: "Do I need an office to rank on Google Maps?",
    a: "No. A service-area business can rank with its address hidden. Google lets you list up to 20 service areas, and the whole area should stay within about two hours' drive of your base. A virtual office or a rented mailing address isn't allowed.",
  },
  {
    q: "Can Google change my Business Profile without asking me?",
    a: "Yes. Anyone can suggest an edit to your profile. For many suggestions Google gives you 4 days to accept or reject them, and some changes go live without that step. We watch for pending edits and answer them inside the window.",
  },
  {
    q: "What happened to Questions & Answers on Google Business Profiles?",
    a: "Google removed the public questions list from Google Maps in December 2025. Customers now ask in Maps and an AI answer is built from your profile and reviews. A complete services list, correct attributes and an accurate description matter more because of it.",
  },
  {
    q: "Do you guarantee a #1 ranking on Google Maps?",
    a: "No honest agency can, because Google decides rankings and proximity is outside anyone's control. What we commit to is the work and the proof: the build-out, monthly maintenance and the same geo-grid re-run every month, so you can see exactly where coverage grows.",
  },
  {
    q: "Does my Google Business Profile show up in ChatGPT and Google's AI answers?",
    a: "Often, yes. Google's AI Overviews and AI Mode pull local businesses straight from Maps and Business Profiles. Google Maps also has Ask Maps, an assistant that suggests places in reply to a question. ChatGPT draws on business websites, listings and reviews. A complete, consistent profile with recent reviews is the base for both. For more, see our AI SEO services and ChatGPT business profile setup.",
  },
  {
    q: "Do I need to be verified before any of this works?",
    a: "Verify first. Google says verified businesses are more likely to show in local results, and you can't fully manage a profile until it is verified. If yours is unverified, suspended or stuck in a verification loop, we fix that before any ranking work starts.",
  },
  {
    q: "Does any of this help with \"near me\" searches?",
    a: "It is essentially the same mechanism. Google treats \"near me\" as a proximity-weighted local query, so the results come from the same Map Pack logic — there is no separate \"near me\" ranking to optimise for. Widening the area where you place in the top three is what increases how often you appear for \"near me\", because more searchers are standing inside your strong zone.",
  },
  {
    q: "What do you need from me to run the free scan?",
    a: "The business name as it appears on the profile, the city or area you want scanned, and up to three search terms that actually bring you work — the phrases a customer would type, not industry jargon. That is enough to run the grid and send you the map with a written read on what it shows.",
  },
  {
    q: "What does a Google Business Profile optimization service actually do each month?",
    a:
      "It keeps every ranking signal Google reads current: the primary and secondary categories, the services list with descriptions, the business description, photos and videos, weekly posts, and a steady flow of replied-to reviews. It also checks that name, address and phone match across the citations Google cross-references, watches for unwanted suggested edits, and tracks rankings on a geo-grid so you can see how far from your address the profile still ranks. Zonic Media has optimized more than 1,500 profiles and reports the grid, calls and direction requests every month.",
  },
];

/* What the service includes (24 Nov 2026: 4 of 4 ranking competitors list
   this; the page only described ranking mechanics). Items match the pricing
   cards and the monthly FAQ — no new promises. */
const included = [
  {
    title: "Categories, Services & Products",
    body: "The primary category set to your highest-value search, secondary categories that widen coverage, and a full services list written the way customers search.",
  },
  {
    title: "Description & Business Details",
    body: "A clear, compliant description, accurate hours and attributes, and links tagged so calls and clicks from the profile show up in your reports.",
  },
  {
    title: "Photos & Video",
    body: "Real photos of your work, team and location, added on a schedule, because a profile that looks active earns more clicks.",
  },
  {
    title: "Google Posts & Offers",
    body: "Weekly posts about your services, offers and recent jobs, so the profile shows fresh activity and gives searchers a reason to call.",
  },
  {
    title: "Reviews: Requests & Replies",
    body: "A repeatable request flow that brings reviews in steadily, and a reply to every review, good or bad.",
  },
  {
    title: "Citations & NAP Consistency",
    body: "Your name, address and phone matched across the directories and data sources Google cross-checks.",
  },
  {
    title: "Profile Protection",
    body: "Monitoring for unwanted suggested edits, wrong category changes and spam listings that push you down the pack.",
  },
  {
    title: "Monthly Geo-Grid, Calls & Directions Report",
    body: "The same grid and search terms re-scanned every month, with the calls and direction requests your profile produced next to it.",
  },
];

const cadence = [
  { task: "Google posts", when: "Weekly" },
  { task: "Review replies and review requests", when: "Ongoing" },
  { task: "New photos and profile details check", when: "Monthly" },
  { task: "Citation and NAP consistency cleanup", when: "Monthly" },
  { task: "Suggested-edit checks (inside Google's 4-day window) and spam monitoring", when: "Ongoing" },
  { task: "Geo-grid re-scan, calls and direction requests report", when: "Monthly" },
];

/* 28 Dec 2026. Facts read on Google's help pages 17 Dec 2026 (3480441,
   7342169, 14114287, 13682007) plus the Ask Maps launch coverage. */
const changes2026 = [
  {
    what: "Ask Maps",
    google:
      "Customers can ask Google Maps a question and get an AI answer that names businesses.",
    us: "We keep services, attributes and hours complete, so the answer about you is right.",
  },
  {
    what: "Questions & Answers",
    google:
      "The public list is gone from Maps. AI answers now come from your profile and reviews.",
    us: "We cover the common questions in your services and description.",
  },
  {
    what: "Suggested edits",
    google:
      "You get 4 days to accept or reject many of the edits other people suggest.",
    us: "We check for pending edits and answer them in time.",
  },
  {
    what: "AI-written descriptions",
    google: "Google can suggest a business description for you.",
    us: "We write yours and check every fact before it goes live.",
  },
  {
    what: "Fake reviews",
    google:
      "Google can pause new reviews on a profile, remove old ones and show a public warning.",
    us: "We ask only your real customers and never offer anything in return.",
  },
];

const chooseCompany = [
  {
    title: "Ask What They Have Managed",
    body: "Look for a team that has worked on many profiles, including ones like yours. We have optimized 1,500+.",
  },
  {
    title: "Ask to See the Monthly Report",
    body: "It should show where you rank, and the calls and direction requests that followed. Ours does.",
  },
  {
    title: "Get the Price in Writing",
    body: "Our prices are on this page, month to month, with no lock-in.",
  },
  {
    title: "Walk Away From Guarantees",
    body: "Google decides rankings. A promised #1 spot, or a claim to work for Google, is a warning sign.",
  },
  {
    title: "Stay the Owner",
    body: "Add an agency as a manager and keep the ownership yourself. We never need your password.",
  },
  {
    title: "Ask What Happens in Month One",
    body: "You should hear a clear order of work. Ours starts with the scan, then categories, services and service area.",
  },
];

const optimizationQuotes = [
  {
    name: "Amie G.",
    quote:
      "Our Google presence is in much better shape than it was before we started working with Zonic Media. They helped clean things up, visibility in local search - which is necessary, and took a lot off our plate.",
  },
  {
    name: "Johnny R.",
    quote:
      "They handled my Google listing and my website, process was smooth and easy. Very reasonably priced as well. Highly recommend",
  },
  {
    name: "Jacob B.",
    quote: "Performed everything I asked for and delivered on what they promised!",
  },
];

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.97.36 1.92.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.84.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const onDarkCard = {
  background: "rgba(255,255,255,.04)",
  borderColor: "rgba(255,255,255,.1)",
};

function Page() {
  return (
    <>
    <div className="gbp-lp lo-page">
      <script
        id="lo-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="lo-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        id="lo-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* ============================ TICKER ============================ */}
      <div className="lp-ticker" aria-label="Zonic Media highlights">
        <div className="lp-ticker-track">
          {[0, 1].map((copy) =>
            tickerItems.map((item, i) => (
              <span key={`${copy}-${i}`} aria-hidden={copy === 1}>
                {item}
              </span>
            )),
          )}
        </div>
      </div>

      {/* ============================ HEADER ============================ */}
      <nav className="lp-nav">
        <Link href="/" className="lp-nav-logo" aria-label="Zonic Media home">
          <Image
            src="/images/logo.webp"
            width={132}
            height={50}
            alt="Zonic Media"
            priority
          />
        </Link>

        <ul className="lp-nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <HashScrollLink href={link.href} offset={80}>
                {link.label}
              </HashScrollLink>
            </li>
          ))}
        </ul>

        <div className="lp-nav-right">
          <a href={SITE_CONTACT.phoneHref} className="lp-nav-phone">
            <PhoneIcon />
            <span>{SITE_CONTACT.phoneDisplay}</span>
          </a>
          <HashScrollLink href="#lo-scan-form" className="lp-nav-cta">
            Free grid scan
          </HashScrollLink>
        </div>
      </nav>

      <div className="lp-alert">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <span>
          <strong>Checking your rank from the office?</strong> That&apos;s the
          one spot where you always look good — it tells you nothing about the
          rest of your service area.
        </span>
        <HashScrollLink href="#lo-scan-form" className="lp-alert-cta">
          Scan the whole area →
        </HashScrollLink>
      </div>

      <main className="lo-main">
      <div className="lp-wrap">
        {/* ========================= LEFT: CONTENT ========================= */}
        <div className="lp-col">
          {/* ------------------------------ HERO ------------------------------ */}
          <section className="lo-hero">
            <span className="lp-eyebrow">GMB SEO service</span>

            {/* Keyword-led H1 (owner, 24 Nov 2026). Keeps the exact
                "Google Business Profile Optimization" phrase that ranks and
                adds the buying term "GMB optimization services". */}
            <h1 className="lp-h1">
              GMB Optimization Services That Rank Your{" "}
              <span className="lp-accent">Google Business Profile</span>
            </h1>

            <p className="lp-lead">
              Our Google Business Profile optimization service builds out your
              categories, services, photos, posts and reviews, then measures
              where you rank with a geo-grid scan, not one rank number.
              It&apos;s GMB SEO and Google Maps SEO in one monthly service. Google
              builds a different Map Pack for every searcher, so we show you
              where the green stops and work the factors that widen it.
            </p>
            <p className="lp-small" style={{ marginTop: 12 }}>
              For local businesses, wherever they are
            </p>

            {/* Trust logos above the CTA, the same set as the GBP
                reinstatement and verification heroes (owner, 26 Nov 2026). */}
            <div className="lo-badges">
              <a
                href="https://clutch.co/profile/zonic-media?badge=11431"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="lo-badge"
                  width={90}
                  height={90}
                  src="/images/clutch-top-company-2026.png"
                  alt="Top Clutch Digital Marketing Company Delaware 2026"
                />
              </a>
              <Image
                className="lo-badge"
                width={90}
                height={90}
                src="/images/Partner.webp"
                alt="Yelp Advertising Partner"
              />
              <a
                href="https://www.trustpilot.com/review/zonicllc.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="lo-badge-trust"
                  width={121}
                  height={56}
                  src="/images/trust-black.png"
                  alt="Zonic Media reviews on Trustpilot"
                />
              </a>
              <GoogleRatingBadge href={SITE_CONTACT.mapHref} compact />
            </div>

            <div
              className="lp-final-actions"
              style={{ justifyContent: "flex-start", marginTop: 24 }}
            >
              <HashScrollLink href="#lo-scan-form" className="lp-btn">
                Get a free grid scan
                <ArrowIcon />
              </HashScrollLink>
              <a href={SITE_CONTACT.phoneHref} className="lp-btn lp-btn-ghost">
                <PhoneIcon />
                {SITE_CONTACT.phoneDisplay}
              </a>
            </div>

            {/* --- signature: the geo-grid --- */}
            <div className="lo-geo">
              <div
                className="lo-geo-map"
                role="img"
                aria-label="Geo-grid showing Map Pack rank at 25 points across one service area: top three beside the business, outside the top twenty at the edges."
              >
                {geoGrid.map((rank, i) => (
                  <div key={i} className={`lo-cell ${rankBand(rank)}`}>
                    {rank === 0 ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    ) : (
                      rank
                    )}
                  </div>
                ))}
              </div>

              <div className="lo-geo-side">
                <p className="lo-geo-title">
                  Rank by location · &ldquo;emergency plumber&rdquo;
                </p>
                <div className="lo-geo-legend">
                  <div>
                    <i className="k-top"></i> Top 3 — in the pack
                  </div>
                  <div>
                    <i className="k-mid"></i> 4–10 — page one, rarely clicked
                  </div>
                  <div>
                    <i className="k-low"></i> 11+ — effectively invisible
                  </div>
                </div>
                <p className="lo-geo-note">
                  Same business, same profile, same day. The average of these 25
                  points is a rank of 11 — a number that describes none of them.
                </p>
              </div>
            </div>
          </section>

          {/* Mobile form — the sticky right column is desktop-only */}
          <div className="d-block d-lg-none" id="lo-scan-form">
            <MapPackLeadForm />
          </div>

          {/* ------------------------------ STATS ------------------------------ */}
          <section className="lp-panel">
            <div className="lp-stats">
              <div className="lp-stat">
                <div className="lp-stat-num">
                  1500<span>+</span>
                </div>
                <p className="lp-stat-cap">Profiles optimized</p>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">
                  25<span>pt</span>
                </div>
                <p className="lp-stat-cap">Grid scanned per service area</p>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">
                  2–4<span>wk</span>
                </div>
                <p className="lp-stat-cap">Typical relevance-fix response</p>
              </div>
              <div className="lp-stat">
                <div className="lp-stat-num">
                  5.0<span>★</span>
                </div>
                <p className="lp-stat-cap">Rating on Google</p>
              </div>
            </div>
          </section>

          {/* --------------------------- WHAT'S INCLUDED --------------------------- */}
          <section className="lp-panel" id="lo-included">
            <div className="lp-head">
              <span className="lp-eyebrow">The deliverables</span>
              <h2 className="lp-h2">
                What&apos;s Included in Our GMB Optimization Services
              </h2>
              <p className="lp-lead">
                Every part of the profile Google reads, built out properly and
                kept current. Prefer to do it yourself? Work through our{" "}
                <Link
                  href="/blog/google-business-profile-optimization-checklist-30-steps-for-2026"
                  className="lp-link"
                >
                  Google Business Profile optimization checklist
                </Link>
                .
              </p>
            </div>
            <div className="lp-grid-2">
              {included.map((item) => (
                <div className="lp-card" key={item.title}>
                  <h3 className="lp-h3">{item.title}</h3>
                  <p className="lp-body">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* -------------------------- RANKING FACTORS -------------------------- */}
          <section className="lp-panel" id="lo-factors">
            <div className="lp-head">
              <span className="lp-eyebrow">What decides the pack</span>
              <h2 className="lp-h2">
                Google Maps Ranking Factors: Relevance, Distance and Prominence
              </h2>
              <p className="lp-lead">
                Google ranks local businesses on relevance, distance and
                prominence, and only two of the three are yours to change.
                Knowing which one is holding you back
                is the whole diagnosis — the work for each is completely
                different, and one of them you cannot change at all.
              </p>
            </div>
            <div className="lo-factors">
              {factors.map((f) => (
                <article className={`lo-factor ${f.cls}`} key={f.name}>
                  <div className="lo-factor-top">
                    <h3 className="lp-h3" style={{ margin: 0 }}>
                      {f.name}
                    </h3>
                    <span className="lo-factor-lever">{f.lever}</span>
                  </div>
                  <div className="lo-factor-bar">
                    <div
                      className="lo-factor-fill"
                      style={{ width: `${f.weight}%` }}
                    />
                  </div>
                  <p className="lp-body">{f.body}</p>
                </article>
              ))}
            </div>
            <p className="lp-small" style={{ marginTop: 18 }}>
              Bar widths illustrate relative influence. Google does not publish
              weightings.
            </p>
          </section>

          {/* --------------------------- WHY NOT RANKING --------------------------- */}
          <section className="lp-panel" id="lo-why">
            <div className="lp-head">
              <span className="lp-eyebrow">Diagnosis</span>
              <h2 className="lp-h2">
                Why Your Google Business Profile Isn&apos;t Ranking in the Map Pack
              </h2>
              <p className="lp-lead">
                A profile can be complete, verified and well filled in and still
                sit outside the pack. When it does, it is almost always one of
                these six reasons — and none of them are fixed by adding more photos. (For
                what photos do help, see{" "}
                <Link
                  href="/blog/how-many-photos-should-your-google-business-profile-have"
                  className="lp-link"
                >
                  how many photos a Google Business Profile should have
                </Link>
                .)
              </p>
            </div>
            <div className="lp-grid-2">
              {whyNotRanking.map((item) => (
                <div className="lp-card" key={item.n}>
                  <div className="lp-ic lp-ic-red">{item.n}</div>
                  <h3 className="lp-h3">{item.title}</h3>
                  <p className="lp-body">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ------------------------------ LEVERS ------------------------------ */}
          <section className="lp-panel" id="lo-levers">
            <div className="lp-head">
              <span className="lp-eyebrow">What we actually change</span>
              <h2 className="lp-h2">
                How Our Google Business Profile Optimization Service Works
              </h2>
              <p className="lp-lead">
                Ranking work is sequenced, not bundled. Relevance first because
                it moves fastest, coverage next, prominence last because it
                compounds slowly. If the profile itself still needs building
                out, we do that first.
              </p>
            </div>
            <div className="lo-levers">
              {levers.map((lever) => (
                <div className="lo-lever" key={lever.n}>
                  <span className="lo-lever-n">{lever.n}</span>
                  <div>
                    <h3 className="lp-h4">{lever.title}</h3>
                    <p className="lp-body">{lever.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ------------------------- MONTHLY MANAGEMENT ------------------------- */}
          <section className="lp-panel" id="lo-monthly">
            <div className="lp-head">
              <span className="lp-eyebrow">Ongoing GMB SEO</span>
              <h2 className="lp-h2">
                Google Business Profile Management, Month by Month
              </h2>
              <p className="lp-lead">
                Rankings decay without maintenance, because competitors keep
                working on their profiles. This is the routine behind our Map
                Pack Growth plan.
              </p>
            </div>
            <div className="lo-cadence-wrap">
              <table className="lo-cadence">
                <thead>
                  <tr>
                    <th scope="col">Task</th>
                    <th scope="col">How often</th>
                  </tr>
                </thead>
                <tbody>
                  {cadence.map((row) => (
                    <tr key={row.task}>
                      <td>{row.task}</td>
                      <td>{row.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ------------------------- 2026 CHANGES ------------------------- */}
          <section className="lp-panel" id="lo-2026">
            <div className="lp-head">
              <h2 className="lp-h2">
                Google Business Profile Changes in 2026, and What We Do About
                Them
              </h2>
              <p className="lp-lead">
                Google keeps changing how profiles work. Each of these changes
                now has a place in our monthly routine.
              </p>
            </div>
            <div className="lo-cadence-wrap">
              <table className="lo-cadence lo-changes">
                <thead>
                  <tr>
                    <th scope="col">Topic</th>
                    <th scope="col">What Google does now</th>
                    <th scope="col">What we do</th>
                  </tr>
                </thead>
                <tbody>
                  {changes2026.map((row) => (
                    <tr key={row.what}>
                      <th scope="row">{row.what}</th>
                      <td data-label="What Google does now">{row.google}</td>
                      <td data-label="What we do">{row.us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* --------------------------- PREREQUISITE --------------------------- */}
          <section className="lp-panel-dark">
            <div className="lp-head">
              <span className="lp-eyebrow on-dark">Before ranking work</span>
              <h2 className="lp-h2">
                A Listing Google Won&apos;t Show Can&apos;t be Ranked
              </h2>
              <p className="lp-lead">
                Google says verified businesses are more likely to show in local
                results, and a suspended or disabled profile can disappear from
                Maps. If that&apos;s where you are, start there and come back
                once the listing is live.
              </p>
            </div>
            <div className="lp-grid-3">
              <div className="lp-card-soft" style={onDarkCard}>
                <h3 className="lp-h4" style={{ color: "#fff" }}>
                  Not Verified Yet
                </h3>
                <p className="lp-body">
                  Google picks the verification method for each profile, and
                  video verification has strict rules — see the{" "}
                  <Link
                    href="/services/gmb-verification-help"
                    className="lp-link"
                  >
                    2026 verification rules
                  </Link>
                  , or get{" "}
                  <Link
                    href="/services/gmb-verification-help"
                    className="lp-link"
                  >
                    GMB verification help
                  </Link>
                  .
                </p>
              </div>
              <div className="lp-card-soft" style={onDarkCard}>
                <h3 className="lp-h4" style={{ color: "#fff" }}>
                  Suspended
                </h3>
                <p className="lp-body">
                  A suspended listing is off the map entirely. Our{" "}
                  <Link
                    href="/services/gbp-reinstatement-service"
                    className="lp-link"
                  >
                    GMB reinstatement service
                  </Link>{" "}
                  handles first-time suspensions.
                </p>
              </div>
              <div className="lp-card-soft" style={onDarkCard}>
                <h3 className="lp-h4" style={{ color: "#fff" }}>
                  Appeal Already Rejected
                </h3>
                <p className="lp-body">
                  Google reviews one appeal per issue, so a rejected appeal
                  needs new evidence through Google support, not a second try.
                  Our{" "}
                  <Link
                    href="/services/gbp-reinstatement-service"
                    className="lp-link"
                  >
                    GBP reinstatement service
                  </Link>{" "}
                  picks it up from there.
                </p>
              </div>
            </div>
          </section>

          {/* ---------------------------- PRICING ---------------------------- */}
          <section className="lp-panel" id="lo-pricing">
            <div className="lp-head">
              <span className="lp-eyebrow">Engagements</span>
              <h2 className="lp-h2">GMB Optimization &amp; GMB SEO Pricing</h2>
              <p className="lp-lead">
                The scan and the diagnosis are free because they&apos;re how
                both of us find out whether there&apos;s work worth doing.
                Ongoing work is month to month, with the same grid re-run so you
                can see what moved. Need leads while rankings build?{" "}
                <Link href="/services/google-ads" className="lp-link">
                  Google Ads management
                </Link>{" "}
                covers the gap — and our{" "}
                <Link href="/services/local-seo-packages" className="lp-link">
                  local SEO packages
                </Link>{" "}
                show what each affordable tier includes.
              </p>
            </div>
            <div className="lp-price-grid">
              {pricing.map((tier) => (
                <div
                  className={`lp-pc${tier.featured ? " is-featured" : ""}`}
                  key={tier.name}
                >
                  {tier.featured && tier.badge ? (
                    <span className="lp-pc-badge">{tier.badge}</span>
                  ) : null}

                  <div className="lp-pc-main">
                    <div className="lp-pc-name">{tier.name}</div>
                    <div className="lp-pc-price">
                      <sup>$</sup>
                      {tier.price}
                      {tier.per ? (
                        <span className="lp-pc-per">{tier.per}</span>
                      ) : null}
                    </div>
                    <p className="lp-pc-from">{tier.from}</p>
                    <p className="lp-pc-desc">{tier.desc}</p>
                    <HashScrollLink href="#lo-scan-form" className="lp-pc-btn">
                      {tier.btn}
                    </HashScrollLink>
                    <p className="lp-pc-note">{tier.note}</p>
                  </div>

                  <div className="lp-pc-side">
                    <p className="lp-pc-side-label">What&apos;s included</p>
                    <ul className="lp-pc-feats">
                      {tier.features.map((f) => (
                        <li key={f.text} className={f.dim ? "is-dim" : ""}>
                          {f.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ------------------------- HOW TO CHOOSE ------------------------- */}
          <section className="lp-panel" id="lo-choose">
            <div className="lp-head">
              <h2 className="lp-h2">
                How to Choose a Google Business Profile Optimization Company
              </h2>
              <p className="lp-lead">
                Six checks to run on any agency before you add it to your
                profile, including us.
              </p>
            </div>
            <div className="lp-grid-2">
              {chooseCompany.map((item) => (
                <div className="lp-card" key={item.title}>
                  <h3 className="lp-h3">{item.title}</h3>
                  <p className="lp-body">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* --------------------------- REVIEWS --------------------------- */}
          <section className="lp-panel">
            <div className="lp-head">
              <span className="lp-eyebrow">Client results</span>
              <h2 className="lp-h2">What Clients Say About the Work</h2>
              <p className="lp-lead">
                Excerpts from our Google reviews (5.0).
              </p>
            </div>
            {/* Plain-text excerpts of real Google reviews so search engines
                and AI tools can read them — the widget is script-only. */}
            <div className="lp-grid-3 lo-quotes">
              {optimizationQuotes.map((r) => (
                <figure className="lp-card lo-quote" key={r.name}>
                  <blockquote>
                    <p className="lp-body">&ldquo;{r.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="lp-small">
                    <b>{r.name}</b> · Google review
                  </figcaption>
                </figure>
              ))}
            </div>
            <LenisIframeGuard
              className="lo-reviews-widget"
              widgetScriptSrc="https://cdn.trustindex.io/loader.js?bedc2ba73f755349bf36a19f52c"
            />
          </section>

          {/* ----------------------------- FAQ ----------------------------- */}
          <section className="lp-panel" id="lo-faq">
            <div className="lp-head">
              <span className="lp-eyebrow">Map Pack questions</span>
              <h2 className="lp-h2">
                Google Business Profile Optimization FAQs
              </h2>
            </div>

            {faqs.map((faq, index) => (
              <details className="lp-faq-item" name="lp-faq" key={faq.q} open={index === 0}>
                <summary className="lp-faq-q">
                  {faq.q}
                  <span className="lp-faq-pm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="lp-faq-a">{faq.a}</div>
              </details>
            ))}

            <script
              id="lo-faq-schema"
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  url: "https://www.zonicllc.com/local-seo-google-business-optimization",
                  mainEntity: faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: { "@type": "Answer", text: faq.a },
                  })),
                }),
              }}
            />
          </section>

          {/* ------------------------- RELATED SERVICES ------------------------- */}
          <section className="lp-panel">
            <div className="lp-head">
              <span className="lp-eyebrow">By industry</span>
              <h2 className="lp-h2">
                GMB Optimization Services for Contractors and Home Services
              </h2>
              <p className="lp-lead">
                Service-area trades feel the coverage problem most, because
                their customers search from every corner of the area. We run the
                same profile work inside{" "}
                <Link
                  href="/services/local-seo-for-home-services"
                  className="lp-link"
                >
                  local SEO for home services
                </Link>
                , with dedicated programs for{" "}
                <Link
                  href="/services/industry/local-seo-services-for-hvac"
                  className="lp-link"
                >
                  HVAC companies
                </Link>
                ,{" "}
                <Link
                  href="/services/industry/seo-services-for-plumber"
                  className="lp-link"
                >
                  plumbers
                </Link>
                ,{" "}
                <Link
                  href="/services/industry/local-seo-for-roofing-companies"
                  className="lp-link"
                >
                  roofers
                </Link>
                ,{" "}
                <Link
                  href="/services/industry/local-seo-for-electricians"
                  className="lp-link"
                >
                  electricians
                </Link>{" "}
                and{" "}
                <Link
                  href="/services/industry/local-seo-for-general-contractors"
                  className="lp-link"
                >
                  general contractors
                </Link>
                . To show up in AI answers as well, see our{" "}
                <Link href="/services/ai-seo-services" className="lp-link">
                  AI SEO services
                </Link>{" "}
                and{" "}
                <Link
                  href="/services/chatgpt-business-profile"
                  className="lp-link"
                >
                  ChatGPT business profile setup
                </Link>
                . Our guide on{" "}
                <Link
                  href="/blog/how-to-turn-google-map-pack-views-into-phone-calls"
                  className="lp-link"
                >
                  turning Google Map Pack views into phone calls
                </Link>{" "}
                shows what gets a searcher to tap call. Once the calls start, a{" "}
                <Link href="/services/web-design" className="lp-link">
                  conversion-focused website
                </Link>{" "}
                is what turns them into booked jobs.
              </p>
            </div>
          </section>
        </div>

        {/* ===================== RIGHT: STICKY FORM (desktop) ===================== */}
        <aside
          className="lp-form-col d-none d-lg-block"
          data-scroll-target="lo-scan-form"
        >
          <MapPackLeadForm />
        </aside>
      </div>

      {/* ========================== FINAL CTA BAND ========================== */}
      <section className="lp-final">
        <div className="lp-final-inner">
          <span className="lp-eyebrow on-dark">See the map first</span>
          <h2 className="lp-h2">Find Out Where Your Green Actually Stops</h2>
          <p className="lp-lead">
            The scan is free and takes a day. You get the grid, the diagnosis,
            and an honest answer on whether there&apos;s enough headroom to be
            worth paying for.
          </p>
          <div className="lp-final-actions">
            <HashScrollLink href="#lo-scan-form" className="lp-btn">
              Get a free grid scan
              <ArrowIcon />
            </HashScrollLink>
            <a href={SITE_CONTACT.phoneHref} className="lp-btn lp-btn-white">
              <PhoneIcon />
              {SITE_CONTACT.phoneDisplay}
            </a>
          </div>
          <div className="lp-final-sub">
            <span>
              <CheckIcon />
              Free scan, no card
            </span>
            <span>
              <CheckIcon />
              Month to month, no lock-in
            </span>
            <span>
              <CheckIcon />
              Working with businesses worldwide
            </span>
          </div>
        </div>
      </section>

      </main>


      {/* =========================== STICKY CTA =========================== */}
      <div className="lp-sticky-bar">
        <div className="lp-sb-left">
          <strong>Not in the 3-Pack?</strong> Free geo-grid scan of your whole
          service area
        </div>
        <div className="lp-sb-right">
          <a href={SITE_CONTACT.phoneHref} className="lp-sb-call">
            <PhoneIcon />
            {SITE_CONTACT.phoneDisplay}
          </a>
          <HashScrollLink href="#lo-scan-form" className="lp-sb-form">
            Free grid scan
          </HashScrollLink>
        </div>
      </div>
    </div>

    {/* Site footer (owner, 24 Nov 2026) instead of the page's own
        lp-footer; kept outside .gbp-lp so the landing styles don't touch it. */}
    <Footer />
    </>
  );
}

export default Page;
