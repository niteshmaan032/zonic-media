/*
 * DELAWARE PPC — new page (16 Dec 2026) in the Delaware silo, under the hub
 * /services/delaware/digital-marketing. Built on the location template
 * shared with the Delaware, Philadelphia, NYC and Florida pages
 * (src/components/rd/delaware/DelawareLanding.tsx) with this page's own UI
 * (dePpcUi.tsx, registered in flCities.tsx).
 *
 * Keywords (Semrush US, 16 Dec 2026): delaware ppc agency 50 (KD 12) · ppc
 * management delaware 40 (KD 3) · pay per click advertising delaware 20 ·
 * google ads management delaware 10 · google ads delaware 10 · delaware
 * ppc 10 · ppc agency wilmington 110 (mostly Wilmington, NC). Before this
 * page, Google showed the Delaware digital marketing page for "delaware ppc
 * agency" (position 16) and the Philadelphia PPC page for "ppc management
 * delaware" (position 17); both now link here with PPC anchors.
 *
 * Delaware-only angles: three counties and three border states (targeting
 * and exclusions), town names shared with bigger places elsewhere (Newark,
 * Dover, Wilmington, Delaware County, PA) and the Sussex beach season.
 * Research found that directories hold the head terms and that no ranking
 * Delaware page covers Google's 2025–26 changes (Google Verified, Local
 * Services Ads moving into Google Ads, AI Max, call-only ads ending in
 * February 2027), so the FAQ does. Facts used, all from official sources:
 * Census 2025 population, 9–35 miles wide (delaware.gov), no sales tax
 * (Division of Revenue), Rehoboth Beach's year-round population, and
 * Google's own rules for agencies (separate account, cost data, no
 * guaranteed position).
 * Delaware County, PA searches are pointed at the Philadelphia PPC page.
 * No fee for Google Ads is stated anywhere (owner rule): plans live in the
 * pricing section; Google bills ad spend directly with a 0% markup. No
 * office claims: the Dover address is a registered address only.
 * Research: research_notes/Delaware PPC page Dec 2026/.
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
import { FaMicrosoft } from "react-icons/fa";
import {
  FiBarChart2,
  FiCalendar,
  FiCrosshair,
  FiFileText,
  FiFilter,
  FiKey,
  FiLayout,
  FiMessageSquare,
  FiMonitor,
  FiPercent,
  FiPhone,
  FiPhoneCall,
  FiSearch,
  FiShield,
  FiStar,
  FiTarget,
} from "react-icons/fi";
import { SiGoogle, SiGoogleads, SiGooglemaps, SiMeta } from "react-icons/si";

const PAGE_PATH = "/services/delaware/ppc";

const TITLE = "Delaware PPC Agency | PPC Management & Google Ads in DE";

const DESCRIPTION =
  "Delaware PPC agency for Google Ads and pay-per-click management: campaigns for New Castle, Kent and Sussex counties, call tracking and a free ads audit.";

const PHOTO = {
  src: "/images/delaware/delaware-campaign-dashboard.webp",
  alt: "Paid search campaign report with click and lead charts on a laptop",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "delaware ppc agency",
    "ppc management delaware",
    "pay per click advertising delaware",
    "google ads management delaware",
    "google ads delaware",
    "delaware ppc",
    "ppc advertising delaware",
    "ppc agency wilmington de",
    "local services ads delaware",
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    images: [{ url: PHOTO.src, width: 1448, height: 1086, alt: PHOTO.alt }],
    title: TITLE,
    description:
      "Google Ads, call ads and Local Services Ads for Delaware, with a campaign for each county and filters for searches about other states.",
    url: PAGE_PATH,
    type: "website",
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  {
    name: "Delaware Digital Marketing",
    url: "/services/delaware/digital-marketing",
  },
  { name: "Delaware PPC Agency", url: PAGE_PATH },
]);

// NOTE: never add aggregateRating to a Service schema — GSC flags it.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "PPC Management in Delaware",
  alternateName: [
    "Google Ads Management in Delaware",
    "Pay-Per-Click Advertising in Delaware",
  ],
  serviceType: "Pay-Per-Click Advertising Management",
  url: `${SITE_URL}${PAGE_PATH}`,
  description: DESCRIPTION,
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Zonic Media",
    url: SITE_URL,
    telephone: "+1-302-726-9736",
  },
  areaServed: { "@type": "State", name: "Delaware" },
  audience: {
    "@type": "BusinessAudience",
    name: "Delaware businesses advertising on Google",
  },
  offers: buildPlanOffers(PAGE_PATH),
  hasOfferCatalog: buildOfferCatalog("Delaware PPC Services", [
    "Google Search Ads Management",
    "Local Services Ads Management",
    "Click-to-Call Search Ads",
    "PPC Landing Pages",
    "Microsoft Bing Ads",
    "Call and Lead Tracking",
  ]),
};

const DePpcFaqs = [
  {
    question: "What does PPC management cost in Delaware?",
    answer:
      "There are two parts. Our management sits inside the monthly plans in the pricing section above, with no long contract. Your clicks are paid to Google from your own card, with a 0% markup from us. Google sets no minimum: you choose a daily budget, and spend can reach twice that on a busy day but never passes your monthly limit.",
  },
  {
    question: "When will a new Delaware campaign start bringing calls?",
    answer:
      "Google usually reviews new ads within a day or two, so calls can start that same week. Google’s learning period lasts up to seven days, and it advises judging results over at least two weeks. Expect one to three months of tuning while we cut wasted searches. Local Services Ads start later, after Google Verified screening.",
  },
  {
    question: "Is Delaware too small a market for PPC?",
    answer:
      "No. About 1.06 million people live in Delaware’s three counties (Census estimate, 2025), the beach towns fill up every summer, and the lack of sales tax brings shoppers in from Pennsylvania and Maryland. A small market rewards tight targeting, so your budget goes further when ads reach only the towns you serve.",
  },
  {
    question: "Can my ads show only in the Delaware counties I serve?",
    answer:
      "Yes. We target by county, ZIP code or a radius around your base, and set Google to show ads to people who are in those places, not people who have only shown interest in them. If your crews cross into Pennsylvania, Maryland or New Jersey, we add those towns on purpose.",
  },
  {
    question: "Why do Delaware ads get clicks meant for other states?",
    answer:
      "Several Delaware town names belong to bigger places too, such as Newark, New Jersey, Dover, New Hampshire and Wilmington, North Carolina, and “Delaware” also matches Delaware County, Pennsylvania. Broad keywords can pick up those searches, so we read your search terms each week and add the other states to a negative keyword list.",
  },
  {
    question: "Do you run PPC for Delaware County, Pennsylvania?",
    answer:
      "Yes. Delaware County, PA (Delco) is part of the Philadelphia suburbs, so its campaigns are planned with the Main Line and the rest of the region. See our Philadelphia PPC agency page for that service.",
  },
  {
    question: "Should I run Local Services Ads or Google Search ads?",
    answer:
      "Many Delaware trades run both. Local Services Ads charge per lead and show the Google Verified badge above other results. Search ads charge per click and reach the services Local Services Ads don’t cover. We start with the one that suits your trade and add the other once tracking is in place.",
  },
  {
    question: "How should beach businesses in Sussex County plan their ads?",
    answer:
      "Plan the season in early spring. We raise budgets and switch to summer ad copy before Memorial Day, run the fullest schedules on summer weekends and ease spend after Labor Day. Many beach homes belong to people who live in the Philadelphia, Baltimore or Washington areas, so for work booked ahead, ads can reach them there.",
  },
  {
    question: "What changed in Google Ads in 2025 and 2026?",
    answer:
      "Four changes matter most. Google Verified replaced the Google Guaranteed badge in late 2025. Local Services Ads are moving into Google Ads as pay-per-lead Performance Max campaigns, in phases from August 2026. Search campaigns with campaign-level broad match or automatically created assets were upgraded to AI Max from September 2026. And call-only ads stop running in February 2027, replaced by search ads with call buttons.",
  },
  {
    question: "Will I own my Google Ads account and data?",
    answer:
      "Yes. Google’s guidance says an agency must set up a separate account for each advertiser, so yours is in your business’s name with our team added as a manager. You can always see your cost, clicks and impressions, and if you ever leave, the campaigns and conversion history stay with you.",
  },
  {
    question: "Can a PPC agency guarantee the top ad spot?",
    answer:
      "No, and Google says so itself: no one can guarantee a specific ad position, because every search runs a fresh auction. What we can promise is the work that wins more of those auctions: relevant ads, matching landing pages, tight targeting and weekly clean-up of search terms.",
  },
  {
    question: "Do I need a PPC agency based in Delaware?",
    answer:
      "No. Results come from search data, tight targeting and weekly testing, not a local storefront. Zonic Media is registered in Delaware and our team works remotely. PPC management is available to businesses in New Castle, Kent and Sussex County by phone, email, video calls and a shared report.",
  },
];

const dePpcFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `${SITE_URL}${PAGE_PATH}`,
  mainEntity: DePpcFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/* ---------------------------------------------------------------- content */

// The about box shows PHOTO (extras.aboutPhoto); the collage slots aren't
// shown on this layout.
const NO_PHOTO = { src: "", alt: "" };

const hubLeft: HubApp[] = [
  { icon: SiGoogle, name: "Google Search", tone: "google" },
  { icon: SiGooglemaps, name: "Google Maps", tone: "maps" },
  { icon: FaMicrosoft, name: "Microsoft Bing", tone: "bing" },
  { icon: SiMeta, name: "Facebook and Instagram", tone: "meta" },
];
const hubRight: HubApp[] = [
  { icon: FiPhone, name: "Phone calls", tone: "calls" },
  { icon: FiMessageSquare, name: "Text messages", tone: "texts" },
  { icon: FiFileText, name: "Quote forms", tone: "forms" },
  { icon: FiCalendar, name: "Booked visits", tone: "calendly" },
];

const data: DelawareData = {
  hero: {
    eyebrow: "",
    h1Start: "Delaware PPC Agency",
    h1Highlight: "for Google Ads Management",
    sub: "Zonic Media manages pay-per-click advertising for Delaware businesses. We build Google Ads campaigns for New Castle, Kent and Sussex counties, filter out searches for other states’ Newarks and Dovers, and trace every call to the keyword behind it.",
    media: { src: "", alt: "" },
    floatA: { strong: "", text: "" },
    floatB: { strong: "", text: "" },
    // How we work, not prices or client results (owner rules, 24 Oct and
    // 19 Nov 2026): a set no other location page uses.
    stats: [
      {
        icon: <FiFilter aria-hidden="true" />,
        num: "Weekly",
        label: "Search-term sweeps that cut wasted clicks",
      },
      // Not shown: the template's Google rating card takes this slot.
      {
        icon: <FiStar aria-hidden="true" />,
        num: "5.0",
        label: "Rated on Google",
      },
      {
        icon: <FiPhoneCall aria-hidden="true" />,
        num: "Calls",
        label: "Traced to the keyword and county behind them",
      },
      {
        icon: <FiCrosshair aria-hidden="true" />,
        num: "3",
        label: "Delaware counties, each with its own campaign",
      },
    ],
    proof: "",
    cta: "Get My Free Google Ads Audit",
  },
  about: {
    eyebrow: "PPC management in Delaware",
    h2Start: "A Small State Needs",
    h2Highlight: "Tighter Ad Targeting.",
    leads: [
      <>
        Delaware is only 9 to 35 miles wide, so most towns sit minutes from
        Pennsylvania, Maryland or New Jersey. A statewide campaign easily pays
        for clicks from all three. We fence your ads to the ZIP codes you serve
        and write copy for each county.
      </>,
      <>
        Paid search works best beside organic search. Pair your ads with our{" "}
        <Link href="/services/delaware/seo" className="phl-inline-link">
          Delaware SEO company
        </Link>{" "}
        work, or see{" "}
        <Link href="/services/google-ads" className="phl-inline-link">
          Google Ads management
        </Link>{" "}
        if you advertise in more than one state.
      </>,
    ],
    checks: [],
    collageA: NO_PHOTO,
    collageB: NO_PHOTO,
    badgeText: "Delaware PPC Agency • Zonic Media •",
  },
  services: {
    eyebrow: "",
    h2: "PPC Management Services for Delaware Businesses",
    lead: "Google Ads management in Delaware for search, calls and Local Services Ads, with reports that show which county every lead came from.",
    cards: [
      {
        tone: "blue",
        icon: <FiSearch aria-hidden="true" />,
        title: "County-Targeted Google Search Ads",
        desc: "New Castle, Kent and Sussex buyers search differently, so each county gets its own campaign, keyword list and budget, with ads that mention the towns you cover.",
        points: [
          "One campaign per county",
          "Town names in the ad copy",
          "Border ZIPs in or out by choice",
        ],
        href: "/services/wilmington/digital-marketing",
        link: "Wilmington, DE digital marketing",
      },
      {
        tone: "gold",
        icon: <FiShield aria-hidden="true" />,
        title: "Local Services Ads With Google Verified",
        desc: "We prepare your license, insurance and background checks for the Google Verified badge, then run the pay-per-lead ads that sit above regular search ads.",
        points: [
          "Screening paperwork handled",
          "Leads answered and rated",
          "Job types matched to your work",
        ],
        // The LSA page (30 Nov 2026) owns Local Services Ads management.
        href: "/services/local-service-ads-agency",
        link: "Local Services Ads management",
      },
      {
        tone: "blue",
        icon: <FiPhoneCall aria-hidden="true" />,
        title: "Click-to-Call Ads for Service Trades",
        desc: "Google stops running call-only ads in February 2027, so we build search ads with call buttons instead, shown while your phones are answered.",
        points: [
          "Call buttons on search ads",
          "Schedules set to staffed hours",
          "Calls scored by Google’s AI",
        ],
        href: "/services/hvac-marketing-agency",
        link: "HVAC marketing agency",
      },
      {
        tone: "gold",
        icon: <FiLayout aria-hidden="true" />,
        title: "Landing Pages for Each Campaign",
        desc: "Fast pages that repeat the searcher’s words, name their town and keep your number in reach, so more of the clicks you pay for turn into calls.",
        points: [
          "One page per service",
          "Built for phones first",
          "Forms that reach you fast",
        ],
        href: "/services/delaware/web-design",
        link: "Delaware web design company",
      },
      {
        tone: "blue",
        icon: <FiMonitor aria-hidden="true" />,
        title: "Microsoft Bing Ads",
        desc: "Bing reaches people who search on work and home computers. We copy your best Google campaigns across, then tune bids and negatives for Bing’s own searchers.",
        points: [
          "Campaigns imported from Google",
          "Bing-only search terms checked",
          "Same tracking, one report",
        ],
        href: "/services/delaware/digital-marketing",
        link: "Delaware digital marketing agency",
      },
      {
        tone: "gold",
        icon: <FiBarChart2 aria-hidden="true" />,
        title: "Lead Tracking From Click to Booked Job",
        desc: "Each call, form and text is tagged with its keyword, ad and county. When a lead books, that sale goes back into Google Ads, so bids follow paying work.",
        points: [
          "Keyword behind each lead",
          "County split in every report",
          "Booked sales imported",
        ],
        href: "#de-contact",
        link: "Get a free ads audit",
      },
    ],
  },
  band: {
    eyebrow: "",
    h2: "See Which County Each Lead Comes From",
    leads: [
      <>
        Every lead is tagged with the county, campaign and search term that
        produced it. The monthly report puts calls, forms and booked jobs side
        by side, so budget moves to the places and services that pay.
      </>,
      <>
        Advertising in Delaware County, PA instead? Our{" "}
        <Link href="/services/philadelphia/ppc" className="phl-inline-link">
          Philadelphia PPC agency
        </Link>{" "}
        covers Delco, the Main Line and the rest of the suburbs.
      </>,
    ],
    cta: "Get My Free Tracking Review",
    // Sample board UI, not client data.
    console: {
      title: "Leads by county",
      tag: "Sample account",
      metrics: [
        { strong: "3", label: "County reports each month" },
        { strong: "7 days", label: "Between search-term reviews" },
        { strong: "0%", label: "Markup on ad spend" },
      ],
      barsLabel: "",
      bars: [],
      pills: [],
    },
  },
  process: {
    eyebrow: "",
    h2: "How We Build and Run Your Delaware Google Ads",
    steps: [
      {
        tag: "Week 1",
        title: "Check Every Account Setting",
        desc: "We review location options, conversion goals, automated changes and call reporting in your current account, or plan a new one, then list the fixes in order.",
      },
      {
        tag: "Weeks 2–3",
        title: "Match Keywords, Ads and Pages",
        desc: "Each county campaign gets ad groups where the keyword, the headline and the landing page say the same thing, which Google rewards with better ad quality.",
      },
      {
        tag: "Weekly",
        title: "Review Calls and Search Terms",
        desc: "We listen to sample calls, read the searches that triggered your ads and block the ones for jobs you don’t do or towns you don’t serve.",
        chips: ["Calls reviewed", "Negatives added", "Bids adjusted"],
      },
      {
        tag: "Monthly",
        title: "Report and Plan the Next Month",
        desc: "A short report shows calls, forms and booked jobs by county. Then we move budget for the season ahead, such as summer at the beaches.",
        chips: ["Leads by county", "Season plan", "Budget moves"],
      },
    ],
    visualTitle: "",
    visualBars: [],
    ctaPrimary: "Start My Delaware Ads Audit",
  },
  showcase: undefined,
  compare: {
    h2: "Self-Run Google Ads vs. a Delaware PPC Agency",
    lead: "Where small Delaware ad accounts tend to leak, and what changes once we manage them.",
    themTitle: "Self-Run Accounts",
    themSub: "Set up once, rarely revisited",
    them: [
      "One campaign for the whole state",
      "Ads shown in nearby states by default",
      "Clicks from other Newarks and Dovers",
      "Page views counted as conversions",
      "Same budget in July and January",
    ],
    usTitle: "Managed by Zonic Media",
    usSub: "Reviewed weekly, judged on booked jobs",
    us: [
      "A campaign for each county",
      "Border towns chosen, not defaulted",
      "Same-name towns blocked",
      "Calls and forms counted as leads",
      "Budgets moved with the seasons",
    ],
    scoreTitle: "Sample Delaware Ad Account Check",
    scoreSub: "Four basics our audit scores out of 10 (example)",
    scoreRows: [
      { label: "County targeting", before: 30, after: 90 },
      { label: "Negative keywords", before: 20, after: 90 },
      { label: "Lead tracking", before: 40, after: 100 },
      { label: "Message match", before: 30, after: 80 },
    ],
  },
  why: {
    h2: "Plain Terms for Delaware Advertisers",
    lead: "Your account, your data and reports measured in leads.",
    cards: [
      {
        icon: <FiKey aria-hidden="true" />,
        title: "The ad account is yours",
        desc: "Campaigns run in an account under your business name, so its history and data stay with you.",
      },
      {
        icon: <FiPercent aria-hidden="true" />,
        title: "Ad spend paid to Google",
        desc: "Google bills your card for clicks directly, and we add a 0% markup.",
      },
      {
        icon: <FiTarget aria-hidden="true" />,
        title: "Cost, clicks and leads each month",
        desc: "You see the cost, clicks and impressions Google requires agencies to share, plus calls, forms and booked jobs by county.",
      },
    ],
    banner: {
      eyebrow: "",
      h3: "Get a Free Delaware Google Ads Audit",
      p: "We review your settings, search terms, tracking and county targeting, then send a plan with the fixes in order. It’s free, and there’s no contract to sign.",
      checks: [
        "Wasted searches listed",
        "Border clicks checked",
        "Tracking gaps found",
        "Fixes ranked by impact",
      ],
      cta: "Claim My Free Ads Audit",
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
    chipsLabel: "Industries we advertise for in Delaware",
    chips: [
      "HVAC",
      "Plumbing",
      "Roofing",
      "Home Remodeling",
      "Law Firms",
      "Dental Practices",
      "Real Estate",
      "Beach Rentals",
    ],
  },
  marquee: [],
  results: { eyebrow: "", h2: "", cards: [] },
  grow: { eyebrow: "", h2: "", lead: null, cards: [] },
  faqs: {
    eyebrow: "",
    h2: "PPC Management in Delaware: Common Questions",
    lead: "Costs, timing, targeting, same-name towns, beach season, Google’s 2026 changes and who owns the account.",
    cta: "",
    items: DePpcFaqs,
  },
  form: {
    eyebrow: "",
    h2: "Get a Free PPC Audit for Your Delaware Business",
    lead: "Share your services and the towns you cover, and we’ll review your ads or plan a new account.",
    formType: "delaware-ppc",
    badge: "Free Audit",
    title: "Your Free Delaware Google Ads Review",
    subtitle: "About a minute to fill in, with no contract after.",
    submitText: "Send My Audit Request",
    messageLabel: "About your ads",
    messagePlaceholder:
      "Your services, the Delaware towns or counties you cover, and whether you run Google Ads today",
    defaultServices: ["Pay Per Click (PPC)"],
  },
  relatedCurrent: PAGE_PATH,
};

const extras: DelawareExtras = {
  kind: "de-ppc",
  aboutTitle: ["A Small State", "Needs Tighter", "Ad Targeting."],
  aboutPhoto: { ...PHOTO, position: "center" },
  aboutCard: {
    kicker: "Inside your ad account",
    title: "What we run each week",
    points: [
      "Campaigns for New Castle, Kent and Sussex",
      "Negative lists for same-name towns",
      "Call tracking on every ad",
      "Local Services Ads beside search ads",
    ],
    foot: "A remote team, working with you by phone, email and video",
  },
  // Delaware PPC palette: the state flag's colonial blue and buff, sage, deep teal.
  pillars: ["#1e4d8c", "#f3e6c4", "#e3f1ea", "#0f3d3e"],
  heroChips: {
    label: "Delaware towns we target",
    items: ["Wilmington", "Newark", "Dover", "Milford", "Rehoboth Beach"],
    more: true,
  },
  features: {
    h2: "Google Ads Set Up for Delaware’s Map",
    lead: (
      <>
        Three counties, three border states and a beach season. This is how we
        set up your account for each of them.
      </>
    ),
    items: [
      {
        label: "Targeting",
        title: "Campaigns for New Castle, Kent and Sussex Counties",
        body: "Each county gets its own campaign, budget and ad copy, so a Wilmington plumber and a Lewes roofer never share a keyword list. Nearby Pennsylvania, Maryland and New Jersey are added on purpose: where your crews go, or where tax-free shoppers come from.",
        points: [
          { t: "County campaigns", d: "Spend you can see by county." },
          { t: "Presence targeting", d: "People in the area, not browsers." },
          { t: "Border towns by choice", d: "Elkton in, Media out, or both." },
          { t: "Town names in ads", d: "Ads that read as local." },
        ],
        href: "/services/google-ads",
        link: "See Google Ads management",
        ui: "city-1",
      },
      {
        label: "Search terms",
        title: "Filters for the Other Newarks, Dovers and Wilmingtons",
        body: "Newark, Dover and Wilmington are also bigger places in New Jersey, New Hampshire and North Carolina, and “Delaware” matches Delaware County, PA. Each week we read your search terms and block the ones that name another state.",
        points: [
          { t: "Weekly term review", d: "Every search that cost a click." },
          { t: "Same-name negatives", d: "Other states kept out." },
          { t: "Job-seeker filters", d: "No clicks from job hunts." },
          { t: "DIY filters", d: "No clicks from how-to searches." },
        ],
        href: "/services/delaware/seo",
        link: "See our Delaware SEO company",
        ui: "city-2",
      },
      {
        label: "Seasons",
        title: "Budgets That Follow Delaware’s Beach Season",
        body: "Rehoboth Beach has about 1,300 year-round residents, yet summer weekends fill every beach town in Sussex County. We shift budget between counties as the season turns, and reach beach-home owners in nearby cities for work they book ahead.",
        points: [
          { t: "Spring ramp-up", d: "Ads ready before Memorial Day." },
          { t: "Summer weekends", d: "Schedules for the busiest days." },
          { t: "Fall wind-down", d: "Spend eased after Labor Day." },
          { t: "Monthly pacing", d: "No budget gone by mid-month." },
        ],
        href: "/services/delaware/digital-marketing",
        link: "See our Delaware digital marketing agency",
        ui: "city-3",
      },
    ],
  },
  platforms: {
    h2: "Your Ads on Google, Bing and Meta, With Every Lead in One Report",
    lead: "Search ads run on Google and Microsoft Bing, and Meta ads reach Delaware audiences on Facebook and Instagram. Calls, texts, forms and booked visits all land in the same monthly report.",
    left: hubLeft,
    right: hubRight,
    leftLabel: "Where your ads run",
    rightLabel: "How leads reach you",
    centerIcon: <SiGoogleads aria-hidden="true" />,
    centerTitle: "Your Delaware ad account",
    centerSub: "every lead traced to its ad",
  },
  pricing: {
    title: "PPC Management Plans for Delaware",
    compareTitle: "Delaware PPC Plans Side by Side",
    addOnsTitle: "Extra Campaigns, Counties and Landing Pages",
    customTitle: "Advertising across Delaware and nearby states?",
  },
  phone: "city",
  darkUi: "city",
  scoreStyle: "city",
  noGrow: true,
  reviewsTitle: "Reviews From Business Owners on Google",
  contact: {
    before: "Get More Calls From",
    after: "Delaware Searches",
    lead: "Tell us your services and the Delaware towns you cover. We’ll audit your Google Ads account, or map out a new one, at no cost.",
  },
  stepLinks: [
    "#de-contact",
    "/services/delaware/web-design",
    "#de-contact",
    "/services/delaware/digital-marketing",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dePpcFaqJsonLd) }}
      />
      <DelawareLanding data={data} extras={extras} />
    </>
  );
}

export default Page;
