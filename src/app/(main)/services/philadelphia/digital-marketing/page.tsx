/*
 * /services/philadelphia/digital-marketing (redesigned 23 Oct 2026, live
 * since the 26 Oct go-live), in the Dallas–Fort Worth layout
 * (src/components/rd/delaware/DelawareLanding.tsx, the same template as the
 * Delaware pages). This page's own UI: phlMarketingUi.tsx.
 *
 * 16 Dec 2026 (location pages audit, Phase 1; owner's go-ahead): Google had
 * never crawled this URL ("Discovered – currently not indexed", 0
 * impressions since August) and 30% of its 5-word phrases also sat on the
 * Delaware digital marketing page. Made it its own: neighborhoods and
 * suburbs in the about card, two Philadelphia FAQs, no "Philly Team"
 * headings (no local team or office claims), no "flat" price wording.
 *
 * Copy re-optimized 24 Oct 2026 (docs/content-optimization-brief.md): fresh
 * wording, no unverified stats, no budget estimates. Semrush had no organic
 * rankings for the live URL (Oct 2026).
 * Volumes (Semrush US, Oct 2026): digital marketing agency philadelphia
 * 1,000 · digital marketing philadelphia 590 · philadelphia digital
 * marketing agency 480 · marketing agency philadelphia 480 · social media
 * marketing philadelphia 390 (KD 11) · marketing agencies in philadelphia
 * 390 · digital marketing company philadelphia 320 · marketing firms
 * philadelphia 260 · digital marketing services philadelphia 260 · internet
 * marketing philadelphia 170 · online marketing philadelphia 110.
 *
 * 28 Dec 2026 (approved location page plan): the page answers "I have one
 * budget, where should it go?" (channel table, city or suburbs, storefront
 * launch list), which keeps it apart from the local SEO page. Email removed
 * everywhere: Zonic does not offer it.
 *
 * 28 Dec 2026 (owner: AI search is a growing service and was only in one
 * FAQ): AI search service card, "AI search" feature row with its own UI,
 * hero, description, schema and FAQ. The plan list has no AI line, so the
 * FAQ no longer says it is part of every plan. The SEM link moved from its
 * card to the services lead.
 *
 * Hub structure kept from the live pages: digital-marketing owns the broad
 * "digital marketing agency philadelphia" terms and links down to local-seo,
 * ppc and sem; those link back with narrow anchors only.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { DelawareLanding } from "@/components/rd/delaware/DelawareLanding";
import type {
  DelawareData,
  DelawareExtras,
} from "@/components/rd/delaware/types";
import type { HubApp } from "@/components/rd/dfw-kit/hub";
import {
  buildBreadcrumbJsonLd,
  buildPlanOffers,
  SITE_URL,
} from "@/shared/seoSchemas";
import {
  FiBarChart2,
  FiLayers,
  FiLayout,
  FiMapPin,
  FiStar,
  FiTarget,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiPinterest,
  SiThreads,
  SiTiktok,
  SiX,
  SiYoutube,
} from "react-icons/si";

const PAGE_PATH = "/services/philadelphia/digital-marketing";

export const metadata: Metadata = {
  title: {
    absolute: "Digital Marketing Agency Philadelphia | SEO, Ads & Social",
  },
  description:
    "Philadelphia digital marketing agency for local businesses: social media, Google Ads, SEO, AI search and websites on one budget, month to month.",
  keywords: [
    "digital marketing agency philadelphia",
    "philadelphia digital marketing agency",
    "digital marketing philadelphia",
    "digital marketing company philadelphia",
    "marketing agency philadelphia",
    "marketing agencies in philadelphia",
    "marketing firms philadelphia",
    "digital marketing services philadelphia",
    "social media marketing philadelphia",
    "internet marketing philadelphia",
    "online marketing philadelphia",
    "small business marketing philadelphia",
    "ai search optimization philadelphia",
  ],
  alternates: { canonical: PAGE_PATH },
  // Redesign draft: keep it out of the index until it replaces the live page.
  openGraph: {
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zonic Media — Marketing Agency for Small & Mid-Size Businesses",
      },
    ],
    title: "Philadelphia Digital Marketing Agency | Zonic Media",
    description:
      "One in-house team for Philadelphia businesses: Google Maps, local SEO, AI search, Google Ads, social media and websites, reported in calls and booked jobs.",
    url: PAGE_PATH,
    type: "website",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Philadelphia Digital Marketing", url: PAGE_PATH },
]);

// NOTE: never add aggregateRating to a Service schema — GSC flags it.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Marketing Agency in Philadelphia",
  serviceType: "Digital Marketing",
  url: `${SITE_URL}${PAGE_PATH}`,
  description:
    "Full-service digital marketing for Philadelphia businesses: social media, Google Ads and paid search, local SEO and Google Business Profile optimization, content and AI search visibility, and conversion-focused web design, all measured against calls and booked jobs.",
  provider: {
    "@type": "Organization",
    "@id": "https://www.zonicllc.com/#organization",
    name: "Zonic Media",
    url: "https://www.zonicllc.com",
    telephone: "+1-302-726-9736",
    address: {
      "@type": "PostalAddress",
      streetAddress: "8 The Green, STE B",
      addressLocality: "Dover",
      addressRegion: "DE",
      postalCode: "19901",
      addressCountry: "US",
    },
  },
  areaServed: {
    "@type": "City",
    name: "Philadelphia",
    containedInPlace: {
      "@type": "State",
      name: "Pennsylvania",
    },
  },
  audience: {
    "@type": "BusinessAudience",
    name: "Small and mid-size businesses in Philadelphia and the Delaware Valley",
  },
  offers: buildPlanOffers(PAGE_PATH),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Philadelphia Digital Marketing Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Local SEO & Google Business Profile Optimization",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Google Ads & Paid Search Management",
        },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Social Media Marketing" },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Search Optimization (GEO and AEO)",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Google Reviews & Reputation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Conversion-Focused Web Design",
        },
      },
    ],
  },
};

const PhilaDigitalFaqs = [
  {
    question:
      "What services does a Philadelphia digital marketing agency offer?",
    answer:
      "A full-service agency covers every way customers find and choose you: Google Maps and local SEO, AI search, Google Ads, social media, your website and reviews. At Zonic Media one in-house team runs those together, so the channels share data and every call or form is traced back to the source that produced it.",
  },
  {
    question: "What do your Philadelphia marketing plans cost?",
    answer:
      "Our plans cost $297, $950 or $1,500 a month, billed month to month with no long-term contract. The right one depends on how many channels and locations you need, which the free audit makes clear. If you run ads, that spend is billed by Google, with 0% markup from us.",
  },
  {
    question:
      "Where should a small Philadelphia business start: SEO, ads or social?",
    answer:
      "It depends on what you sell. If people call in a hurry, start with Google Ads and reviews. If they choose with their eyes, as with food or a salon, start with Instagram and your Google profile. If they compare for weeks, start with SEO. Prove one channel, then add the next.",
  },
  {
    question: "Do I need separate marketing for the city and the suburbs?",
    answer:
      "Separate pages and ad areas, yes. A separate brand or website, usually not. We can plan for the city, for Bucks, Chester, Montgomery and Delaware counties in Pennsylvania, and for Cherry Hill and Camden County in South Jersey, with leads from each area counted on their own line.",
  },
  {
    question: "Do you offer social media marketing in Philadelphia?",
    answer:
      "Yes. We plan and post content for Instagram, Facebook, TikTok and LinkedIn, edit short videos from your own footage, answer comments and messages, and run paid social that retargets people who visited your site. Social is reported next to search and ads, so you can see which posts lead to calls.",
  },
  {
    question: "Are you based in Philadelphia?",
    answer:
      "No. Zonic Media is registered in Dover, Delaware, and works remotely with Philadelphia businesses by phone and video. You don't need a marketing agency located in Philadelphia; you need a plan for your part of the city and clear numbers. One monthly report shows the calls and jobs each channel brings in.",
  },
  {
    question: "How is this different from hiring you for SEO only?",
    answer:
      "SEO is one channel. This plan decides how much of your budget goes to SEO, ads, social media and your website, then shifts it as results come in. If you already know that Google rankings are what you want, our Philadelphia local SEO service is the simpler choice.",
  },
  {
    question: "What should I ask a marketing firm before hiring it?",
    answer:
      "Ask any agency or consultant who does the work, what the report measures and what you keep if you leave. Good answers are an in-house team, reports built on calls and booked jobs, and you owning your Google Business Profile, website and ad accounts outright. We put all three in writing before any work starts.",
  },
  {
    question:
      "Can you help my business show up in ChatGPT and Google AI answers?",
    answer:
      "Yes. AI assistants pull from clear service pages, schema markup, matching business details and review text. We build those so tools like ChatGPT, Gemini and Google AI Overviews can describe and recommend your business when Philadelphians ask for options. Our AI SEO service also tests the questions your buyers ask every month. No agency can promise a mention.",
  },
  {
    question: "Can the city help pay for a new storefront sign?",
    answer:
      "Possibly. Philadelphia's Storefront Improvement Program repays up to half of approved costs, including signs and awnings, for businesses on eligible corridors. Apply first and get written approval before any work starts, because work done earlier isn't covered. Check the current rules on the city's website.",
  },
  {
    question: "How will I know the marketing is working?",
    answer:
      "You get one monthly report showing calls, forms and messages by channel, your Google Maps and search rankings, what you spent on ads and the cost per lead, plus a short note on what we did and what comes next. If a number drops, we tell you first and explain the fix.",
  },
];

const philaDigitalFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${SITE_URL}${PAGE_PATH}`,
  mainEntity: PhilaDigitalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

/* ---------------------------------------------------------------- content */

const CHIPS_LABEL = "Marketing for Philadelphia businesses in";

const hubLeft: HubApp[] = [
  { icon: SiInstagram, name: "Instagram", tone: "instagram" },
  { icon: SiTiktok, name: "TikTok", tone: "tiktok" },
  { icon: SiYoutube, name: "YouTube", tone: "youtube" },
  { icon: SiPinterest, name: "Pinterest", tone: "pinterest" },
];
const hubRight: HubApp[] = [
  { icon: SiLinkedin, name: "LinkedIn", tone: "linkedin" },
  { icon: SiThreads, name: "Threads", tone: "threads" },
  { icon: SiX, name: "X", tone: "tiktok" },
  { icon: SiFacebook, name: "Facebook", tone: "facebook" },
];

const data: DelawareData = {
  hero: {
    eyebrow: "",
    h1Start: "Philadelphia Digital Marketing Agency",
    h1Highlight: "Turning Searches and Scrolls Into Customers",
    // Two lines on tablet and desktop (owner, 28 Dec 2026).
    h1TwoLines: true,
    sub: "Zonic Media is a digital marketing agency for Philadelphia businesses, from Center City storefronts to Main Line service companies. One in-house team runs your Google Maps profile, SEO, AI search visibility, ads, social media and website, and reports every call and booked job.",
    media: {
      src: "/images/philadelphia/phila-digital/philadelphia-digital-marketing-strategy.webp",
      alt: "Zonic Media strategists planning a Philadelphia digital marketing campaign",
    },
    floatA: { strong: "", text: "" },
    floatB: { strong: "", text: "" },
    // Growth outcomes and verified figures only (owner, 24 Oct 2026).
    stats: [
      {
        icon: <FiMapPin aria-hidden="true" />,
        num: "1,500+",
        label: "Google Business Profiles we have optimized",
      },
      // Not shown: the template's Google rating card takes this slot.
      {
        icon: <FiStar aria-hidden="true" />,
        num: "5.0",
        label: "Google rating",
      },
      {
        icon: <FiLayers aria-hidden="true" />,
        num: "20+",
        label: "Industries we market for",
      },
      {
        icon: <FiTrendingUp aria-hidden="true" />,
        num: "More jobs",
        label: "Booked from Maps, search and social",
      },
    ],
    proof: "",
    cta: "Plan My Philly Marketing",
  },
  about: {
    eyebrow: "Digital marketing, Philadelphia",
    h2Start: "Marketing Built Around How Philly",
    h2Highlight: "Actually Searches.",
    leads: [
      <>
        Philadelphians search by neighborhood: &ldquo;coffee near me&rdquo; in
        Fishtown, &ldquo;dentist Center City&rdquo;, a contractor on the Main
        Line. We plan your marketing around where your customers live and work,
        then put you in front of them on Maps, search and social.
      </>,
      <>
        One team handles local SEO, Google Ads and social together, with a
        single report on the calls and jobs each one brings in. For a deeper
        look at one channel, see our{" "}
        <Link
          href="/services/philadelphia/local-seo"
          className="phl-inline-link"
        >
          Philadelphia SEO company
        </Link>
        ,{" "}
        <Link href="/services/philadelphia/ppc" className="phl-inline-link">
          PPC agency
        </Link>{" "}
        and{" "}
        <Link href="/services/philadelphia/sem" className="phl-inline-link">
          search engine marketing
        </Link>{" "}
        pages.
      </>,
    ],
    checks: [],
    collageA: {
      src: "/images/philadelphia/phila-digital/philadelphia-digital-growth-workstation.webp",
      alt: "Digital marketing workstation showing campaign growth for a Philadelphia business",
    },
    collageB: {
      src: "/images/philadelphia/phila-digital/philadelphia-multichannel-dashboard.webp",
      alt: "Multichannel marketing dashboard with search, social and ads data",
    },
    badgeText: "Digital Marketing Philadelphia • Zonic Media •",
  },
  services: {
    eyebrow: "",
    h2: "Digital Marketing Services for Philadelphia Businesses",
    lead: (
      <>
        Search, AI answers, social and your website from one team, with each
        Philadelphia lead traced to where it came from. Want SEO and paid search
        planned from one keyword list? See our{" "}
        <Link href="/services/philadelphia/sem">
          search engine marketing agency
        </Link>{" "}
        page.
      </>
    ),
    cards: [
      {
        tone: "blue",
        icon: <FiMapPin aria-hidden="true" />,
        title: "Google Maps & Local SEO",
        desc: "Show up on the map near your address and in local results, with a complete profile, useful service pages and steady reviews.",
        points: [
          "Service and area pages",
          "Business Profile worked weekly",
          "Rankings checked by ZIP code",
        ],
        href: "/services/philadelphia/local-seo",
        link: "Philadelphia SEO services",
      },
      {
        tone: "gold",
        icon: <FiTarget aria-hidden="true" />,
        title: "Google Ads for Philly Leads",
        desc: "Search ads aimed at the services and areas that pay best, managed weekly, with Google billing you directly.",
        points: [
          "Ads by service and area",
          "Junk searches blocked",
          "Landing pages that convert",
        ],
        href: "/services/philadelphia/ppc",
        link: "PPC management",
      },
      {
        tone: "blue",
        icon: <FiUsers aria-hidden="true" />,
        title: "Social Media That Brings Customers Back",
        desc: "Instagram, Facebook and TikTok content that keeps Philly customers seeing you, plus paid social that retargets site visitors.",
        points: [
          "Weekly posts and reels",
          "Paid social and retargeting",
          "Comments and DMs answered",
        ],
        href: "#de-contact",
        link: "Ask about social media",
      },
      {
        tone: "gold",
        icon: <RiRobot2Line aria-hidden="true" />,
        title: "AI Search and ChatGPT Visibility",
        desc: "Help ChatGPT, Gemini and Google AI Overviews understand your business, so they can name it when Philadelphians ask who to call.",
        points: [
          "Pages that answer real questions",
          "Schema and matching details",
          "Buyer questions tested monthly",
        ],
        href: "/services/ai-seo-services",
        link: "AI SEO services",
      },
      {
        tone: "blue",
        icon: <FiLayout aria-hidden="true" />,
        title: "Websites Built to Convert Philly Visitors",
        desc: "Fast, mobile-first pages with a clear next step, built to turn Philadelphia visitors into calls and quote requests.",
        points: [
          "Mobile-first design",
          "Tap-to-call and short forms",
          "Speed and schema built in",
        ],
        href: "/services/web-design",
        link: "Web design",
      },
      {
        tone: "gold",
        icon: <FiStar aria-hidden="true" />,
        title: "Google Reviews & Reputation",
        desc: "A steady flow of genuine Google reviews and thoughtful replies, so you win the comparison before anyone calls.",
        points: [
          "Review requests by text",
          "Replies written for you",
          "Profile kept active",
        ],
        href: "/local-seo-google-business-optimization",
        link: "Profile optimization",
      },
    ],
  },
  band: {
    eyebrow: "",
    h2: "One Report for Search, Ads and Social",
    leads: [
      <>
        When every channel has its own report, nobody can say which one booked
        the job. Ours puts them together: leads by channel, month by month, and
        what each one cost.
      </>,
      <>
        Should your Google listing ever be suspended, our{" "}
        <Link
          href="/services/gbp-reinstatement-service"
          className="phl-inline-link"
        >
          profile reinstatement
        </Link>{" "}
        specialists, who have reinstated 900+ profiles, can get you back on the
        map. The same people run our{" "}
        <Link
          href="/services/delaware/digital-marketing"
          className="phl-inline-link"
        >
          Delaware digital marketing
        </Link>{" "}
        program.
      </>,
    ],
    cta: "See My Channel Mix",
    // Example UI: labels only, no invented results.
    console: {
      title: "Leads by channel",
      tag: "Month by month",
      metrics: [
        { strong: "3", label: "Channels, one report" },
        { strong: "Calls", label: "Counted by source" },
        { strong: "Jobs", label: "Matched to channel" },
      ],
      barsLabel: "",
      bars: [],
      pills: [],
    },
  },
  process: {
    eyebrow: "",
    h2: "Your First 90 Days as a Philly Client",
    steps: [
      {
        tag: "Week 1",
        title: "Full Marketing Audit",
        desc: "We review your profile, website, ads and social, look at who is winning your customers, and send a plan with a fixed monthly price.",
      },
      {
        tag: "Weeks 2–4",
        title: "Choose the Channel Mix",
        desc: "Budget is split across SEO, ads and social based on where your customers search, and tracking goes in before anything launches.",
      },
      {
        tag: "Weeks 5–8",
        title: "Launch in the Right Order",
        desc: "Ads, profile updates, new pages and the first social posts go live in sequence, each one tracked from day one.",
        chips: ["Ads running", "Pages live", "Posts scheduled"],
      },
      {
        tag: "Monthly",
        title: "Measure, Then Rebalance",
        desc: "A monthly scorecard of calls, forms and cost per lead, with budget moved toward the channels booking the most work.",
        chips: ["Scorecard", "Budget review", "Next steps"],
      },
    ],
    visualTitle: "",
    visualBars: [],
    ctaPrimary: "Get My Philly Marketing Plan",
  },
  showcase: undefined,
  compare: {
    h2: "Many Vendors vs. One Marketing Partner",
    lead: "The same budget, spent two different ways.",
    themTitle: "A Patchwork of Vendors",
    themSub: "Why marketing split across agencies stalls",
    them: [
      "A separate agency per channel",
      "Reports on reach, not jobs",
      "Ad spend marked up in a retainer",
      "Work handed to subcontractors",
      "Long contracts before results",
    ],
    usTitle: "Zonic Media Digital Marketing",
    usSub: "One plan, one team, one report",
    us: [
      "A plan for your part of Philly",
      "Reports tied to calls and jobs",
      "Ad spend paid straight to Google",
      "Work done by our in-house team",
      "Plans billed month to month",
    ],
    scoreTitle: "Sample Six-Month View",
    scoreSub: "Example scores for illustration",
    scoreRows: [
      { label: "Local visibility", before: 27, after: 88 },
      { label: "Lead volume", before: 25, after: 81 },
      { label: "Cost per lead", before: 34, after: 85 },
      { label: "Conversion rate", before: 20, after: 74 },
    ],
  },
  why: {
    h2: "Why Philly Businesses Pick Zonic Media",
    lead: "One accountable team and plain reports, instead of a separate agency for each channel.",
    cards: [
      {
        icon: <FiUsers aria-hidden="true" />,
        title: "All channels, one team",
        desc: "SEO, ads, social and web handled in-house by people who talk daily.",
      },
      {
        icon: <FiZap aria-hidden="true" />,
        title: "Fixed monthly plans",
        desc: "Choose $297, $950 or $1,500 a month, month to month.",
      },
      {
        icon: <FiBarChart2 aria-hidden="true" />,
        title: "Plain-English monthly reports",
        desc: "Calls, forms, cost per lead and next steps, every month.",
      },
    ],
    banner: {
      eyebrow: "",
      h3: "See What Philly Customers See When They Search",
      // Two lines from 768px (owner, 28 Dec 2026).
      h3Break: "Customers See",
      p: "We audit your Google profile, website, ads and social against the businesses winning your customers, then send a 90-day plan. No charge and no strings attached.",
      checks: [
        "Visibility gaps across Philly",
        "Budget leaks by channel",
        "How you compare locally",
        "A 90-day plan by channel",
      ],
      cta: "Get My Marketing Audit",
      audit: {
        title: "",
        tag: "",
        score: "90",
        grade: "",
        gradeDesc: "",
        rows: [],
      },
    },
  },
  // Kept for the type; the platform hub takes the hub slot.
  engine: {
    eyebrow: "",
    h2: "",
    lead: null,
    coreStrong: "",
    coreSub: "",
    coreCta: "",
    nodes: [],
    chipsLabel: CHIPS_LABEL,
    chips: [
      "Restaurants & Cafés",
      "Retail Shops",
      "Health & Wellness",
      "Home Services",
      "Salons & Spas",
      "Real Estate",
      "Fitness Studios",
      "Nonprofits",
    ],
  },
  marquee: [],
  results: { eyebrow: "", h2: "", cards: [] },
  grow: { eyebrow: "", h2: "", lead: null, cards: [] },
  faqs: {
    eyebrow: "",
    h2: "Questions About Marketing in Philadelphia",
    lead: "Services, costs, where to start and how we report.",
    cta: "",
    items: PhilaDigitalFaqs,
  },
  form: {
    eyebrow: "",
    h2: "Request a Free Philadelphia Marketing Audit",
    lead: "Tell us about your business and we will send a full audit and a fixed-price plan.",
    formType: "philadelphia-digital-marketing",
    badge: "Free Audit",
    title: "Get your free Philly marketing audit",
    subtitle:
      "An honest look at where you stand in Philadelphia and the fastest ways to win more customers.",
    submitText: "Send My Free Audit",
    messageLabel: "Tell us about your business",
    messagePlaceholder:
      "Your services, the neighborhoods you cover and your main goal",
    defaultServices: ["Local SEO", "Pay Per Click (PPC)"],
  },
  relatedCurrent: PAGE_PATH,
};

const extras: DelawareExtras = {
  kind: "phl-marketing",
  guides: [
    {
      id: "channel",
      at: "services",
      layout: "table",
      h2: "Which Channel Should You Pay for First in Philadelphia?",
      lead: (
        <>
          A plumber in the Northeast needs calls today, so search ads and
          reviews come first and social can wait. A restaurant on East Passyunk
          sells with photos, so it starts with Instagram. Pick one main channel,
          prove it, then add the next. Stuck between two? Read{" "}
          <Link href="/blog/seo-vs-ppc-philadelphia">
            SEO or PPC in Philadelphia
          </Link>
          .
        </>
      ),
      head: ["Your business", "Pay for this first", "Add this next", "Why"],
      rows: [
        [
          "Home services and contractors",
          "Search ads and Google reviews",
          <>
            Service pages and{" "}
            <Link href="/services/seo-for-contractors">contractor SEO</Link>
          </>,
          "Someone with a leak calls the first company that looks trustworthy.",
        ],
        [
          "Restaurant, café or shop",
          "Instagram and a complete Google profile",
          "Local ads for events and offers",
          "Photos, hours and reviews decide where people go tonight.",
        ],
        [
          "Dental or medical practice",
          "Google profile and reviews",
          "Search ads for the treatments you want more of",
          "New patients read reviews, and good care brings them back.",
        ],
        [
          "Law or accounting firm",
          "One strong page for each practice area",
          "Search ads for your best type of case",
          "People compare a few firms before they pick up the phone.",
        ],
        [
          "New small business",
          "Google profile and a small search campaign",
          "SEO, once you know which services sell",
          "The searches people use show you what to build next.",
        ],
      ],
    },
    {
      id: "city-suburbs",
      at: "band",
      layout: "cards",
      h2: "City Customers or Suburban Customers?",
      lead: "They are two different jobs, so we plan them apart and count them apart. If your budget is small, choose one to start with.",
      cards: [
        {
          title: "Philadelphia itself",
          body: "City customers often choose a place they can walk to or reach quickly. Your profile, photos, opening hours and reviews do most of the selling, so keep the ads in a tight circle around your door.",
        },
        {
          title: "The Pennsylvania counties",
          body: "In Bucks, Chester, Montgomery and Delaware County, PA, one company may serve a dozen towns. Pick two or three first, such as Media, Havertown or Upper Darby, and give them their own ads and landing page.",
        },
        {
          title: "South Jersey",
          body: "Cherry Hill and Camden County are close, but they sit in another state. Keep that budget on its own line in the report. An affordable test is one town, one service and one landing page.",
        },
      ],
    },
    {
      id: "storefront",
      at: "faq",
      layout: "list",
      h2: "Marketing a Philly Storefront",
      lead: (
        <>
          A new sign or awning is marketing too. The city&apos;s{" "}
          <a href="https://www.phila.gov/programs/storefront-improvement-program/">
            Storefront Improvement Program
          </a>{" "}
          repays up to half of approved costs on eligible business corridors, as
          long as you have written approval before the work begins.
        </>
      ),
      more: [
        "Once the front looks right, show it everywhere people check before they visit. We line up the photos, posts and profile changes so they all go live in the same week.",
      ],
      listTitle: "The week your new front is finished",
      points: [
        "New outside and inside photos on your Google profile",
        "Hours, phone number and entrance details checked",
        "Before-and-after posts on Instagram and Facebook",
        "The same photos on your website's home page",
        "A card at the counter asking every customer for an honest review",
      ],
    },
  ],
  reading: {
    title: "Planning a Philadelphia marketing budget",
    items: [
      {
        href: "/blog/seo-vs-ppc-philadelphia",
        label: "SEO vs PPC: which one your Philly business needs now",
      },
      {
        href: "/blog/google-ads-cost-philadelphia",
        label: "What Google Ads cost in Philadelphia, by industry",
      },
      {
        href: "/blog/seo-cost-philadelphia",
        label: "What to expect to pay for SEO in Philadelphia",
      },
      {
        href: "/blog/choose-philadelphia-seo-company",
        label: "12 questions to ask before you hire an SEO company",
      },
    ],
  },
  aboutTitle: ["Marketing Built", "Around How Philly", "Actually Searches."],
  aboutPhoto: {
    src: "/images/philadelphia/phila-digital/philadelphia-digital-marketing-agency-office.webp",
    alt: "Philadelphia digital marketing performance dashboard with the city skyline",
    // 4:3 image in a wide box: keep the title text at the top in view.
    position: "50% 0%",
  },
  aboutCard: {
    kicker: "Neighborhood by neighborhood",
    title: "Philly and the suburbs",
    points: [
      "Center City, Old City and University City",
      "Fishtown, Northern Liberties and Kensington",
      "South Philly, Manayunk and the Northeast",
      "Main Line, Delco, Bucks and South Jersey",
    ],
    foot: "Philadelphia and the Delaware Valley",
  },
  pillars: ["#a21caf", "#cffafe", "#fce7f3", "#1e1b4b"],
  features: {
    h2: "Where Philadelphia Customers Find You",
    lead: "Social, AI answers, neighborhood search and tracking that follows every lead to a booked job.",
    items: [
      {
        label: "Social media",
        title: "Social Media, Month by Month",
        body: "Each month starts with a short plan: what to post, which offer to push and what to film. You send photos and clips from your phone. We edit, write and publish them, answer comments, then report which posts led to messages, calls and visits.",
        points: [
          {
            t: "A monthly calendar",
            d: "Posts and stories planned ahead.",
          },
          {
            t: "Short-form video",
            d: "Your footage cut for Reels and TikTok.",
          },
          { t: "Retargeting", d: "Ads for people who already engaged." },
          {
            t: "Inbox watched",
            d: "Comments and DMs answered quickly.",
          },
        ],
        href: "#de-contact",
        link: "Ask about social media",
        ui: "social",
      },
      {
        label: "AI search",
        title: "AI Search Optimization for Philadelphia Businesses",
        body: (
          <>
            More people now ask ChatGPT, Gemini or Google&apos;s AI which
            company to call. This work, also called{" "}
            <Link href="/services/generative-engine-optimization">
              generative engine optimization (GEO)
            </Link>{" "}
            or answer engine optimization (AEO), gives those tools clear facts
            to repeat: what you do, which neighborhoods you serve and what
            customers say about you.
          </>
        ),
        points: [
          {
            t: "Answer-first pages",
            d: "Each service explained in the first lines.",
          },
          {
            t: "Matching details",
            d: "The same facts on your site, profile and listings.",
          },
          { t: "Fresh reviews", d: "Recent proof that AI tools can read." },
          {
            t: "Monthly tests",
            d: "Your buyers' questions, asked again each month.",
          },
        ],
        href: "/services/ai-seo-services",
        link: "See our AI SEO services",
        ui: "phl-ai",
      },
      {
        label: "Neighborhoods",
        title: "Marketing Aimed at Your Best Neighborhoods",
        body: "A customer in Fishtown and one in Northeast Philly search differently. We find where your best jobs come from, then point pages, ads and profile updates at those areas first.",
        points: [
          {
            t: "Area pages",
            d: "Built where you have real work to show.",
          },
          {
            t: "Weighted ads",
            d: "More budget where your best jobs are.",
          },
          {
            t: "Local reviews",
            d: "Every customer asked, in their own words.",
          },
          { t: "Leads by area", d: "See which neighborhoods send work." },
        ],
        href: "/services/local-seo-for-home-services",
        link: "Local SEO for contractors",
        ui: "hoods",
      },
      {
        label: "Tracking",
        title: "Proof of What Turns Into Jobs",
        body: "Every call, form and message is traced to the search, ad or post that started it. You see which channels bring booked jobs, and budget follows them each month.",
        points: [
          { t: "Call tracking", d: "Every call tagged with its source." },
          { t: "Forms and chat", d: "Every inquiry counted." },
          { t: "Booked-job matching", d: "Leads tied to real jobs." },
          { t: "Monthly rebalance", d: "Budget moved to what works." },
        ],
        href: "#de-contact",
        link: "Get a free marketing audit",
        ui: "funnel",
      },
    ],
  },
  platforms: {
    h2: "Social Channels Where Philly Customers Spend Time",
    lead: "You don't need every app. We pick the two or three that suit your trade, such as Instagram for food and shops or LinkedIn for professional firms, and keep each one active with posts that lead people to book.",
    left: hubLeft,
    right: hubRight,
    leftLabel: "Social and video",
    rightLabel: "Community, professional and news",
    centerIcon: <FiUsers aria-hidden="true" />,
    centerTitle: "Your brand",
    centerSub: "one voice everywhere",
  },
  pricing: {
    title: "Digital Marketing Plans for Philadelphia",
    lead: "Plans for Philly businesses, from local visibility to full SEO, ads and social, at one fixed monthly price.",
    compareTitle: "Philly Plans Side by Side",
    compareLead: "Every deliverable at a glance.",
    addOnsTitle: "Add-Ons for Philly Businesses",
    addOnsLead:
      "More neighborhoods, pages or campaigns whenever you need them.",
    customTitle: "More than one Philly location?",
    customText:
      "We will build a single plan that covers each of your locations.",
  },
  phone: "social",
  phoneImage: {
    src: "/images/philadelphia/phila-digital/philadelphia-digital-marketing-strategy.webp",
    alt: "",
  },
  darkUi: "channels",
  scoreStyle: "delta",
  noGrow: true,
  reviewsTitle: "Reviews From Business Owners",
  contact: {
    before: "Ready to Grow",
    after: "Across Philadelphia?",
    lead: `Tell us your services and the neighborhoods you serve. We will send a free audit of your search, ads and social, plus a fixed-price plan.`,
  },
  stepLinks: [
    "#de-contact",
    "/services/philadelphia/sem",
    "/services/philadelphia/ppc",
    "#de-contact",
  ],
};

function Page() {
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(philaDigitalFaqJsonLd),
        }}
      />
      <DelawareLanding data={data} extras={extras} />
    </>
  );
}

export default Page;
