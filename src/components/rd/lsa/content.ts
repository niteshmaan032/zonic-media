/* Local Service Ads (LSA) agency page copy (30 Nov 2026).

   Research (research_notes/LSA agency page/):
   - Semrush US, 30 Nov 2026: local service ads 40,500 · google local
     service ads 27,100 (KD 15) · local services ads 6,600 · lsa ads 1,900
     · local service ads management 320 (KD 17) · local service ads agency
     170 (KD 27) · google local service ads agency 170 (KD 33) · google
     local service ads management 140 · how to optimize google local
     service ads 170 · local service ads vs google ads 140 · what are
     local service ads 110 · google guaranteed 2,900 · google verified
     badge 210 · local service ads updates 140.
   - Google Trends (US): interest peaked in June 2026 and fell after
     Google's 20 Jul 2026 announcement that LSA is moving into Google Ads.
     Owners are searching for what changed, so the page leads with it;
     only 2 of the 12 ranking agency pages mention the move.
   - Facts come from Google's Local Services and Google Ads help pages and
     Google's announcements, checked 30 Nov 2026: one Google Verified
     badge since 20 Oct 2025 (guarantee claims only for bookings before
     7 Dec 2025), reviews from the Business Profile since 11 Jul 2025,
     automatic lead credits, missed calls charged since 1 Oct 2026,
     Performance Max pay-per-lead waves (Aug 2026, late 2026, 2027),
     Search and Maps placement only, 3–4 weeks average verification.
   - H1 uses the owner's wording and the singular "Local Service Ads"
     (40,500 vs 6,600 for the plural); Google's official plural sits in
     the description, the "what are" heading and the FAQ.
   No prices outside the pricing section, no ad fee, no CPCs or ad costs,
   no company names, Google 5.0 only. */

export type Rich = (string | { href: string; label: string })[];

export const PAGE_URL = "/services/local-service-ads-agency";
export const REVIEW_ID = "lsa-review";

/* 16 Dec 2026 update (owner: "very low, no impressions, no clicks"). GSC,
   3–15 Dec: indexed 3 Dec, 114 impressions, average position 53; Google
   tests it for "local services ads management agency" (66), "local service
   ads agency" (46) and "local services ads agency" (31). Semrush US, 16 Dec:
   local service ads management 320 (KD 17) is the biggest agency term;
   google local service ads 27,100 now KD 7; the HVAC LSA management terms
   (hvac local services ads management 140, hvac company … 140, local
   services ads management for hvac companies 110, all KD ≤ 10) have risen
   all year; google local service ads for plumbers 390 (KD 20); local
   service ads categories 170. Research the same day (research_notes/LSA
   page optimization Dec 2026/): for "management" Google's plural has caught
   up with the singular, while the singular still leads for "agency", so the
   title carries both exact phrases; no new Google LSA change since 30 Nov,
   but Google's Phase 1 list covers most trades and its pay-per-lead best
   practices (two-hour service areas, replies within a day) were missing.
   So: both phrases in the title, trades in the lead and description, the
   singular "local service ads" in the "what are" heading, a section for
   HVAC, plumbing and roofing, a "questions to ask" section, Google's own
   help pages as sources, and FAQs on eligibility, HVAC, the badge,
   response time, running both ad types, ads not showing and guarantees.
   The H1 keeps the owner's wording.

   29 Dec 2026 (research_notes/Service pages Dec 29 2026/): GSC 21–27 Dec,
   244 US impressions at position 48. Two tables added (what we do each
   month and what we need from the client; what moves into Google Ads),
   repeats trimmed, FAQs 16 → 14, links to the AI search pages. Every
   Google fact read again on Google's help pages that day. */
export const META = {
  title: "Local Service Ads Agency | Local Services Ads Management",
  description:
    "Local Services Ads management for HVAC, plumbing, roofing and other trades: Google Verified setup, fewer wasted leads and booked-job reports. Free LSA review.",
  keywords: [
    "local service ads management",
    "local service ads agency",
    "local services ads management agency",
    "google local service ads agency",
    "google local services ads management",
    "hvac local services ads management",
    "google local service ads for plumbers",
    "lsa management",
    "google verified badge",
  ],
};

export const HERO = {
  h1: "Local Service Ads (LSA) Agency for Home Service Businesses",
  lead: "Zonic Media runs Google Local Services Ads for HVAC, plumbing, roofing and other home service businesses. We get you Google Verified, tune job types, hours, reviews and budget, and report booked jobs every month. The account stays in your name.",
  cta: "Get My Free LSA Review",
};

/** Hero bento: four outcomes, each with a growth cue (owner rule, 24 Oct
    2026: hero tiles sell what we work toward, never figures or prices). */
export const BENTO = {
  top: {
    title: "Seen before the map and websites",
    body: "Your ad shows at the top of Google Search when nearby customers look for your trade.",
    ad: {
      name: "Your Company",
      trade: "Plumber",
      meta: "Open 24 hours · Serves your area",
    },
  },
  badge: {
    title: "Google Verified badge",
    body: "The check mark that shows you're screened and licensed.",
  },
  lead: {
    title: "Pay per lead, not per click",
    body: "Billed for real calls, messages and bookings.",
    types: ["Calls", "Messages", "Bookings"],
  },
  booked: {
    title: "More booked jobs",
    body: "Every lead answered fast and followed through to a booking.",
  },
};

export const WHAT = {
  title: "What Are Google Local Service Ads (LSA)?",
  answer:
    "Google Local Services Ads (LSA), often called local service ads, are pay-per-lead ads for local service businesses. They show at the very top of Google Search and in Google Maps with your Google Verified badge, star rating and hours. Customers call, message or book you straight from the ad, and you pay per lead, not per click.",
  facts: [
    {
      title: "Charged per lead",
      body: "Calls, messages and bookings are billed. Google credits invalid leads automatically.",
    },
    {
      title: "One trust badge",
      body: "Google Verified replaced Google Guaranteed and Google Screened in October 2025.",
    },
    {
      title: "Search and Maps",
      body: "Google documents LSA placements on Google Search and Google Maps only.",
    },
  ],
  serp: {
    query: "plumber near me",
    label: "Sponsored · Local services",
    providers: [
      { name: "Your Company", meta: "Open 24 hours", you: true },
      { name: "Local plumber", meta: "Open now", you: false },
      { name: "Local plumber", meta: "Closes 6 PM", you: false },
    ],
    below: ["Search ads", "Map results", "Websites"],
  },
  cta: {
    label: "Check If My Business Qualifies",
    note: "Free review. We reply within one business day.",
  },
};

export type ServiceCard = {
  icon: "verified" | "profile" | "reviews" | "budget" | "inbox" | "report";
  title: string;
  desc: string;
  points: string[];
};

export const SERVICES = {
  title: "Local Service Ads Management, Handled End to End",
  lead: "Six jobs we run on every LSA account, from the first document to the booked job.",
  cta: "Book My LSA Review",
  items: [
    {
      icon: "verified",
      title: "Google Verified Setup",
      desc: "Your documents prepared and every step chased until your badge is live.",
      points: [
        "Documents checked first",
        "Names and licenses matched",
        "Re-checks kept current",
      ],
    },
    {
      icon: "profile",
      title: "Job Types and Service Areas",
      desc: "Categories, job types, hours and the broad-search setting tuned to the work you want, in areas within a two-hour drive.",
      points: [
        "Only job types you do",
        "Areas you actually serve",
        "Hours your phones are staffed",
      ],
    },
    {
      icon: "reviews",
      title: "Reviews From Your Business Profile",
      desc: "Your LSA rating now comes from your Google Business Profile, so that's where we ask for and answer reviews.",
      points: [
        "Review requests after jobs",
        "A reply to every review",
        "Profile and ad in sync",
      ],
    },
    {
      icon: "budget",
      title: "Budget and Bid Targets",
      desc: "A weekly budget sized to the leads your team can handle, then shifted toward the job types and areas that book.",
      points: [
        "Budget paced all week",
        "Bids aimed at booked jobs",
        "Busy-season changes",
      ],
    },
    {
      icon: "inbox",
      title: "Lead Inbox and Booking",
      desc: "Every lead rated in the inbox and followed to a yes or no. Messages and bookings are switched on only if your team can reply within a day.",
      points: [
        "A fast-reply routine",
        "Leads rated and marked booked",
        "Call recordings reviewed",
      ],
    },
    {
      icon: "report",
      title: "Reports You Can Act On",
      desc: "A monthly report on leads, booked jobs and credits, with what we changed and what we'll change next.",
      points: [
        "Booked jobs by job type",
        "Credited leads tracked",
        "Google Ads move prepared",
      ],
    },
  ] as ServiceCard[],
};

/** Who does what (29 Dec 2026): the monthly work and the client's part. */
export const RHYTHM = {
  title: "What We Do Each Month, and What We Need From You",
  lead: "An LSA agency can tune the account, but only you can pick up the phone.",
  columns: ["When", "Zonic Media", "You"],
  rows: [
    {
      when: "Before launch",
      us: "Check your category, prepare the verification paperwork, then set job types, service areas, hours and budget",
      you: "Send your license, insurance certificate and owner details, and give us manager access",
    },
    {
      when: "While ads run",
      us: "Review and rate leads, pace the budget and flag missed calls",
      you: "Answer during ad hours and tell us which leads turned into jobs",
    },
    {
      when: "Every month",
      us: "Report booked jobs and credits, then adjust job types, areas, schedule and budget",
      you: "Tell us which jobs you want more of and how many your crew can take",
    },
    {
      when: "When details change",
      us: "Update the Business Profile and watch the ad through Google's 24–48 hour review",
      you: "Tell us before you change your name, address or hours",
    },
  ],
  note: "Google alone decides verification, ad position and lead credits.",
  cta: {
    label: "See What My Account Needs",
  },
};

export const CHANGES = {
  title: "Google Local Services Ads in 2026: What Changed",
  lead: "The badge, the billing and the platform all changed in just over a year.",
  items: [
    {
      tag: "Jul 2025",
      title: "Reviews come from your Business Profile",
      body: "LSA no longer collects its own reviews. The rating on your ad is your Google Business Profile rating.",
    },
    {
      tag: "Oct 2025",
      title: "Google Verified replaces Google Guaranteed",
      body: "One badge replaced Google Guaranteed, Google Screened and License Verified. The money-back guarantee ended with it, for bookings from 7 December 2025.",
    },
    {
      tag: "Aug 2026",
      title: "LSA starts moving into Google Ads",
      body: "Accounts become Performance Max campaigns with pay-per-lead goals. Most home service trades are in the first phase; service-area businesses without a storefront follow in late 2026, the rest in 2027.",
    },
    {
      tag: "Oct 2026",
      title: "Some missed calls are now charged",
      body: "A missed call counts as a lead when the caller stays on for more than 20 seconds, voicemail included. It must fall inside both your ad schedule and your business hours, so the schedule matters.",
    },
  ],
  note: "Lead disputes are gone as well: Google reviews leads itself and credits invalid ones automatically, usually within 30 days.",
  /** Google's own pages behind the dates above (checked 16 Dec 2026). */
  sources: [
    {
      href: "https://support.google.com/localservices/answer/6224841?hl=en",
      label: "Getting started with Local Services Ads",
    },
    {
      href: "https://support.google.com/google-ads/answer/17213585?hl=en",
      label: "The move to Performance Max",
    },
    {
      href: "https://support.google.com/google-ads/answer/18550592",
      label: "How pay-per-lead leads work",
    },
    {
      href: "https://support.google.com/google-ads/answer/17326561?hl=en",
      label: "Pay-per-lead best practices",
    },
  ],
  cta: {
    label: "Check My LSA Account",
    note: "Already running LSA? We'll check your account against each change above.",
  },
};

/** The move into Google Ads (29 Dec 2026). Google Ads Help 17213585 and
    18550592, read that day. */
export const MOVE = {
  title: "What Moves When LSA Goes Into Google Ads",
  lead: "Google emails the account administrator 14 days before your move, then reminds you a week later. Your ads keep running, but not everything comes across.",
  columns: ["Part of your account", "What happens", "What we do about it"],
  rows: [
    [
      "Google Verified badge",
      "Carries over, with your completed checks",
      "Confirm it still shows after the switch",
    ],
    [
      "Lead history",
      "Contacts, messages and call recordings move to the Leads page",
      "Check that new-lead emails reach your team",
    ],
    [
      "Performance reports",
      "Impressions, clicks and weekly spend stay behind; only lead totals can be downloaded",
      "Save the full reports before the date",
    ],
    [
      "Budget",
      "Your weekly budget becomes a daily average with a monthly limit",
      "Match it to the days your crew works",
    ],
    [
      "Bidding",
      "Manual bids end, and each campaign gets one cost target",
      "Split trades with different job values into separate campaigns",
    ],
    [
      "Areas, hours and job types",
      "Transfer automatically",
      "Check each one on the first login",
    ],
  ] as [string, string, string][],
  note: "Google says a move can take up to two weeks to settle. New advertisers still sign up on the Local Services page for now.",
  cta: "Prepare My LSA Move",
};

export const COMPARE = {
  title: "Local Service Ads vs Google Ads vs Your Business Profile",
  lead: "Three ways to show up when someone nearby searches for your service. Most home service businesses run all three.",
  columns: [
    "Local Services Ads",
    "Google Search ads",
    "Google Business Profile",
  ],
  rows: [
    {
      label: "How you pay",
      cells: ["Per lead: calls, messages, bookings", "Per click", "Free"],
    },
    {
      label: "Where it shows",
      cells: [
        "Top of Google Search and in Maps",
        "Search results and Google's partner sites",
        "Google Maps and local results",
      ],
    },
    {
      label: "Trust signal",
      cells: [
        "Google Verified badge and your rating",
        "Your ad text and extensions",
        "Reviews, photos and posts",
      ],
    },
    {
      label: "What you control",
      cells: [
        "Job types, service areas, budget",
        "Keywords, ads, landing pages",
        "Categories, services, posts",
      ],
    },
    {
      label: "Who can run it",
      cells: [
        "Eligible trades after screening",
        "Almost any business",
        "Any business with a verified profile",
      ],
    },
    {
      label: "Best for",
      cells: [
        "Calls from people ready to book",
        "Services and searches LSA doesn't cover",
        "Steady Maps visibility and reviews",
      ],
    },
  ],
  note: [
    "Your LSA rating comes from your Business Profile, so ",
    {
      href: "/local-seo-google-business-optimization",
      label: "Google Business Profile optimization",
    },
    " lifts both. For search campaigns beside LSA, see our ",
    { href: "/services/google-ads", label: "Google Ads management services" },
    ". AI answers are a separate job, because Google lists LSA on Search and Maps only: start by ",
    {
      href: "/services/chatgpt-business-profile",
      label: "claiming your ChatGPT business profile",
    },
    " and add ",
    { href: "/services/ai-seo-services", label: "AI search optimization" },
    ".",
  ] as Rich,
  cta: {
    text: "Not sure where to start? We'll tell you which of the three fits your trade, your area and the calls your team can take.",
    label: "Help Me Choose",
  },
};

/** Trade pages linked from the trades section. `wave` marks the trades on
    Google's Phase 1 list for the move into Google Ads (from Aug 2026;
    Google Ads Help 17326460, checked 16 Dec 2026): garage door moves in
    2027 and towing isn't listed. Every entry is an eligible US LSA
    category on Google's list (checked 30 Nov 2026). */
export const TRADES = {
  title: "Local Service Ads for Home Services and Contractors",
  lead: [
    "LSA covers most trades homeowners call in a hurry. Pick yours to see how we market it beyond ads, or start with our ",
    { href: "/", label: "home services marketing agency" },
    " plan.",
  ] as Rich,
  waveNote:
    "Phase 1: trades Google began moving into Google Ads from August 2026. Garage door follows in 2027.",
  items: [
    { label: "HVAC", href: "/services/hvac-marketing-agency", wave: true },
    {
      label: "Plumbing",
      href: "/services/plumbing-marketing-agency",
      wave: true,
    },
    {
      label: "Electrical",
      href: "/services/electrician-marketing-agency",
      wave: true,
    },
    {
      label: "Roofing",
      href: "/services/roofing-marketing-agency",
      wave: true,
    },
    {
      label: "Appliance repair",
      href: "/services/appliance-repair-marketing-agency",
      wave: true,
    },
    {
      label: "House cleaning",
      href: "/services/cleaning-company-marketing-agency",
      wave: true,
    },
    {
      label: "Pest control",
      href: "/services/pest-control-marketing-agency",
      wave: true,
    },
    {
      label: "Moving",
      href: "/services/moving-company-marketing-agency",
      wave: true,
    },
    {
      label: "Landscaping",
      href: "/services/landscaping-marketing-agency",
      wave: true,
    },
    {
      label: "Garage door",
      href: "/services/garage-door-marketing-agency",
      wave: false,
    },
    {
      label: "Tree service",
      href: "/services/tree-service-marketing-agency",
      wave: true,
    },
    {
      label: "Fencing",
      href: "/services/fence-company-marketing-agency",
      wave: true,
    },
    {
      label: "Flooring",
      href: "/services/flooring-marketing-agency",
      wave: true,
    },
    {
      label: "Painting",
      href: "/services/painting-contractor-marketing-agency",
      wave: true,
    },
    {
      label: "Pool service",
      href: "/services/pool-service-marketing-agency",
      wave: true,
    },
    {
      label: "Kitchen remodeling",
      href: "/services/kitchen-remodeling-marketing-agency",
      wave: true,
    },
    {
      label: "Bathroom remodeling",
      href: "/services/bathroom-remodeling-marketing-agency",
      wave: true,
    },
    {
      label: "General contractors",
      href: "/services/general-contractor-marketing-agency",
      wave: true,
    },
    {
      label: "Windows and doors",
      href: "/services/window-and-door-marketing-agency",
      wave: true,
    },
    { label: "Solar", href: "/services/solar-marketing-agency", wave: true },
    { label: "Septic", href: "/services/septic-marketing-agency", wave: true },
    { label: "Towing", href: "/services/towing-marketing-agency", wave: false },
  ],
  checks: {
    title: "What Google checks before your badge",
    items: [
      "Business registration and owner details",
      "Trade license, where your state requires one",
      "Liability insurance, for most trades",
      "Background checks, where your category needs them",
      "A verified Google Business Profile",
    ],
    foot: "Requirements vary by trade and state. Google says checks average three to four weeks once documents are in.",
    cta: "Start My Verification",
  },
};

/** HVAC, plumbing and roofing (16 Dec 2026): the trade searches that grew
    this year, and three of the first trades Google moved into Google Ads
    (August 2026). Job types are the work each business chooses to take. */
export const PLAYS = {
  title: "LSA Management for HVAC, Plumbing and Roofing Companies",
  lead: "Customers call these trades first, so each gets its own job types, hours and budget.",
  items: [
    {
      trade: "HVAC",
      meta: "Open now · Heating and air conditioning",
      tone: "tw:bg-(--blue-soft) tw:text-(--blue)",
      title: "Local Services Ads for HVAC Companies",
      body: "Cooling calls peak in summer and heating calls in winter, so we shift job types and budget as the weather turns.",
      jobs: ["AC repair", "Furnace repair", "Heat pumps", "New systems"],
      href: "/services/hvac-marketing-agency",
      link: "HVAC marketing agency",
    },
    {
      trade: "Plumber",
      meta: "Open 24 hours · Emergency plumbing",
      tone: "tw:bg-(--gold-soft) tw:text-[#8a6400]",
      title: "Local Services Ads for Plumbers",
      body: "Burst pipes, blocked drains and failed water heaters arrive as phone calls, often after hours. We match ad hours to your on-call schedule and switch off the jobs you don’t take.",
      jobs: ["Drain cleaning", "Water heaters", "Leak repair", "Sewer lines"],
      href: "/services/plumbing-marketing-agency",
      link: "Plumbing marketing agency",
    },
    {
      trade: "Roofer",
      meta: "Free estimates · Roof repair and replacement",
      tone: "tw:bg-(--green-soft) tw:text-(--green)",
      title: "Local Services Ads for Roofers",
      body: "Roofing leads come in fewer but worth more, so we aim the budget at the towns you serve, ask for photo reviews after each job and track which leads become signed estimates.",
      jobs: ["Roof repair", "Roof replacement", "Flat roofs", "Gutters"],
      href: "/services/roofing-marketing-agency",
      link: "Roofing marketing agency",
    },
  ],
  cta: "Plan LSA for My Trade",
};

/** "Questions to ask" (16 Dec 2026): buyers, and the AI answers built on
    roundups, judge LSA managers on these points. Worded as what to ask any
    manager, never as a claim about other firms. */
export const HIRE = {
  title: "Questions to Ask Before You Hire a Local Service Ads Agency",
  lead: "Six questions for any Local Services Ads management company, with our answers.",
  items: [
    {
      q: "Is the account in my name?",
      a: "Yes. We set it up or connect it under your business, and it stays yours if you leave.",
    },
    {
      q: "Will reports show booked jobs?",
      a: "Yes. Each month you see leads and booked jobs by job type, plus the leads Google credited.",
    },
    {
      q: "What happens when my account moves?",
      a: "We save your reports first, then check budget, areas and lead alerts in Google Ads on day one.",
    },
    {
      q: "Who answers my calls?",
      a: "Your team. We set ad hours to the times someone can pick up and give them a fast-reply routine.",
    },
    {
      q: "Do you promise the top spot or lead disputes?",
      a: "No. Google decides placement and credits, so we work on the factors it ranks instead.",
    },
    {
      q: "What will you fix first?",
      a: "The free LSA review answers that: what to fix first, and how we'll report the results.",
    },
  ],
  cta: "Get My Free LSA Review",
};

export const PROCESS = {
  title: "From Sign-Up to Booked Jobs: How We Launch Your LSA",
  lead: "Four stages, the same for every account.",
  steps: [
    {
      tag: "Week 1",
      title: "Audit, Eligibility and Ownership",
      body: "We confirm your category and service areas, then set up or connect the account in your business's name.",
    },
    {
      tag: "Weeks 1–4",
      title: "Google Verified Paperwork",
      body: "We submit your documents and follow them up. In many trades, pre-badge ads can bring leads while you wait.",
    },
    {
      tag: "Month 1",
      title: "Launch and Lead Routine",
      body: "Ads go live, and your team gets a simple routine to answer and book every lead.",
    },
    {
      tag: "Monthly",
      title: "Tune and Report",
      body: "Budget and job types move toward the work that books, and you see the change in the next report.",
    },
  ],
  cta: "Start My LSA Setup",
};

export const RANKING = {
  title: "How to Optimize Google Local Service Ads: What Google Ranks",
  lead: "Google ranks LSA on your bid and budget, how likely you are to win the job, and the quality of your profile. Here is what we work on for each.",
  factors: [
    {
      title: "Bid and budget",
      body: "Enough budget to stay in the auction all week, with bid targets set around the leads you want.",
    },
    {
      title: "Responsiveness",
      body: "Calls and messages answered quickly. Google says missed calls may count against you.",
    },
    {
      title: "Relevance and location",
      body: "Job types and service areas that match what the customer searched, and where they are.",
    },
    {
      title: "Reviews and rating",
      body: "Your Business Profile rating and review count, kept fresh with reviews after each job.",
    },
    {
      title: "Profile quality",
      body: "Hours, photos, business bio and a complete Google Verified profile.",
    },
  ],
  check: {
    title: "LSA health check",
    sub: "Example account review",
    rows: [
      { label: "Budget pacing", status: "Strong", level: 0.86 },
      { label: "Response time", status: "Fix first", level: 0.34 },
      { label: "Job types and areas", status: "Improving", level: 0.62 },
      { label: "Reviews", status: "Strong", level: 0.8 },
      { label: "Profile quality", status: "Improving", level: 0.58 },
    ],
    caption: "Example only. Your free review scores your own account.",
  },
  cta: "Get My Free LSA Health Check",
};

export const REVIEWS = {
  title: "Owners Rate Zonic Media 5.0 on Google",
  lead: "Real Google reviews, in business owners' own words.",
  cta: "Work With Our LSA Team",
};

export const PRICING = {
  title: "Local Service Ads Management in Our Plans",
  compareTitle: "Compare Which Plan Includes LSA",
  addOnsTitle: "Extra Campaigns, Pages and Locations",
  customTitle: "Running LSA across several locations?",
};

export const FAQ = {
  title: "Local Service Ads FAQs",
  lead: "Costs, the Google Verified badge, missed calls, ads that stop showing and the move into Google Ads.",
  cta: "Still have a question? Call or email our LSA team.",
  items: [
    {
      q: "What does a local service ads agency do?",
      a: "A local service ads agency runs your Local Services Ads account: verification paperwork, job types, service areas, ad hours, budget, reviews and lead rating, followed by a report on booked jobs. Zonic Media does all of that and gives your team a fast-reply routine. You keep the account and answer the calls.",
    },
    {
      q: "How much do local service ads cost?",
      a: "You pay Google per lead, meaning a call, message or booking, not per click. The price of a lead depends on your trade, your area and your competition, and you set the budget. Invalid leads are credited automatically. Our setup and management are part of the Authority plan in the pricing section above.",
    },
    {
      q: "Are local service ads worth it?",
      a: "For most home service trades, yes, as long as someone answers the phone. The ads reach people who are ready to book and bill per lead. They suit you less if calls often go to voicemail, your reviews are thin or you only want a few specialist jobs. Our free review tells you which side you're on.",
    },
    {
      q: "Can I run Local Services Ads myself?",
      a: "Yes. Google lets any eligible business sign up and manage its own ads, and a small account with one trade can work well that way. Owners usually ask for help when verification stalls, leads come from the wrong jobs or areas, or nobody has time to rate leads and adjust the schedule.",
    },
    {
      q: "Can you take over my existing Local Services Ads account?",
      a: "Yes. You add Zonic Media as a manager, so the account and its lead history stay yours, even if you leave. We start with an audit of job types, service areas, hours, budget and missed calls, then fix whatever is bringing in the wrong leads first.",
    },
    {
      q: "How soon will Local Services Ads bring in leads?",
      a: "It depends on verification. Google says its checks take three to four weeks on average after you submit your documents. In many trades you can run pre-badge ads in the meantime, shown below verified companies. If you're already verified, ads can run as soon as your budget, hours and job types are set.",
    },
    {
      q: "What is the Google Verified badge, and how do I get it?",
      a: "Google Verified is the one trust badge on Local Services Ads. It replaced Google Guaranteed and Google Screened in October 2025. You earn it by passing Google's checks: a verified Business Profile and business registration, plus the license, insurance and background checks your trade and state require.",
    },
    {
      q: "Which businesses qualify for Local Services Ads?",
      a: "In the US, most home service trades qualify, including HVAC, plumbing, electrical, roofing, cleaning, pest control and moving. So do many legal, financial, real estate and health care services, and storefronts such as auto repair and salons. Each needs a public, verified Google Business Profile and must pass the screening for its category.",
    },
    {
      q: "Can I dispute a bad lead on local service ads?",
      a: "No, not by hand. Google reviews lead quality over 30 days and credits invalid or duplicate leads automatically. You can lower the number of bad leads with accurate job types, service areas within a two-hour drive and a rating on every lead. We also review the broad-search setting, which can bring in general searches.",
    },
    {
      q: "Are missed calls charged on local service ads?",
      a: "Sometimes. Since 1 October 2026, a missed call is charged when the caller stays on for more than 20 seconds, voicemail and greetings included. It only applies inside both your ad schedule and your business hours. If nobody answers after five, ending the ads at five protects your budget.",
    },
    {
      q: "Is Google Local Services Ads going away or moving into Google Ads?",
      a: "It's moving, not going away. Google began turning accounts into Performance Max campaigns with pay-per-lead goals in August 2026, and the last groups follow in 2027. You still pay per valid lead, and the ads still show on Search and Maps. The table above lists what comes with you and what doesn't.",
    },
    {
      q: "How does Google judge my LSA response time?",
      a: "Google looks at how you handle calls and how quickly you answer messages. Missed calls may lower your responsiveness, and average response time is part of profile quality. If you've had two or more message leads in 90 days, your usual reply time can show on the ad, from a few minutes to one day.",
    },
    {
      q: "Can I run Local Services Ads and Google Ads together?",
      a: "Yes, and many home service businesses do. Local Services Ads bill per lead for the job types Google supports. Search ads bill per click on the keywords you choose, so they cover the services and searches the first type misses. Zonic Media reports both side by side, by booked job.",
    },
    {
      q: "Why did my Local Services Ads stop showing?",
      a: "The usual causes are a paused or disapproved ad, a budget that has run out, hours or service areas set too narrowly, or a billing problem. Changing your business name or address can also pause ads for a 24–48 hour review. If the account itself is suspended, Policy Manager shows the reason.",
    },
  ],
};

export const REVIEW = {
  title: "Get a Free Local Service Ads Review",
  lead: "Running LSA already, or planning to? Tell us your trade and service area, and we'll send you what to fix first.",
  points: [
    "Eligibility and badge status",
    "Job types and service areas",
    "Reviews and response time",
    "Google Ads move readiness",
  ],
  form: {
    formType: "local-service-ads",
    badge: "Free LSA review",
    title: "Request Your Free LSA Review",
    subtitle: "We reply within one business day.",
    submitText: "Send My LSA Review Request",
    messageLabel: "Your trade and service area",
    messagePlaceholder:
      "Your trade, the towns you serve and whether you run LSA today",
  },
};

export const BANNER = {
  title: "Turn Google Local Services Ads Into Booked Jobs",
  lead: "Tell us your trade and service area, and we'll show you what to fix or set up first.",
};
