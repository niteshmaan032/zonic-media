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

export const META = {
  title: "Local Service Ads Agency | Google LSA Management | Zonic",
  description:
    "Local service ads agency for home service businesses: Google Verified setup, Google Local Services Ads management and lead tracking. Free LSA review.",
  keywords: [
    "local service ads agency",
    "local service ads management",
    "google local service ads agency",
    "google local services ads management",
    "local services ads agency",
    "lsa agency",
    "lsa management",
    "google verified badge",
  ],
};

export const HERO = {
  h1: "Local Service Ads (LSA) Agency for Home Service Businesses",
  lead: "Zonic Media sets up and manages Google Local Services Ads for home service businesses and contractors. We take you through Google Verified, keep your profile, reviews and budget tuned, and help your team answer and book every lead.",
  cta: "Get My Free LSA Review",
};

/** Hero bento: four outcomes, each with a growth cue (owner rule, 24 Oct
    2026: hero tiles sell what we work toward, never figures or prices). */
export const BENTO = {
  top: {
    title: "First on Google Search and Maps",
    body: "Your ad sits above the regular results when nearby customers search.",
    ad: { name: "Your Company", trade: "Plumber", meta: "Open 24 hours · Serves your area" },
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
  title: "What Are Google Local Services Ads?",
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
  lead: "Six jobs we run on every LSA account, from the first document to the monthly report.",
  cta: "Book My LSA Review",
  items: [
    {
      icon: "verified",
      title: "Google Verified Setup",
      desc: "License, insurance and business documents prepared, background checks guided and every step chased until your badge is live.",
      points: ["Documents checked first", "Names and licenses matched", "Re-checks kept current"],
    },
    {
      icon: "profile",
      title: "Job Types and Service Areas",
      desc: "Categories, job types, service areas, hours and photos set to the work you want, so the leads you pay for are jobs you take.",
      points: ["Only job types you do", "Areas you actually serve", "Hours your phones are staffed"],
    },
    {
      icon: "reviews",
      title: "Reviews From Your Business Profile",
      desc: "Your LSA rating now comes from your Google Business Profile, so we grow and answer those reviews after every job.",
      points: ["Review requests after jobs", "A reply to every review", "Profile and ad in sync"],
    },
    {
      icon: "budget",
      title: "Budget and Bid Targets",
      desc: "A weekly budget sized to the leads your team can handle, then shifted toward the job types and areas that book.",
      points: ["Budget paced all week", "Bids aimed at booked jobs", "Busy-season changes"],
    },
    {
      icon: "inbox",
      title: "Lead Inbox and Booking",
      desc: "Calls and messages answered fast and rated in the inbox, because responsiveness affects your ad rank and missed calls can now be charged.",
      points: ["A fast-reply routine", "Leads rated and marked booked", "Call recordings reviewed"],
    },
    {
      icon: "report",
      title: "Reports and Google Ads Move",
      desc: "A monthly report on leads, booked jobs and credits, plus a plan for your account's move to pay-per-lead campaigns in Google Ads.",
      points: ["Booked jobs by job type", "Credited leads tracked", "Transition day prepared"],
    },
  ] as ServiceCard[],
};

export const CHANGES = {
  title: "Google Local Services Ads in 2026: What Changed",
  lead: "Google changed the badge, the billing and the platform in just over a year. This is what applies to your account today.",
  items: [
    {
      tag: "Jul 2025",
      title: "Reviews come from your Business Profile",
      body: "LSA no longer collects its own reviews. The rating on your ad is your Google Business Profile rating, checked against Google Maps review policies.",
    },
    {
      tag: "Oct 2025",
      title: "Google Verified replaces Google Guaranteed",
      body: "One badge replaced Google Guaranteed, Google Screened and License Verified. Verified businesses moved over automatically, and the money-back guarantee only covers bookings made before 7 December 2025.",
    },
    {
      tag: "Aug 2026",
      title: "LSA starts moving into Google Ads",
      body: "Accounts move into Google Ads as Performance Max campaigns with pay-per-lead goals. Plumbing, HVAC, electrical and roofing are among the first trades, with more in late 2026 and 2027.",
    },
    {
      tag: "Oct 2026",
      title: "Some missed calls are now charged",
      body: "A missed call during business hours counts as a lead when the caller stays on the line for more than 20 seconds, voicemail and greetings included.",
    },
  ],
  note: "Lead disputes are gone as well: Google now reviews leads itself and credits invalid ones automatically, usually within 30 days.",
  cta: {
    label: "Check My LSA Account",
    note: "Already running LSA? We'll check your account against each change above.",
  },
};

export const COMPARE = {
  title: "Local Service Ads vs Google Ads vs Your Business Profile",
  lead: "Three ways to show up when someone nearby searches for your service. Most home service businesses run all three.",
  columns: ["Local Services Ads", "Google Search ads", "Google Business Profile"],
  rows: [
    { label: "How you pay", cells: ["Per lead: calls, messages, bookings", "Per click", "Free"] },
    { label: "Where it shows", cells: ["Top of Google Search and in Maps", "Search results and Google's partner sites", "Google Maps and local results"] },
    { label: "Trust signal", cells: ["Google Verified badge and your rating", "Your ad text and extensions", "Reviews, photos and posts"] },
    { label: "What you control", cells: ["Job types, service areas, budget", "Keywords, ads, landing pages", "Categories, services, posts"] },
    { label: "Who can run it", cells: ["Eligible trades after screening", "Almost any business", "Any business with a verified profile"] },
    { label: "Best for", cells: ["Calls from people ready to book", "Services and searches LSA doesn't cover", "Steady Maps visibility and reviews"] },
  ],
  note: [
    "Your LSA rating comes from your Business Profile, so ",
    { href: "/local-seo-google-business-optimization", label: "Google Business Profile optimization" },
    " lifts both. For search campaigns beside LSA, see our ",
    { href: "/services/google-ads", label: "Google Ads management services" },
    ".",
  ] as Rich,
  cta: {
    text: "Not sure where to start? We'll tell you which of the three fits your trade, your area and the calls your team can take.",
    label: "Help Me Choose",
  },
};

/** Trade pages linked from the trades section. `wave` marks the trades
    Google named for the first move into Google Ads (Aug 2026); lawn care,
    the ninth, has no page of its own. Every entry is an eligible US LSA
    category on Google's list (checked 30 Nov 2026). */
export const TRADES = {
  title: "Local Service Ads for Home Services and Contractors",
  lead: [
    "LSA covers most trades homeowners call in a hurry. Pick yours to see how we market it beyond ads, or start with our ",
    { href: "/", label: "home services marketing agency" },
    " plan.",
  ] as Rich,
  waveNote: "Wave 1: among the first trades Google is moving into Google Ads (from August 2026), with lawn care.",
  items: [
    { label: "HVAC", href: "/services/hvac-marketing-agency", wave: true },
    { label: "Plumbing", href: "/services/plumbing-marketing-agency", wave: true },
    { label: "Electrical", href: "/services/electrician-marketing-agency", wave: true },
    { label: "Roofing", href: "/services/roofing-marketing-agency", wave: true },
    { label: "Appliance repair", href: "/services/appliance-repair-marketing-agency", wave: true },
    { label: "House cleaning", href: "/services/cleaning-company-marketing-agency", wave: true },
    { label: "Pest control", href: "/services/pest-control-marketing-agency", wave: true },
    { label: "Moving", href: "/services/moving-company-marketing-agency", wave: true },
    { label: "Landscaping", href: "/services/landscaping-marketing-agency", wave: false },
    { label: "Garage door", href: "/services/garage-door-marketing-agency", wave: false },
    { label: "Tree service", href: "/services/tree-service-marketing-agency", wave: false },
    { label: "Fencing", href: "/services/fence-company-marketing-agency", wave: false },
    { label: "Flooring", href: "/services/flooring-marketing-agency", wave: false },
    { label: "Painting", href: "/services/painting-contractor-marketing-agency", wave: false },
    { label: "Pool service", href: "/services/pool-service-marketing-agency", wave: false },
    { label: "Kitchen remodeling", href: "/services/kitchen-remodeling-marketing-agency", wave: false },
    { label: "Bathroom remodeling", href: "/services/bathroom-remodeling-marketing-agency", wave: false },
    { label: "General contractors", href: "/services/general-contractor-marketing-agency", wave: false },
    { label: "Windows and doors", href: "/services/window-and-door-marketing-agency", wave: false },
    { label: "Solar", href: "/services/solar-marketing-agency", wave: false },
    { label: "Septic", href: "/services/septic-marketing-agency", wave: false },
    { label: "Towing", href: "/services/towing-marketing-agency", wave: false },
  ],
  checks: {
    title: "What Google checks before your badge",
    items: [
      "Business registration and owner details",
      "Trade license, where your state requires one",
      "Liability insurance on file",
      "Background checks for owners and field staff",
      "A verified Google Business Profile",
    ],
    foot: "Requirements vary by trade and state. Google says checks average three to four weeks once documents are in.",
    cta: "Start My Verification",
  },
};

export const PROCESS = {
  title: "From Sign-Up to Booked Jobs: How We Launch Your LSA",
  lead: "The same four stages for every account, so you always know what happens next.",
  steps: [
    {
      tag: "Week 1",
      title: "Eligibility and Ownership",
      body: "We confirm your category and service areas, then set up or connect the account in your business's name.",
    },
    {
      tag: "Weeks 1–4",
      title: "Google Verified Paperwork",
      body: "Licenses, insurance and background checks submitted and followed up. In many trades, pre-badge ads can bring leads sooner.",
    },
    {
      tag: "Month 1",
      title: "Launch and Lead Routine",
      body: "Job types, budget and hours go live, and your team gets a simple routine to answer, rate and book every lead.",
    },
    {
      tag: "Monthly",
      title: "Tune, Report and Migrate",
      body: "Budget and job types moved toward what books, a monthly report, and your move to Google Ads handled on transition day.",
    },
  ],
  cta: "Start My LSA Setup",
};

export const RANKING = {
  title: "How Google Ranks Local Service Ads, and What We Improve",
  lead: "Google ranks LSA on your bid and budget, how likely you are to win the job, and the quality of your profile. Here is what we work on for each.",
  factors: [
    { title: "Bid and budget", body: "Enough budget to stay in the auction all week, with bid targets set around the leads you want." },
    { title: "Responsiveness", body: "Calls and messages answered quickly. Missed calls hurt your rank and can now be charged." },
    { title: "Relevance and location", body: "Job types and service areas that match what the customer searched, and where they are." },
    { title: "Reviews and rating", body: "Your Business Profile rating and review count, kept fresh with reviews after each job." },
    { title: "Profile quality", body: "Hours, photos, business bio and a complete Google Verified profile." },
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
  lead: "Costs, verification, missed calls, the move into Google Ads and who owns the account.",
  cta: "Still have a question? Call or email our LSA team.",
  items: [
    {
      q: "What are Google Local Services Ads?",
      a: "Google Local Services Ads (LSA) are pay-per-lead ads for local service businesses. They appear at the top of Google Search and in Google Maps with the Google Verified badge, your rating and your hours, and customers can call, message or book you straight from the ad.",
    },
    {
      q: "What does a local service ads agency do?",
      a: "A local service ads agency runs the account for you: verification paperwork, categories, job types and service areas, budget and bid targets, reviews through your Business Profile, lead rating and reporting. Zonic Media also gives your team a fast-reply routine and prepares your account for its move into Google Ads.",
    },
    {
      q: "How much do local service ads cost?",
      a: "You pay Google per lead, meaning a call, message or booking, not per click. What a lead costs depends on your trade, your area and your competition, and you set the budget. Google credits invalid leads automatically. Our LSA setup and management are part of the Authority plan in the pricing section above.",
    },
    {
      q: "Are local service ads worth it?",
      a: "For most home service trades, yes, as long as someone answers the phone. LSA puts you above the regular results and bills per lead, but it rewards fast responses, steady reviews and accurate job types. Businesses that answer quickly and book their leads get the most from it.",
    },
    {
      q: "How long does Google Verified take?",
      a: "Google says checks take three to four weeks on average once your documents are submitted. Business details, licenses, insurance and background checks for owners and field staff all have to clear. In many trades, pre-badge ads can start bringing leads before the badge is issued.",
    },
    {
      q: "What happened to Google Guaranteed?",
      a: "On 20 October 2025, Google replaced the Google Guaranteed, Google Screened and License Verified badges with one Google Verified badge. Businesses that were already verified moved over automatically. The money-back guarantee closed, and claims only cover services booked before 7 December 2025.",
    },
    {
      q: "Can I dispute a bad lead on local service ads?",
      a: "Not by hand anymore. Google reviews leads itself and credits invalid ones automatically, usually within 30 days, and it no longer credits leads for job types or areas you don't serve. Accurate job types, service areas and lead ratings are now the way to cut bad leads.",
    },
    {
      q: "Are missed calls charged on local service ads?",
      a: "Since 1 October 2026, yes, in one case: a missed call during your business hours is charged when the caller stays on the line for more than 20 seconds, including calls that reach voicemail or a greeting. That is why we set your ad hours to the times someone can answer.",
    },
    {
      q: "Is LSA moving into Google Ads?",
      a: "Yes. Google is moving Local Services Ads into Google Ads as Performance Max campaigns with pay-per-lead goals. The first wave started in August 2026 with trades such as plumbing, HVAC and roofing, service-area businesses follow in late 2026 and more categories in 2027. Lead history moves over but past reports don't, so we export them first.",
    },
    {
      q: "Who owns the LSA account?",
      a: "You do. We set up or connect the account in your business's name and manage it through our Google Ads manager account, so you keep the account, the reviews and the lead history if you ever leave.",
    },
  ],
};

export const REVIEW = {
  title: "Get a Free Local Service Ads Review",
  lead: "Running LSA already, or planning to? Tell us your trade and service area. We'll check your eligibility, profile, job types, budget pacing and lead handling, then send you what to fix first.",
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
    messagePlaceholder: "Your trade, the towns you serve and whether you run LSA today",
  },
};

export const BANNER = {
  title: "Turn Google Local Services Ads Into Booked Jobs",
  lead: "Verification, budget, reviews and lead handling run by one team, with the account kept in your name.",
};
