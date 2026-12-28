/*
 * REDESIGN DRAFT (22 Oct 2026) of /services/delaware/seo, in the Dallas–Fort Worth
 * layout (src/components/rd/delaware/DelawareLanding.tsx). Copy re-optimized
 * on 24 Oct 2026 (docs/content-optimization-brief.md): fresh wording, no text
 * shared with the live page or the sibling drafts, verified numbers only.
 * Noindex; canonical and schema URLs point at the live page so the file can
 * replace it as-is.
 *
 * DELAWARE SEO — the #1 content gap in the Aug 2026 SEO plan. Primary keyword
 * "seo company delaware"; every top-5 competitor ranks an exact-match
 * Delaware-SEO URL.
 *
 * 16 Dec 2026 (location pages audit, Phase 1; owner's go-ahead): title leads
 * with "Delaware SEO Company" (page at 15–20 for delaware seo / seo company
 * delaware, KD 9–14); towns named per county in the about card; a "based in
 * Delaware?" FAQ answered without office claims; Delaware County, PA
 * searches pointed at the Philadelphia SEO page; honest image alt and no
 * "Delaware web design team". See research_notes/ and the owner's sheet.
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
  buildOfferCatalog,
  buildPlanOffers,
  SITE_URL,
} from "@/shared/seoSchemas";
import {
  FiBarChart2,
  FiFileText,
  FiLayout,
  FiLink2,
  FiMapPin,
  FiSearch,
  FiStar,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { FaMicrosoft } from "react-icons/fa";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { RiLineChartLine, RiSearchLine } from "react-icons/ri";
import {
  SiApple,
  SiGoogle,
  SiGooglemaps,
  SiHouzz,
  SiThumbtack,
  SiTripadvisor,
  SiYelp,
} from "react-icons/si";

const PAGE_PATH = "/services/delaware/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Delaware SEO Company | SEO Services in Delaware & Dover, DE",
  },
  description:
    "Delaware SEO company for Wilmington, Dover and Lewes: local SEO, Google Business Profile, technical SEO and content that help Delaware businesses rank higher.",
  keywords: [
    "seo company in delaware",
    "seo company delaware",
    "delaware seo company",
    "delaware seo",
    "seo delaware",
    "seo services delaware",
    "seo service company delaware",
    "seo company dover",
    "seo dover de",
    "seo expert delaware",
    "seo company wilmington delaware",
    "seo lewes de",
    "local seo delaware",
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
    title: "Delaware SEO Company | SEO Services in Delaware & Dover, DE",
    description:
      "SEO company for Delaware businesses in Dover, Wilmington and Lewes: local SEO, Google Business Profile, technical fixes and content. Free audit.",
    url: PAGE_PATH,
    type: "website",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Delaware SEO", url: PAGE_PATH },
]);

// NOTE: never add aggregateRating to a Service schema — GSC flags it.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Services in Delaware",
  serviceType: "Search Engine Optimization",
  url: `${SITE_URL}${PAGE_PATH}`,
  description:
    "Local SEO, Google Business Profile optimization, technical SEO and content for Delaware businesses, from a Delaware SEO company serving Wilmington, Newark, Dover and Sussex County.",
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Zonic Media",
    url: SITE_URL,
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
  areaServed: { "@type": "State", name: "Delaware" },
  audience: {
    "@type": "BusinessAudience",
    name: "Businesses across New Castle, Kent and Sussex County, Delaware",
  },
  offers: buildPlanOffers(PAGE_PATH),
  hasOfferCatalog: buildOfferCatalog("Delaware SEO Services", [
    "Google Business Profile Setup and Management",
    "Keyword and Competitor Research",
    "Technical and On-Page SEO",
    "Local Citations and Link Building",
    "Google Review Growth",
    "AI Search Optimization",
    "Monthly SEO Reporting",
  ]),
};

/* FAQ (24 Oct 2026): questions owners search before hiring an SEO company;
   answers lead with the answer, published plan prices only. */
const DelSeoFaqs = [
  {
    question: "How much do your Delaware SEO plans cost?",
    answer:
      "Our SEO plans are priced at $297, $950 and $1,500 a month, all month to month. The right one depends on how many locations you have and how hard your towns are to win; Wilmington terms usually take more work than Kent or Sussex. You get a recommendation and a fixed monthly price after a free audit.",
  },
  {
    question: "How long does local SEO take in Delaware?",
    answer:
      "Business Profile fixes usually show up in the Map Pack first. Organic rankings for tougher terms, such as Wilmington service keywords, take months of steady work. We set milestones in your audit and report against them every month, so you always know how far along you are and what comes next.",
  },
  {
    question: "Do you offer SEO in Dover, Wilmington and Lewes?",
    answer:
      "Yes. We cover the whole state: Wilmington, Newark and the rest of New Castle County; Dover, Smyrna, Milford and Kent County; and Lewes, Rehoboth Beach, Seaford, Millsboro and Sussex County. We also help Delaware businesses that sell into nearby Maryland and Pennsylvania. Searching for Delaware County, Pennsylvania? That is covered by our Philadelphia SEO service.",
  },
  {
    question: "What sets your SEO company apart from others in Delaware?",
    answer:
      "Three things. We plan SEO county by county, from Wilmington to the beach towns. We specialize in Google Business Profiles, with 1,500+ optimized and 900+ suspended profiles reinstated. And our reports focus on calls and booked work rather than keyword positions alone.",
  },
  {
    question: "What can a small SEO budget do in Delaware?",
    answer:
      "Affordable SEO works when it is narrow. Start with your Google Business Profile, steady honest reviews and the one or two service pages that earn the most. Leave blog posts, extra towns and link work until those are bringing calls. A small business outside the busiest towns can often begin this way.",
  },
  {
    question: "Should I hide my home address on Google?",
    answer:
      "Yes, if customers don't come to you. Google asks service-area businesses to remove the address and list the areas they serve instead. The profile can still appear on the map, but Google keeps using your real base to judge distance, so list only the places you actually travel to.",
  },
  {
    question: "Do you sell one-time SEO projects?",
    answer:
      "Yes. Technical cleanups, site migrations and suspended-profile rescues work well as fixed-scope projects. Ongoing ranking work, meaning content, links and reviews, runs monthly because search rewards steady effort. Our local SEO packages page lists what each plan covers.",
  },
  {
    question: "When should a Lewes or Rehoboth business start SEO for summer?",
    answer:
      "In winter. New pages and profile changes need time to settle before summer searches rise in Lewes, Rehoboth Beach and the rest of Sussex County. Aim to have services, photos and seasonal hours finished by early spring, then move back to year-round resident searches after Labor Day.",
  },
  {
    question: "Can an SEO company guarantee first-page rankings?",
    answer:
      "No honest one can. Google changes results daily and no agency controls them. What we guarantee is what we control: the work in your plan, full access to your accounts and a monthly report that shows your rankings, what moved and the work behind it.",
  },
  {
    question: "Do I need an SEO company based in Delaware?",
    answer:
      "No. What matters is a plan built around Delaware's towns and the way people here search. Zonic Media is registered in Delaware and works remotely. Our SEO is available to businesses in New Castle, Kent and Sussex County by phone, email and video, with no office visits needed.",
  },
  {
    question: "How do I pick the best SEO company in Delaware?",
    answer:
      "Look for three things: reviews you can check, reports built on calls and leads rather than rankings alone, and a plan written for your towns. We show our 5.0 Google rating openly and price every plan after a free audit.",
  },
];

const delSeoFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${SITE_URL}${PAGE_PATH}`,
  mainEntity: DelSeoFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/* ---------------------------------------------------------------------------
   CONTENT (24 Oct 2026 re-optimization). Live URL's ranking terms (Semrush
   US resource_organic, 24 Oct; UK place-name matches ignored): seo company
   dover #14 (320) · seo company in delaware #15 (480) · delaware seo company
   #24 (390) · seo company delaware #26 (480) · seo delaware #27 (320) ·
   delaware seo #37 (390) · seo company wilmington delaware #46 (170).
   22 Oct volumes: seo company delaware 590 (KD 16) · delaware seo 480 ·
   seo service company delaware 480 · seo services delaware 210 · seo expert
   delaware 170. phrase_these was out of API units on 24 Oct. "wilmington
   seo" belongs to the Wilmington page, so it is only linked from here.
--------------------------------------------------------------------------- */

const data: DelawareData = {
  hero: {
    // No kicker: the keyword leads the H1.
    eyebrow: "",
    h1Start: "SEO Company in Delaware",
    h1Highlight: "Built to Rank You on Google and Maps",
    sub: "Zonic Media is a Delaware SEO company. We use local SEO, technical fixes, content and Google Business Profile work to lift you in search and Maps, so customers in Wilmington, Dover and Lewes find you first.",
    media: {
      src: "/images/geo/delaware-seo/delaware-seo-strategy.webp",
      alt: "Delaware business owner reviewing local SEO rankings with a strategist",
    },
    floatA: { strong: "Delaware SEO", text: "statewide" },
    floatB: { strong: "5.0 on Google", text: "from client reviews" },
    stats: [
      {
        icon: <FiTrendingUp aria-hidden="true" />,
        num: "Page 1",
        label: "Rankings for the searches your buyers use",
      },
      // Not shown: the template's Google rating card takes this slot.
      {
        icon: <FiStar aria-hidden="true" />,
        num: "5.0",
        label: "Our rating on Google",
      },
      {
        icon: <FiMapPin aria-hidden="true" />,
        num: "Top 3",
        label: "Map Pack target, town by town",
      },
      {
        icon: <MdOutlineVerifiedUser aria-hidden="true" />,
        num: "Found",
        label: "Before competitors in local searches",
      },
    ],
    proof: "",
    cta: "Start With a Free SEO Audit",
  },
  about: {
    eyebrow: "Local SEO for Delaware",
    h2Start: "Delaware SEO Planned",
    h2Highlight: "Around Each County.",
    leads: [
      <>
        Searches change from one end of the state to the other.{" "}
        <Link
          href="/services/wilmington/digital-marketing"
          className="phl-inline-link"
        >
          Wilmington
        </Link>{" "}
        buyers compare city and suburban firms, Kent County runs on service-area
        searches around Dover, and Sussex demand rises and falls with beach
        season. Your SEO plan should follow those patterns.
      </>,
      <>
        Google looks for local proof: Delaware reviews, Delaware citations and
        pages for the towns you serve. Need ads and social as well? Our{" "}
        <Link
          href="/services/delaware/digital-marketing"
          className="phl-inline-link"
        >
          Delaware digital marketing
        </Link>{" "}
        plans add them.
      </>,
    ],
    checks: [],
    collageA: {
      src: "/images/geo/delaware-seo/delaware-main-street-storefront.webp",
      alt: "Independent storefront on a tree-lined Delaware main street",
    },
    collageB: {
      src: "/images/geo/delaware-seo/delaware-local-rankings-dashboard.webp",
      alt: "Local search map rankings and visibility dashboard on a laptop",
    },
    badgeText: "Delaware SEO Company • Zonic Media •",
  },
  services: {
    eyebrow: "",
    h2: "SEO Services in Delaware That Win Local Searches",
    lead: "Everything that lifts a Delaware business in Google search and Maps, delivered in one monthly plan with a report written in plain English.",
    cards: [
      {
        tone: "blue",
        icon: <MdOutlineVerifiedUser aria-hidden="true" />,
        title: "Business Profile Setup and Care",
        desc: "Your profile decides your Map Pack position. We complete every field, choose the right categories and keep posts, photos and Q&A current.",
        points: [
          "Primary and extra categories",
          "Weekly posts and fresh photos",
          "Fast help if it's suspended",
        ],
        href: "/local-seo-google-business-optimization",
        link: "Profile optimization service",
      },
      {
        tone: "gold",
        icon: <FiSearch aria-hidden="true" />,
        title: "Keyword and Competitor Mapping",
        desc: "We find what Delaware customers type in each town, see who holds those results today and plan how you overtake them.",
        points: [
          "Search terms by town",
          "Competitor gaps in your county",
          "One target keyword per page",
        ],
        href: "#de-contact",
        link: "Ask for a keyword review",
      },
      {
        tone: "blue",
        icon: <FiLayout aria-hidden="true" />,
        title: "Technical and On-Page Fixes",
        desc: "Fast, crawlable pages with sharp titles, clear headings and schema, so Google understands each service and town you cover.",
        points: [
          "Titles, headings and links",
          "Mobile speed and Core Web Vitals",
          "Schema on service pages",
        ],
        href: "/services/delaware/web-design",
        link: "Need a new site? Web design",
      },
      {
        tone: "gold",
        icon: <FiLink2 aria-hidden="true" />,
        title: "Local Citations and Links",
        desc: "The same name, address and phone on every directory Google checks, plus mentions from real Delaware sites.",
        points: [
          "Duplicate listings removed",
          "Map and directory listings claimed",
          "Chamber and local press links",
        ],
        href: "/services/seo-services",
        link: "Our SEO services",
      },
      {
        tone: "blue",
        icon: <FiStar aria-hidden="true" />,
        title: "Steady Google Review Growth",
        desc: "A steady flow of genuine reviews from Delaware customers, plus replies that show the next buyer you care.",
        points: [
          "Requests after every job",
          "Replies in your voice",
          "Review count tracked monthly",
        ],
        href: "#de-contact",
        link: "Ask about review growth",
      },
      {
        tone: "gold",
        icon: <RiLineChartLine aria-hidden="true" />,
        title: "Clear Monthly SEO Reports",
        desc: "Rankings by town, calls, direction requests and form fills each month, plus the next steps, in plain English.",
        points: [
          "Rank tracking by town",
          "Calls and forms from search",
          "Next steps agreed in writing",
        ],
        href: "/services/local-seo-packages",
        link: "Compare local SEO packages",
      },
    ],
  },
  band: {
    eyebrow: "",
    h2: "What a Delaware SEO Expert Does Differently",
    leads: [
      <>
        Many SEO plans treat Delaware as one market. A careful SEO expert or
        consultant treats Lewes and Wilmington as separate jobs, with their own
        searches, rivals and season, and builds on honest reviews instead of
        bought links.
      </>,
      <>
        All work stays in-house. Want calls while rankings build? We pair SEO
        with{" "}
        <Link href="/services/delaware/ppc" className="phl-inline-link">
          Delaware PPC management
        </Link>
        , and if your listing is ever suspended, our{" "}
        <Link
          href="/services/gbp-reinstatement-service"
          className="phl-inline-link"
        >
          Business Profile reinstatement
        </Link>{" "}
        team restores it.
      </>,
    ],
    cta: "Check My Delaware Rankings",
    console: {
      title: "Local Visibility Dashboard",
      tag: "Example view",
      metrics: [
        { strong: "Top 3", label: "Map Pack goal" },
        { strong: "Weekly", label: "Profile updates" },
        { strong: "Monthly", label: "Call report" },
      ],
      barsLabel: "Ranking signal strength",
      bars: [
        { label: "Map pack visibility", val: 84, tone: "blue" },
        { label: "Profile completeness", val: 95, tone: "gold" },
        { label: "Citation accuracy", val: 92, tone: "blue" },
        { label: "Review velocity", val: 74, tone: "gold" },
      ],
      pills: [
        { icon: "pin", text: "Dover · top 3" },
        { icon: "pin", text: "Lewes · top 3" },
        { icon: "star", text: "5.0 on Google" },
      ],
    },
  },
  process: {
    eyebrow: "",
    h2: "Our Path From Audit to the Map Pack",
    steps: [
      {
        tag: "Week 1",
        title: "Free Ranking and Profile Audit",
        desc: "We check your rankings, Business Profile, website and top local competitors, then send a ranked list of fixes that's yours to keep.",
      },
      {
        tag: "Weeks 2–4",
        title: "Groundwork: Profile, Listings, Pages",
        desc: "County keyword map, full profile build-out, listing cleanup and on-page fixes, so each later month builds on firm footing.",
      },
      {
        tag: "Every month",
        title: "Monthly Authority Building",
        desc: "Fresh content, local links, reviews and profile activity every month: the signals that push your listing higher on Maps and keep it there.",
        chips: ["New local pages", "More reviews", "Profile posts"],
      },
      {
        tag: "Ongoing",
        title: "Report, Then Widen Your Reach",
        desc: "A monthly report on calls and direction requests, then new services and towns once your main terms are secure.",
        chips: ["Monthly call report", "More towns", "More services"],
      },
    ],
    visualTitle: "Example 90-day signal check",
    visualBars: [
      { label: "Profile strength", val: 88 },
      { label: "Citation accuracy", val: 90 },
      { label: "Review velocity", val: 70 },
    ],
    ctaPrimary: "Start With a Free SEO Audit",
  },
  // Kept for the type; the white band shows the feature rows instead.
  results: {
    eyebrow: "",
    h2: "",
    cards: [],
  },
  // Profile-phone stats: goals and growth cues, no invented results.
  showcase: {
    image: {
      src: "/images/geo/delaware-seo/delaware-main-street-businesses.webp",
      alt: "Local shops and customers along a Delaware commercial main street",
    },
    floats: [
      { num: "Top 3", label: "Map Pack target in each town" },
      { num: "↑ Calls", label: "From your Business Profile" },
      { num: "↑ Visits", label: "Direction requests to your door" },
    ],
  },
  compare: {
    h2: "How to Compare SEO Companies in Delaware",
    lead: "Here is what changes when your SEO plan is built around Delaware's counties.",
    themTitle: "The Rate-Card Agency",
    themSub: "Why many 'Delaware' campaigns stall",
    them: [
      "A generic plan copied from other states",
      "One campaign stretched over three counties",
      "Reports with impressions and no calls",
      "Bulk links and duplicate listings",
      "Year-long contracts before any leads",
    ],
    usTitle: "Zonic Media's Delaware SEO",
    usSub: "Planned by county, reported in calls",
    us: [
      "A registered Delaware company",
      "County-level plans, Wilmington to the beaches",
      "Reports on calls, directions and forms",
      "Hand-built citations and local links",
      "Month to month, earned by results",
    ],
    scoreTitle: "Sample Visibility Scorecard",
    scoreSub: "Illustrative audit scores, before and after",
    scoreRows: [
      { label: "Profile strength", before: 30, after: 90 },
      { label: "Citation accuracy", before: 45, after: 92 },
      { label: "Review velocity", before: 25, after: 74 },
      { label: "Map pack visibility", before: 20, after: 84 },
    ],
  },
  why: {
    h2: "An SEO Company in Delaware That Shows Its Work",
    lead: "Rankings follow the work. You get the plan, the work itself and full visibility into both.",
    cards: [
      {
        icon: <RiSearchLine aria-hidden="true" />,
        title: "Local Search Is Our Specialty",
        desc: "We focus on Maps, local search and the calls they bring, for businesses across Delaware.",
      },
      {
        icon: <FiZap aria-hidden="true" />,
        title: "Published Plans, No Lock-In",
        desc: (
          <>
            Month-to-month plans, no percentage-of-spend fees and no 12-month
            commitment. Compare our{" "}
            <Link
              href="/services/local-seo-packages"
              className="phl-inline-link"
            >
              local SEO packages
            </Link>
            .
          </>
        ),
      },
      {
        icon: <FiBarChart2 aria-hidden="true" />,
        title: "Every Change on the Record",
        desc: "Every account is yours, every change shows up in your report, and you hear about any drop from us first.",
      },
    ],
    banner: {
      eyebrow: "",
      h3: "Get a Clear Plan to Climb Delaware Search Results",
      p: "We compare your profile, listings, reviews and rankings with the top businesses in your county and map the quickest route into the top three. Free, and the plan is yours to keep.",
      checks: [
        "Map Pack plan by town",
        "Profile fixes to make",
        "Listing gaps found",
        "Review growth plan",
      ],
      cta: "Send Me My SEO Plan",
      audit: {
        title: "Local Visibility Score",
        tag: "Example",
        score: "64",
        grade: "Needs work",
        gradeDesc: "A sample of the score your free audit includes",
        rows: [
          { label: "Business Profile", flag: "Fields missing" },
          { label: "Citations", flag: "Mismatches found" },
          { label: "Reviews", flag: "Behind the top 3" },
        ],
      },
    },
  },
  marquee: [],
  // Hidden on this page: the platform hub takes the hub slot; its chips
  // feed the hero card.
  engine: {
    eyebrow: "",
    h2: "Six Ranking Signals Worked Every Month",
    lead: (
      <>
        Rankings come from several signals working together, and our{" "}
        <Link href="/services/google-ads" className="phl-inline-link">
          Google Ads management
        </Link>{" "}
        brings calls while they build.
      </>
    ),
    coreStrong: "Your Delaware listing",
    coreSub: "Top three · every town you serve",
    coreCta: "Start With a Free SEO Audit",
    nodes: [
      {
        icon: <MdOutlineVerifiedUser aria-hidden="true" />,
        title: "Business Profile",
        outcome: "Trusted by Google",
        tone: "blue",
        left: "50%",
        top: "7%",
      },
      {
        icon: <FiSearch aria-hidden="true" />,
        title: "Keyword Research",
        outcome: "Right targets",
        tone: "gold",
        left: "82%",
        top: "28.5%",
      },
      {
        icon: <FiLink2 aria-hidden="true" />,
        title: "Citations",
        outcome: "Matching details",
        tone: "blue",
        left: "82%",
        top: "71.5%",
      },
      {
        icon: <FiStar aria-hidden="true" />,
        title: "Review Growth",
        outcome: "Picked first",
        tone: "gold",
        left: "50%",
        top: "93%",
      },
      {
        icon: <FiFileText aria-hidden="true" />,
        title: "Local Pages",
        outcome: "Ranks per town",
        tone: "blue",
        left: "18%",
        top: "71.5%",
      },
      {
        icon: <RiLineChartLine aria-hidden="true" />,
        title: "Tracking",
        outcome: "Monthly proof",
        tone: "gold",
        left: "18%",
        top: "28.5%",
      },
    ],
    chipsLabel: "Industries we rank in Delaware",
    chips: [
      "Contractors",
      "Dentists & Clinics",
      "Law Offices",
      "Restaurants",
      "Auto Shops",
      "Salons & Spas",
      "Real Estate",
      "Retail Stores",
    ],
  },
  faqs: {
    eyebrow: "",
    h2: "What Delaware Owners Ask About SEO",
    lead: "Plans, timelines and what actually lifts rankings here.",
    cta: "Ask About Your Town",
    items: DelSeoFaqs,
  },
  // Hidden on this page (owner removed the "grow further" block on the
  // marketing draft); its links now sit in the about copy and service cards.
  grow: {
    eyebrow: "",
    h2: "",
    lead: null,
    cards: [],
  },
  form: {
    eyebrow: "",
    h2: "Request a Delaware SEO Audit",
    lead: "Tell us about your business and we'll send a visibility audit and a fixed monthly quote for your county.",
    formType: "delaware-seo",
    badge: "Free SEO Audit",
    title: "Your Delaware SEO audit",
    subtitle:
      "Tell us where you want to rank. We'll show where you stand today and what it takes to reach the top three in your county.",
    submitText: "Send My Free Audit",
    messageLabel: "Which towns do you want to rank in?",
    messagePlaceholder: "Your services, target towns and current website",
    defaultServices: ["Local SEO"],
  },
  relatedCurrent: PAGE_PATH,
};

const hubLeft: HubApp[] = [
  { icon: SiGoogle, name: "Google Business Profile", tone: "google" },
  { icon: SiGooglemaps, name: "Google Maps", tone: "maps" },
  { icon: SiApple, name: "Apple Business Connect", tone: "apple" },
  { icon: FaMicrosoft, name: "Bing Places", tone: "bing" },
];
const hubRight: HubApp[] = [
  { icon: SiYelp, name: "Yelp", tone: "yelp" },
  { icon: SiHouzz, name: "Houzz", tone: "houzz" },
  { icon: SiThumbtack, name: "Thumbtack", tone: "thumbtack" },
  { icon: SiTripadvisor, name: "Tripadvisor", tone: "tripadvisor" },
];

const extras: DelawareExtras = {
  kind: "seo",
  guides: [
    {
      id: "towns",
      at: "services",
      layout: "cards",
      h2: "SEO for Dover, Kent County and the Beach Towns",
      lead: (
        <>
          Can one Google Business Profile cover all of Delaware? You can list up
          to{" "}
          <a href="https://support.google.com/business/answer/9157481?hl=en">
            20 service areas
          </a>
          , but Google also ranks by distance, so a Dover profile rarely leads
          the map in Wilmington or Lewes. Use one honest profile for your real
          base, then measure each town separately.
        </>
      ),
      cards: [
        {
          title: "Dover and Kent County",
          body: "Dover sits mid-state, so many businesses here drive both north and south. Get the profile, reviews and main service page right for Dover first. Add Smyrna, Camden or Milford when you have jobs there to show.",
          href: "/blog/delaware-seo-best-practices-2026",
          link: "Delaware ranking guide",
        },
        {
          title: "Lewes and Rehoboth Beach",
          body: "Summer brings visitors and winter leaves residents, and they search for different things. Finish seasonal pages, hours and photos before spring, and keep a separate page for the work locals need all year.",
          href: "/blog/coastal-delaware-seo",
          link: "Beach town SEO guide",
        },
        {
          title: "Inland Sussex County",
          body: "Georgetown, Seaford and Millsboro customers live here year-round. Leave the beach wording out and write plain service pages for what they need in any month, with photos from jobs in those towns.",
        },
      ],
    },
    {
      id: "contractors",
      at: "faq",
      layout: "list",
      h2: "SEO for Delaware Contractors",
      lead: (
        <>
          Homeowners compare plumbers, roofers, HVAC companies and remodelers
          before they call. Our{" "}
          <Link href="/services/seo-for-contractors">contractor SEO work</Link>{" "}
          puts the answers they look for on the page and on your Google profile.
        </>
      ),
      more: [
        <>
          Delaware requires businesses doing construction work to{" "}
          <a href="https://onestop.delaware.gov/Operate_Contractors">
            register with the state
          </a>
          . Showing that registration on your site gives homeowners something
          they can check. Confirm with the state or your lawyer what applies to
          your trade.
        </>,
      ],
      listTitle: "What we set up for a contractor",
      points: [
        "A page for each trade service you want more of",
        "Service areas that match where your crews really go",
        "Your home address hidden if customers don't visit it",
        "Registration details beside the quote form",
        "Photos of finished jobs, with the town and the type of work",
      ],
    },
    {
      id: "ai-seo",
      at: "band",
      layout: "cards",
      h2: "AI SEO for Delaware Businesses",
      lead: (
        <>
          Some customers now read an AI answer before they see a list of
          websites. Good SEO is still the base, and our{" "}
          <Link href="/services/ai-seo-services">AI SEO services</Link> build on
          it. No SEO company can guarantee a mention.
        </>
      ),
      cards: [
        {
          title: "Google AI Overviews",
          body: "These answers draw on pages Google already has in its search results. We put a short, complete answer at the top of your service pages, so there is something clear to quote.",
        },
        {
          title: "ChatGPT and Gemini",
          body: "They compare what different sites say about you. We match your business details across your website, profile and directories, and fix old addresses and phone numbers first.",
        },
        {
          title: "How we check it",
          body: "Each month we ask the questions a Delaware customer would ask and note which businesses are named. Your next pages and fixes come from the gaps.",
        },
      ],
    },
  ],
  reading: {
    title: "More on Delaware SEO",
    items: [
      {
        href: "/blog/coastal-delaware-seo",
        label: "Beach town SEO: Lewes, Rehoboth and Long Neck",
      },
      {
        href: "/blog/delaware-seo-best-practices-2026",
        label: "Delaware SEO best practices: a local ranking guide",
      },
    ],
  },
  pricing: {
    title: "SEO Plans and Pricing for Delaware",
    lead: "Month-to-month SEO plans for Delaware businesses, from Business Profile basics to multi-location growth.",
    compareTitle: "SEO Plans, Line by Line",
    compareLead: "Ranking work, reports and support for each plan.",
    addOnsTitle: "Add More Towns or Technical Work",
    addOnsLead:
      "Extra landing pages, locations and technical fixes, added when you need them.",
    customTitle: "Need rankings in several counties?",
    customText:
      "We'll scope a plan around each town and location you want to win.",
  },
  // Owner's photo (22 Oct); crop keeps the wall sign in frame.
  aboutPhoto: {
    src: "/images/delaware/delaware-digital-marketing-team.webp",
    // Honest alt (16 Dec 2026): no "Delaware team" or "in the office".
    alt: "Zonic Media team reviewing search rankings and organic traffic results",
    position: "50% 18%",
  },
  // Own pillar colours (owner: a different set on every page).
  pillars: ["#c2410c", "#dbeafe", "#fef3c7", "#14532d"],
  scoreStyle: "columns",
  // "Found everywhere" hub design with this page's content: the directories
  // Google cross-checks.
  platforms: {
    h2: "Accurate Listings on Every Directory Google Reads",
    lead: "Before Google trusts your profile, it compares your details across maps, directories and review sites. We claim and match each listing, giving your Delaware rankings a solid base.",
    left: hubLeft,
    right: hubRight,
    leftLabel: "Maps and search",
    rightLabel: "Directories and reviews",
    centerIcon: <FiLink2 aria-hidden="true" />,
    centerTitle: "Your listing",
    centerSub: "identical on every directory",
  },
  aboutTitle: ["Delaware SEO", "Planned Around", "Each County."],
  aboutCard: {
    kicker: "SEO for every Delaware county",
    title: "A plan for each county",
    points: [
      "New Castle: Wilmington, Newark, Middletown and Bear",
      "Kent: Dover, Smyrna, Camden and Milford",
      "Sussex: Lewes, Rehoboth Beach, Georgetown and Seaford",
      "Reports on calls, not just rankings",
    ],
    foot: "New Castle, Kent and Sussex County",
  },
  features: {
    h2: "How Our Delaware SEO Company Earns Rankings",
    lead: (
      <>
        Keywords, technical health and local trust signals: the three parts of
        every ranking we build. For contractors, see our{" "}
        <Link href="/services/local-seo-for-home-services">
          home service SEO program
        </Link>
        .
      </>
    ),
    items: [
      {
        label: "Keywords & content",
        title: "Target the Searches Buyers Make",
        body: "The wrong keywords waste months. We choose the terms Delaware customers use when they're ready to hire, then give each main service its own page so Google can match you to those searches.",
        points: [
          {
            t: "Ready-to-hire terms",
            d: "Searches made right before someone calls.",
          },
          { t: "Service pages", d: "A page per service, written to rank." },
          {
            t: "Town pages",
            d: "Added where you have finished work to show.",
          },
          { t: "Monthly tracking", d: "Each target term checked every month." },
        ],
        href: "/services/seo-services",
        link: "See our SEO services",
        ui: "keywords",
      },
      {
        label: "Technical SEO",
        title: "Technical SEO That Clears the Way",
        body: "Slow pages, broken links and missing schema hold good businesses back. We fix the technical side first, so pages load fast on phones and Google reads exactly what you offer.",
        points: [
          { t: "Faster pages", d: "Core Web Vitals met on mobile." },
          { t: "Tidy structure", d: "Clear URLs and internal linking." },
          { t: "Schema markup", d: "Business, service and FAQ data." },
          { t: "Error fixes", d: "Broken links and redirect chains repaired." },
        ],
        href: "/services/delaware/web-design",
        link: "Delaware web design",
        ui: "crawl",
      },
      {
        label: "Citations & reviews",
        title: "Local Signals Google Trusts",
        body: "Google favors businesses whose details match everywhere and whose reviews keep coming. We clean up your listings across the web and keep genuine Delaware reviews flowing in.",
        points: [
          { t: "Matching NAP", d: "Identical details on major directories." },
          { t: "Duplicates gone", d: "Old and incorrect listings cleaned up." },
          { t: "Local mentions", d: "Links from Delaware sites and groups." },
          { t: "Review flow", d: "Requests and replies handled for you." },
        ],
        href: "/local-seo-google-business-optimization",
        link: "Google Business Profile optimization",
        ui: "citations",
      },
    ],
  },
  contact: {
    before: "Ready to Rank",
    after: "Higher Across Delaware?",
    lead: "Send us your business name and target towns. We'll audit your rankings, profile, listings and reviews for free and quote one fixed monthly price.",
  },
  stepLinks: [
    "#de-contact",
    "/local-seo-google-business-optimization",
    "/services/local-seo-packages",
    "#de-contact",
  ],
  noGrow: true,
  // No service named in the heading (owner, 22 Oct).
  reviewsTitle: "Straight From Our Clients",
  // The storefront photo reads as a Business Profile cover on the phone;
  // the wide street photo fills the about box.
  phoneImage: {
    src: "/images/geo/delaware-seo/delaware-main-street-storefront.webp",
    alt: "",
  },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(delSeoFaqJsonLd) }}
      />
      <DelawareLanding data={data} extras={extras} />
    </>
  );
}

export default Page;
