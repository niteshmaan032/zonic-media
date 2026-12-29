import Link from "next/link";
import type { GuideBlock, ReadingLinks } from "@/components/rd/dfw-kit/guide";

/* Answer sections for /services/local-seo-for-home-services (29 Dec 2026).
   They cover what the page never said: how the work changes with the kind
   of job sold, which channel fits (SEO, ads or lead sites), and how a home
   service company gets named in AI answers. The contractors page, the AI
   SEO page and the LSA page each keep their own subject. */

export const HS_JOBS: GuideBlock = {
  id: "hs-jobs",
  layout: "table",
  h2: "SEO for Emergency, Planned and Repeat Jobs",
  lead: "A burst pipe and a new kitchen are not found the same way. Tell us which jobs you want more of, and the first months go where those customers look.",
  head: [
    "Kind of job",
    "Trades",
    "How homeowners choose",
    "What we work on first",
  ],
  rows: [
    [
      "Emergency repair",
      "Plumbing, heating and cooling, electrical, garage doors",
      "They call one of the first open businesses they trust, usually from a phone",
      "Your Business Profile, opening hours that match when you answer, and repair pages with a tap-to-call button",
    ],
    [
      "Planned project",
      "Remodeling, roofing, windows, flooring, painting",
      "They compare several companies over days or weeks",
      "Project pages with real photos, reviews that describe the work, and answers about cost, timing and permits",
    ],
    [
      "Repeat service",
      "House cleaning, lawn care, pest control, pool care",
      "They want someone reliable they can keep",
      "Pages for each plan, recent reviews and the neighborhoods already on your route",
    ],
    [
      "Seasonal work",
      "AC tune-ups, furnace checks, gutters, spring yard work",
      "Many people search in the same few weeks",
      "Pages published well before the season, with profile services and photos updated to match",
    ],
  ],
};

export const HS_CHANNELS: GuideBlock = {
  id: "hs-channels",
  layout: "table",
  h2: "Home Services SEO, Paid Ads or Lead Sites?",
  lead: "Each one can fill your schedule. They differ in what you pay for and what is left when you stop paying.",
  head: ["Channel", "What you pay for", "How soon it works", "When you stop"],
  rows: [
    [
      "Local SEO",
      "Work on your own profile, website and reviews",
      "Months, and longer in crowded towns",
      "The pages and reviews stay yours, though rankings slip as others keep improving",
    ],
    [
      <Link key="ads" href="/services/google-ads">
        Google Ads management
      </Link>,
      "Clicks on the searches you choose",
      "Soon after launch, then better as you learn which searches book",
      "The ads and their calls stop",
    ],
    [
      <Link key="lsa" href="/services/local-service-ads-agency">
        Local Services Ads
      </Link>,
      "Leads, if your trade and area are eligible",
      "Once Google has verified your business",
      "The leads stop, but reviews on your Google profile remain",
    ],
    [
      "Lead sites",
      "Leads that may go to other companies too",
      "Soon after you join",
      "Everything stops, and the page that ranked belongs to the lead site",
    ],
  ],
};

export const HS_AI: GuideBlock = {
  id: "hs-ai",
  layout: "list",
  h2: "Will ChatGPT and Google AI Recommend Your Home Service Company?",
  lead: "They can name only a business they can find and check. That means clear service pages, a complete Google profile, matching details on other sites and reviews that say what you did and where.",
  more: [
    <>
      Good local SEO covers that groundwork. To see which companies AI names in
      your towns and work on being one of them, add{" "}
      <Link href="/services/ai-seo-services">AI SEO services</Link> or our{" "}
      <Link href="/services/generative-engine-optimization">GEO program</Link>.
      You can also claim your{" "}
      <Link href="/services/chatgpt-business-profile">
        business profile in ChatGPT
      </Link>
      .
    </>,
    "Nobody can promise a mention, and answers change from day to day, so both programs keep asking the same questions over time.",
  ],
  listTitle: "What homeowners ask, and what should answer",
  points: [
    "“Who can fix a water heater near me today?” Your services, hours and service area",
    "“What does it cost to replace a furnace?” A page that explains what changes the price",
    "“Is this roofer licensed?” License and insurance details in plain text",
    "“Who is good with older homes?” Project pages and reviews that mention them",
    "“Which remodelers work in my town?” Real jobs shown on your town page",
  ],
};

export const HS_READING: ReadingLinks = {
  title: "More help for home service businesses",
  items: [
    {
      href: "/blog/local-seo-for-home-services",
      label: "Do it yourself: the contractor's guide to local SEO",
    },
    {
      href: "/services/seo-for-contractors",
      label: "SEO services for contractors",
    },
    {
      href: "/local-seo-google-business-optimization",
      label: "Google Business Profile optimization",
    },
    {
      href: "/services/web-design",
      label: "Website design for small businesses",
    },
    {
      href: "/blog/google-maps-ranking-factors-2026",
      label: "What moves your rank on Google Maps",
    },
    {
      href: "/blog/how-to-set-up-a-service-area-business-profile-that-wont-get-suspended",
      label: "Setting up a service-area Business Profile",
    },
  ],
};
