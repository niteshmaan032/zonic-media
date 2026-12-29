import type { Rich } from "@/components/rd/industry/types";

/* Local SEO for home services — redesign draft copy (re-optimized 24 Oct
   2026, docs/content-optimization-brief.md "Special care").

   The draft started as a verbatim copy of the live page (the site's top page
   for clicks and impressions). The copy is now fresh, research-led wording
   (Semrush US resource_organic / phrase_these / phrase_questions, 24 Oct):
   - the exact phrases the live URL ranks for stay in the title, the H1 and
     the H2s / FAQ questions that carry them ("local seo for home service
     businesses / companies", "seo services for home service companies",
     "home service seo agency", "home services seo company", "seo experts for
     home services", "organic search for home service businesses", "home
     improvement seo services");
   - every internal link is kept (anchor text rewritten), the FAQ count stays
     at 11 and the FAQPage JSON-LD is built from HS_FAQS;
   - verified numbers only (1,500+ GBPs optimized, 900+ reinstated, 5.0
     Google rating, 20+ industries, 0% ad-spend markup, the $297 / $950 /
     $1,500 plans, month to month). No budgets, no invented results, no other
     company named.

   Optimized 1 Dec 2026 (owner: the page sits around position 46; research
   in research_notes/Local SEO home services page Dec 2026/):
   - GSC (US, 3 months): the "46" is an average pulled down by unrelated
     queries (Delaware, UK towns, interior design). The real terms sit at
     18–33 and have improved since the 26 Oct redesign: home services seo
     54 → 32, home services seo company 30 → 23.
   - Semrush US (1 Dec): home services seo 2,400 (KD 36) · home service seo
     1,600 · local seo for contractors 1,600 · seo for home services 1,000
     · local seo for home services 880 · home improvement seo 590 (KD 11)
     · home improvement seo services 480 · seo for home service
     contractors 390 (KD 15) · franchise phrases about 1,000 in total.
   - Google's top 10 is mostly guides. The pages that win add a plain
     definition, 6–9 deliverables (technical, citations/NAP, links,
     tracking), a process, buyer guidance and current Google facts.
   - 29 Dec 2026: three FAQs (town pages, measuring, stopping), the DIY
     answer links the blog guide; longer answers live in ./guides.tsx.
   - Added: DEFINE, three service cards, HS_PROCESS, FRANCHISE, RED_FLAGS
     and four FAQs. The LSA answer now says Google Verified and the move
     into Google Ads. */

export type FaqAnswer = string | Rich;

/** FAQ answer as plain text (FAQPage JSON-LD). */
export const faqText = (a: FaqAnswer) =>
  typeof a === "string"
    ? a
    : a.map((p) => (typeof p === "string" ? p : p.label)).join("");

export const HS_FAQS: { question: string; answer: FaqAnswer }[] = [
  {
    question: "How does local SEO for home service businesses work?",
    answer:
      "It makes your business easy for Google to trust and show nearby. We optimize your Google Business Profile, build service and town pages, earn reviews and citations, fix technical issues and keep your details consistent, lifting you in Maps, search and AI answers.",
  },
  {
    question: "Why is SEO important for home service contractors?",
    answer:
      "Homeowners with a leak or a dead furnace search first and call fast. Ranking in the Map Pack and the top results puts you in front of them at that moment, bringing in calls and estimate requests without paying per lead.",
  },
  {
    question:
      "Is SEO still worth it for home service businesses now that Google shows AI answers?",
    answer:
      "Yes. Searches for a plumber or roofer nearby still bring up the Map Pack, and AI Overviews, AI Mode and ChatGPT build their answers from the same Business Profiles, reviews and websites that local SEO improves. Google's Ask Maps can now even find home repair appointments and call local businesses for people. SEO is changing, not going away: being easy to find and trust now wins both.",
  },
  {
    question: "How soon do local SEO results show up?",
    answer:
      "Profile and on-page fixes often show movement in two to three months. Stronger Map Pack spots and steady lead growth usually take four to six, depending on how crowded your trade and towns are.",
  },
  {
    question:
      "Can local SEO get my business into Google AI Overviews and ChatGPT?",
    answer:
      "It gives you the best chance. Google AI Overviews, AI Mode and ChatGPT lean on the same signals as Google Maps: a full profile, steady reviews, consistent listings and clear service pages, plus the structured data we add.",
  },
  {
    question: "Which trades benefit most from local SEO for contractors?",
    answer:
      "Any trade that works at the customer's property: plumbers, HVAC and electrical contractors, roofers, remodelers, landscapers, pest control and cleaning crews. We serve 20+ industries; pick yours in the trade list above.",
  },
  {
    question:
      "Do you offer home improvement SEO for remodelers and contractors?",
    answer:
      "Yes. Home improvement SEO for remodelers, flooring, window and door, painting and general contractors is a core part of our work. Homeowners compare past projects before they call, so we build project and town pages with real photos, reviews that name the job and a profile that shows your best work.",
  },
  {
    question: "What do your home services SEO services include?",
    answer:
      "Google Business Profile optimization, local keyword research, service and town pages, on-page and technical SEO, citation cleanup, review generation, local links, schema, call and form tracking and a monthly report. Higher plans add Search ads and Local Services Ads setup.",
  },
  {
    question: "Can I do local SEO myself, or should I hire an agency?",
    answer: [
      "You can handle the basics: complete your Google Business Profile, add job photos, ask every customer for a review and reply to each one. Our ",
      {
        href: "/blog/local-seo-for-home-services",
        label: "contractor's guide",
      },
      " walks you through it. An agency earns its fee on the harder parts: service and town pages, technical fixes, citation cleanup, links and tracking which searches turn into booked jobs.",
    ],
  },
  {
    question: "Do I need a separate page for every town I serve?",
    answer:
      "No. Make one only for a town where you can show real work: jobs, photos, reviews or details a neighbor would recognize. Google can treat copies with the town name swapped as doorway pages. List the other towns on one clear service-area page.",
  },
  {
    question: "How will I know if SEO is bringing in booked jobs?",
    answer:
      "We track calls and forms that start on Google, and you tell us which became jobs. Rank alone can mislead, because it changes with where the searcher stands. Watch calls, estimate requests and booked work from the towns you want.",
  },
  {
    question: "What happens to my rankings if I stop paying for SEO?",
    answer:
      "They don't vanish overnight. Your pages, profile and reviews stay in place and can keep bringing calls. Rankings tend to slip over time as nearby companies add reviews and pages, so keep asking for reviews and keep your details current.",
  },
  {
    question: "How does Google Business Profile optimization help contractors?",
    answer:
      "It is the listing people see in the Map Pack, where many local calls start. We set your categories, services and service area, add job photos, post updates and answer reviews so it ranks and converts.",
  },
  {
    question: "Should we use local SEO, Local Services Ads or Google Ads?",
    answer: [
      "Often a mix. ",
      {
        href: "/services/local-service-ads-agency",
        label: "Local Services Ads",
      },
      " now carry the Google Verified badge and are moving into Google Ads. Like paid search, they bring calls fast but stop when spending stops. Local SEO takes longer, then keeps working with no cost per click. We manage ads with 0% ad-spend markup.",
    ],
  },
  {
    question: "What does home services SEO cost with Zonic Media?",
    answer:
      "We publish three plans: $297, $950 or $1,500 per month, billed month to month. The right one depends on how many services, towns and locations you want to rank, and a free audit shows which fits.",
  },
  {
    question: "Can you guarantee a top 3 spot on Google Maps?",
    answer:
      "No one honestly can. Google says there is no way to request or pay for a better local ranking. What we promise is the work that moves rankings, a rank scan across your towns every month and plans that run month to month, so we keep earning your business.",
  },
  {
    question: "What makes Zonic Media SEO experts for home services?",
    answer:
      "Local growth for service businesses is our core work. We have optimized 1,500+ Google Business Profiles, reinstated 900+ suspended ones and hold a 5.0 Google rating from owners who judge us on calls and booked jobs.",
  },
  {
    question:
      "How does local SEO for home service companies differ from storefront SEO?",
    answer:
      "Customers don't visit you; you go to them. Google weighs your declared service area, the towns your site and profile name, and distance from your verified address, which it asks service-area businesses to hide. So we build town pages and town-named reviews and track rank across your territory.",
  },
];

/** "Why it matters" cards (the banner card with the second H2 sits between
    the third and fourth). */
export const ESSENTIAL_CARDS = [
  {
    title: "More Calls From Ready-to-Hire Homeowners",
    desc: "When a pipe bursts or the AC quits, people call the first trusted name they see. We make that name yours.",
  },
  {
    title: "Higher Spots in Every Town You Serve",
    desc: "We lift your rank across the whole service area, not just around your office, so you appear ahead of nearby crews.",
  },
  {
    title: "Searches That Turn Into Booked Jobs",
    desc: "Clear service pages, one-tap calling and strong reviews turn a quick search into an estimate request or a booked visit.",
  },
  {
    title: "A Lead Flow You Don't Have to Rent",
    desc: "Rankings keep working after the month ends, so you lean less on referrals, ad spend and shared lead sites.",
  },
];

/** "Why contractors hire us" accordion. */
export const WHY_ITEMS = [
  {
    title: "01. Homeowners Hire From the First Few Names",
    content:
      "Someone with a leak or a dead furnace rarely scrolls. They call one of the first names Google shows, and the job is booked before your phone rings.",
  },
  {
    title: "02. A Top 3 Spot on Google Maps",
    content:
      "The Map Pack sits above the regular results for near-me searches. We work on what moves you into it: categories, services, reviews, photos and town relevance.",
  },
  {
    title: "03. Steady Work Beyond Referrals",
    content:
      "Referrals arrive in waves. Local SEO adds a steady stream of service calls and estimate requests, so slow weeks are easier to fill.",
  },
  {
    title: "04. Reviews and Photos That Earn Trust",
    content:
      "Homeowners compare ratings, recent reviews and job photos before they call. We help you earn reviews that name the service and the town.",
  },
  {
    title: "05. Less Spend on Ads and Lead Sites",
    content:
      "Paid clicks and shared leads stop the day the budget does. Organic rankings keep the calls coming, so ads become a choice, not a lifeline.",
  },
  {
    title: "06. A Place in AI Answers",
    content:
      "Google AI Overviews, AI Mode and ChatGPT now suggest local pros by name, drawing on the same profiles, reviews and service pages that win Maps.",
  },
];

/** "What is home services SEO" block (1 Dec 2026): the definition, Google's
    three local factors (support.google.com/business/answer/7091 says
    "relevance, distance, and popularity"; its definition of the third is
    "how well-known a business is") and local vs regular SEO. */
export const DEFINE = {
  title: "What Is Home Services SEO?",
  answer:
    "Home services SEO is the work that gets plumbers, HVAC companies, roofers and other trades found when nearby homeowners search. It puts your business in the Google Map Pack, the regular results and AI answers by improving your Google Business Profile, service and town pages, reviews, citations and the technical setup Google reads.",
  factorsLead: "Google says local results rest mainly on three things:",
  factorsSource: "https://support.google.com/business/answer/7091?hl=en",
  factors: [
    {
      title: "Relevance",
      body: "How well your profile and pages match the job someone searched for.",
    },
    {
      title: "Distance",
      body: "How far you are from the searcher, and the towns your profile says you serve.",
    },
    {
      title: "Popularity",
      body: "How well known you are: reviews, mentions, links and local reputation.",
    },
  ],
  vs: "Local SEO vs regular SEO: Regular SEO competes for clicks across the country. Local SEO competes town by town for calls, through your profile, service area and reviews.",
};

/** Service cards (the "Talk to SEO experts" banner runs under them). Eight
    since 1 Dec 2026: technical, citations/NAP and links were the
    deliverables the top-ranking pages list and this page lacked. */
export const PRO_CARDS = [
  {
    title: "Keyword Targeting by Service and Town",
    desc: "We match the jobs you want most to the words homeowners type, like water heater repair near me, then build pages around them.",
  },
  {
    title: "Websites That Turn Visits Into Calls",
    desc: "Fast mobile pages, tap-to-call buttons, proof of your work and short forms that turn visitors into calls.",
  },
  {
    title: "Google Business Profile Tuning for the Map Pack",
    desc: "Categories, services, photos, posts, review replies and citations kept in sync, so your profile climbs in each town.",
  },
  {
    title: "Service-Area Pages and Job Content",
    desc: "A page for each core service and town, plus answers to the questions homeowners ask, written to rank and to win the call.",
  },
  {
    title: "Technical SEO and Mobile Speed",
    desc: "Fast mobile pages, clean crawling and indexing, healthy Core Web Vitals and LocalBusiness and Service schema, so Google can read every job and town you cover.",
  },
  {
    title: "Citations and NAP Consistency",
    desc: "Your business name, phone and service area kept identical on Google, Apple Business Connect, Bing Places, Yelp and trade directories, so every listing backs up the others.",
  },
  {
    title: "Local Links and Mentions",
    desc: "Off-page SEO that earns links and mentions from suppliers, trade associations, sponsorships and local news, the trust signals that lift you above nearby crews.",
  },
  {
    title: "Visibility in AI Overviews, AI Mode and ChatGPT",
    desc: "We structure your site, schema and reviews so Google AI Overviews, AI Mode, ChatGPT and Gemini know what you do, where, and why to recommend you.",
  },
];

/** "Month one to month three" (1 Dec 2026): the order of work. Each step's
    ticks turn green in turn (de-dot-1…4). */
export const HS_PROCESS = {
  title: "Month One to Month Three of Your Home Service SEO",
  lead: "The same order of work for every trade, so you always know what happens next and when to expect it.",
  steps: [
    {
      tag: "Month 1",
      title: "Audit and Tracking",
      body: "We scan your rank across every town you serve, fix the profile issues holding you back and set up call and form tracking.",
      tasks: ["Map Pack rank scan", "Profile fixes", "Call and form tracking"],
    },
    {
      tag: "Month 2",
      title: "Pages and Listings",
      body: "Service and town pages go live, on-page and technical fixes ship, and your citations get cleaned up across the web.",
      tasks: ["Service pages", "Town pages", "Citation cleanup"],
    },
    {
      tag: "Month 3",
      title: "Reviews and Authority",
      body: "A review routine starts after every job, local links begin to build, and you get your first report on calls and booked jobs.",
      tasks: ["Review requests", "Local links", "First job report"],
    },
    {
      tag: "Every month",
      title: "Grow What Books",
      body: "New pages, posts and links go toward the jobs and towns that book best, with rank, calls and jobs reported each month.",
      tasks: ["New content", "Rank tracking", "Monthly report"],
    },
  ],
};

/** Franchise and multi-location block (1 Dec 2026): "seo for home service
    franchises" 210, "local seo for home service franchises" 170, "local seo
    marketing for home service franchises" 170, franchisor and franchisee
    phrases; the site had no impressions for any of them. */
export const FRANCHISE = {
  title: "SEO for Home Service Franchises and Multi-Location Companies",
  lead: "Franchisors need one brand that ranks everywhere, and every franchisee needs calls from its own territory. Our local SEO for home service franchises gives each location its own page, profile and review routine.",
  points: [
    {
      title: "A page and profile per territory",
      body: "Location pages with real local detail, each tied to its own verified Google Business Profile.",
    },
    {
      title: "Brand rules, local proof",
      body: "Shared templates for brand and schema, with local reviews, photos and jobs for every territory.",
    },
    {
      title: "No territory overlap",
      body: "Service areas and keywords mapped so your locations never compete with each other.",
    },
    {
      title: "Reports by location",
      body: "Rank, calls and booked jobs for each franchisee, plus one roll-up for the franchisor.",
    },
  ],
  cta: "Plan My Multi-Location SEO",
};

/** Red flags (1 Dec 2026): shortcuts that get profiles suspended or sites
    buried, from Google's Business Profile guidelines and spam policies, and
    the GBP reinstatement work (900+ profiles). */
export const RED_FLAGS = {
  title: "Shortcuts That Get Home Service Profiles Buried or Suspended",
  lead: [
    "We've ",
    {
      href: "/services/gbp-reinstatement-service",
      label: "reinstated 900+ suspended Google Business Profiles",
    },
    ", and most were hurt by the same few shortcuts. Avoid them, whoever runs your SEO.",
  ] as Rich,
  items: [
    {
      title: "Keywords stuffed into your name",
      body: "Adding a service or town to your business name breaks Google's guidelines and invites a suspension.",
    },
    {
      title: "Virtual offices and PO boxes",
      body: "A borrowed address to rank in a new town is one of the most common reasons profiles get suspended.",
    },
    {
      title: "Bought, fake or gated reviews",
      body: "Paying for reviews or asking only happy customers breaks Google's review policies.",
    },
    {
      title: "Cloned town pages",
      body: "Dozens of near-identical city pages read as doorway pages and rank nowhere.",
    },
    {
      title: "Bought links and spam directories",
      body: "Link schemes can pull down the whole site, not just the page they point to.",
    },
    {
      title: "A guaranteed Map Pack spot",
      body: "Google says no one can pay for a better local ranking, so a guarantee is a warning sign.",
    },
  ],
};

/** Industry groups: every live link kept, anchor text rewritten. */
export const INDUSTRY_GROUPS: {
  title: string;
  links: [string, string][];
}[] = [
  {
    title: "Home Improvement SEO Services",
    links: [
      [
        "Bathroom remodeler SEO",
        "/services/industry/local-seo-for-bathroom-remodelers",
      ],
      [
        "Kitchen remodeler SEO",
        "/services/industry/local-seo-for-kitchen-remodelers",
      ],
      [
        "General contractor SEO",
        "/services/industry/local-seo-for-general-contractors",
      ],
      [
        "Flooring company SEO",
        "/services/industry/local-seo-for-flooring-companies",
      ],
      [
        "Window and door company SEO",
        "/services/industry/local-seo-for-window-and-door-companies",
      ],
      [
        "Painting contractor SEO",
        "/services/industry/local-seo-for-painting-contractors",
      ],
    ],
  },
  {
    title: "Repair, Install & Emergency Trades",
    links: [
      ["Electrician SEO", "/services/industry/local-seo-for-electricians"],
      ["Plumber SEO", "/services/industry/seo-services-for-plumber"],
      ["HVAC SEO", "/services/industry/local-seo-services-for-hvac"],
      [
        "Garage door company SEO",
        "/services/industry/local-seo-for-garage-door-companies",
      ],
      [
        "Roofing company SEO",
        "/services/industry/local-seo-for-roofing-companies",
      ],
      [
        "Appliance repair SEO",
        "/services/industry/local-seo-for-appliance-repair",
      ],
      ["Towing company SEO", "/services/industry/seo-services-for-car-towing"],
    ],
  },
  {
    title: "Outdoor, Cleaning & Specialty Crews",
    links: [
      [
        "Landscaping company SEO",
        "/services/industry/local-seo-for-landscaping-companies",
      ],
      ["Pest control SEO", "/services/industry/seo-services-for-pest-control"],
      [
        "Pool service SEO",
        "/services/industry/local-seo-for-pool-service-companies",
      ],
      [
        "Gutter company SEO",
        "/services/industry/local-seo-for-gutter-companies",
      ],
      [
        "Tree service SEO",
        "/services/industry/local-seo-for-tree-service-companies",
      ],
      ["Solar company SEO", "/services/industry/local-seo-for-solar-companies"],
      [
        "Commercial cleaning SEO",
        "/services/industry/local-seo-for-commercial-cleaning",
      ],
      [
        "Residential cleaning SEO",
        "/services/industry/local-seo-services-for-residential-cleaning",
      ],
    ],
  },
  {
    title: "Health, Legal & Real Estate Practices",
    links: [
      [
        "Chiropractor SEO",
        "/services/industry/chiropractor-local-seo-services",
      ],
      ["Dental SEO", "/services/industry/dental-seo-services"],
      ["Pediatric practice SEO", "/services/industry/pediatricians"],
      ["Law firm SEO", "/services/industry/local-seo-for-law-firms"],
      ["Real estate SEO", "/services/industry/real-estate-seo-services"],
    ],
  },
];

/** "Why Zonic Media" reasons (each one syncs with a panel on the left). */
export const CHOOSE_CARDS = [
  {
    title: "We Know How Homeowners Search",
    desc: "Emergency, seasonal and planned jobs get searched in different ways. We target each one, from burst pipe plumber to kitchen remodel estimate.",
  },
  {
    title: "Calls and Jobs, Not Vanity Metrics",
    desc: "We track calls, form leads and estimate requests, then report Map Pack rank and booked jobs beside them. Impressions and follower counts don't pay your crew.",
  },
  {
    title: "Plain Monthly Reports",
    desc: "Each month you see what we did, what moved and what comes next. Plans run month to month, so we keep earning your business.",
  },
  {
    title: "A System Built to Keep Growing",
    desc: "Reviews, pages and citations stack up over time, so each month builds on the last instead of starting from zero.",
  },
];

/** Trades in the scrolling strip under the hero. */
export const MARQUEE = [
  "Plumbers",
  "HVAC Contractors",
  "Roofers",
  "Electricians",
  "Garage Door Pros",
  "Landscapers",
  "Pest Control",
  "Pool Service",
  "Tree Care",
  "Gutter Installers",
  "Solar Installers",
  "Painters",
  "Flooring Installers",
  "Window & Door Installers",
  "Kitchen Remodelers",
  "Bathroom Remodelers",
  "General Contractors",
  "Appliance Repair",
];
