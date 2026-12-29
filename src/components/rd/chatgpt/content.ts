/* ---------------------------------------------------------------------------
   Copy for /services/chatgpt-business-profile (11 Nov 2026).

   Research (Semrush US + Google Trends + GSC, 11 Nov): OpenAI opened
   "Businesses in ChatGPT" in beta on 10 Nov 2026. Rising this week:
   "chatgpt business hub", "claim your business in chatgpt" (+1,200%),
   "businesses in chatgpt", "chatgpt business profile". Service terms:
   chatgpt search visibility 480, chatgpt brand visibility services 480,
   chatgpt visibility 390, companies that help my brand show up in chatgpt
   170, agency help business show up in chatgpt 110, chatgpt optimization
   140. FAQ questions from Semrush phrase_questions. AI SEO / GEO / AEO
   terms stay with /services/ai-seo-services (linked, not targeted).

   Facts follow OpenAI's launch pages: claiming is free and does not
   guarantee placement; the owner passes the ID check; local businesses
   claim an existing US listing; Business Agents are for eligible US
   ecommerce and online service businesses. Links use [label](href).

   18 Nov 2026 optimization (GSC 9–15 Nov: 28 impressions, avg position 20;
   "claim" queries at 8–12, "how to claim…" at 53–64, no "business hub"
   impressions). Semrush US: openai business 260, get business recommended
   by chatgpt 140, chatgpt maps 70 (spiking), how to get my business on
   chatgpt 30 (rising); Business Hub terms too new for volume. Added
   keyword-led H2s, the real claim steps, a verification-problems section,
   a Business Hub vs Google Business Profile table, the sources ChatGPT
   reads, 5 FAQs and an "Updated" date. Facts from OpenAI's help article
   and launch coverage (BrightLocal, GrowthX, Velut): service-area
   businesses "coming soon", Persona ID check, ownership disputes,
   "Contact support" listings. "chatgpt seo" and "how to rank in chatgpt"
   stay with /services/ai-seo-services.

   29 Dec 2026 (research_notes/Service pages Dec 29 2026/): every claim read
   again in OpenAI's setup article (help.openai.com 20001635) and launch
   post (notes of 19 Nov and 7 Dec). Corrected: agents outside the US,
   logo not editable yet, more verification methods, service-area wording,
   denied claims, one category. Added who can claim and what to prepare;
   HowTo schema now reads the visible steps.
--------------------------------------------------------------------------- */

export const PAGE_URL = "/services/chatgpt-business-profile";
export const SERVICE_NAME = "Claim Business in ChatGPT Help";
export const CONTACT_ID = "cg-contact";

/** Shown under the hero and used as dateModified. Update with each copy
    change: the feature is in beta and changes week to week. */
export const UPDATED = {
  iso: "2026-12-29",
  label: "Updated December 29, 2026",
  published: "2026-11-11",
};

export const META = {
  // Google Trends (US, 7 days to 11 Nov): "chatgpt business hub" +3,200%,
  // "claim your business in chatgpt" +1,200%, "... on chatgpt" +900%,
  // "chatgpt business profile(s)" +450%.
  title: "Claim Your Business in ChatGPT | ChatGPT Business Hub Setup",
  description:
    "We check if you can claim your business in ChatGPT, set up Business Hub, prepare you for the ID check and keep your ChatGPT business profile accurate.",
  keywords: [
    "claim your business in chatgpt",
    "claim your business on chatgpt",
    "claim business in chatgpt",
    "chatgpt business hub",
    "chatgpt business profile",
    "businesses in chatgpt",
    "chatgpt business listing",
    "chatgpt business profiles",
    "openai business",
    "chatgpt business agent",
    "chatgpt visibility",
    "get business recommended by chatgpt",
    "chatgpt business verification",
    "openai business hub",
    "chatgpt maps",
    "how to get my business on chatgpt",
    "chatgpt business hub vs google business profile",
  ],
};

export const HERO = {
  // Two balanced lines so the first one clears the icon ring.
  h1: ["Claim your business in", "ChatGPT with Zonic Media"],
  lead: "ChatGPT Business Hub, launched in beta on November 10, 2026, lets owners claim a verified business profile in ChatGPT. Zonic Media checks whether you can claim, runs the setup with you and keeps your details right. You stay the owner.",
  cta: "Help me claim my business",
};

export type Feature = {
  id: string;
  title: string;
  body: string;
  points: string[];
  ui: "claim" | "facts" | "agent" | "insights";
};

export const FEATURES: Feature[] = [
  {
    id: "cg-claim",
    title: "ChatGPT Business Hub setup: we claim and verify your business",
    body: "We find your ChatGPT business listing in Business Hub, pick the verification method you can finish fastest and walk you through the ID check. The blue check on your ChatGPT business profile then tells customers that OpenAI verified who manages it.",
    points: [
      "ChatGPT Business Hub setup done for you",
      "Phone, email or website verification",
      "You stay the owner; Zonic is added as an admin",
    ],
    ui: "claim",
  },
  {
    id: "cg-facts",
    title: "ChatGPT business profile management that matches every listing",
    body: "ChatGPT answers from your profile, your website and the listings and reviews around the web, including the local results it shows on a map. Zonic Media writes your description, sets your category and policies, then matches the same facts on your [Google Business Profile](/local-seo-google-business-optimization), Bing, Apple Maps and directories.",
    points: [
      "Description, category and photos",
      "Matching hours, phone and address",
      "Product feeds for online stores",
    ],
    ui: "facts",
  },
  {
    id: "cg-agent",
    title: "ChatGPT Business Agent setup that turns questions into sales",
    body: "Eligible online stores and online service businesses can publish a ChatGPT Business Agent built from their website and product feed. With automatic publishing on, it goes live three days after it’s ready, so Zonic Media tests its answers and writes its instructions first.",
    points: [
      "Instructions written and tested",
      "Answers from your real policies",
      "A direct link you can share",
    ],
    ui: "agent",
  },
  {
    id: "cg-insights",
    title: "ChatGPT business insights: mentions, clicks and discovery topics",
    body: "Business Hub reports mentions, website clicks and discovery topics, never the private chats behind them. A mention needs a link to your site or your listing on screen; your name alone doesn’t count. Zonic Media reads the numbers with you each month and traces ChatGPT visits to calls and forms.",
    points: [
      "Mentions and website clicks",
      "Discovery topics explained",
      "ChatGPT visits tracked to leads",
    ],
    ui: "insights",
  },
];

/** Cell of each icon in the hero sprite (6×4, row by row), shared by the
    icon ring and the niche tiles. */
export const SPRITE =
  "/images/chatgpt/claim-business-in-chatgpt-niche-icons.webp";
export const SPRITE_CELL = {
  roofing: 0,
  cannabisShelf: 1,
  hvacHouse: 2,
  lawBook: 3,
  paintSwatches: 4,
  realEstateKeys: 5,
  dental: 6,
  garageDoor: 7,
  cannabisBottles: 8,
  homeInspection: 9,
  toolboxRed: 10,
  housePainting: 11,
  pestControl: 12,
  acUnit: 13,
  lawGavel: 14,
  cannabisLeaf: 15,
  houseForSale: 16,
  cleaning: 17,
  paintRoller: 18,
  poolService: 19,
  inspectionChecklist: 20,
  toolboxYellow: 21,
} as const;

/* Owner, 11 Nov: "mention like we help every type of niche". Tiles link
   to each niche's local SEO page (the AI-visibility work lives there). */
export const NICHES = {
  title: "We help every niche show up in ChatGPT",
  lead: "Local trades, clinics, law firms, real estate teams and online stores. OpenAI decides who can claim; we get your profile, website and listings ready either way.",
  items: [
    {
      label: "Roofing companies",
      href: "/services/industry/local-seo-for-roofing-companies",
      icon: SPRITE_CELL.roofing,
    },
    {
      label: "HVAC companies",
      href: "/services/industry/local-seo-services-for-hvac",
      icon: SPRITE_CELL.hvacHouse,
    },
    {
      label: "Plumbers",
      href: "/services/industry/seo-services-for-plumber",
      icon: SPRITE_CELL.toolboxYellow,
    },
    {
      label: "Painting contractors",
      href: "/services/industry/local-seo-for-painting-contractors",
      icon: SPRITE_CELL.housePainting,
    },
    {
      label: "Garage door companies",
      href: "/services/industry/local-seo-for-garage-door-companies",
      icon: SPRITE_CELL.garageDoor,
    },
    {
      label: "Cleaning services",
      href: "/services/industry/local-seo-services-for-residential-cleaning",
      icon: SPRITE_CELL.cleaning,
    },
    {
      label: "Pest control",
      href: "/services/industry/seo-services-for-pest-control",
      icon: SPRITE_CELL.pestControl,
    },
    {
      label: "Pool services",
      href: "/services/industry/local-seo-for-pool-service-companies",
      icon: SPRITE_CELL.poolService,
    },
    {
      label: "Dentists",
      href: "/services/industry/dental-seo-services",
      icon: SPRITE_CELL.dental,
    },
    {
      label: "Law firms",
      href: "/services/industry/local-seo-for-law-firms",
      icon: SPRITE_CELL.lawGavel,
    },
    {
      label: "Real estate agents",
      href: "/services/industry/real-estate-seo-services",
      icon: SPRITE_CELL.realEstateKeys,
    },
    {
      label: "Home inspectors",
      href: "/services/home-inspector-marketing",
      icon: SPRITE_CELL.homeInspection,
    },
    {
      label: "Cannabis dispensaries",
      href: "/services/industry/local-seo-for-cannabis-dispensaries",
      icon: SPRITE_CELL.cannabisShelf,
    },
    {
      label: "General contractors",
      href: "/services/industry/local-seo-for-general-contractors",
      icon: SPRITE_CELL.toolboxRed,
    },
  ],
  more: {
    label: "Your niche too",
    sub: "See all industries",
    href: "/industries",
  },
};

/** "Where ChatGPT gets your business information" (after the features). */
export const SOURCES = {
  title: "Where ChatGPT gets your business information",
  lead: "Claiming fixes the details ChatGPT shows. Whether it recommends you depends on everything else it can read about you, which is the work of [generative engine optimization](/services/generative-engine-optimization).",
  items: [
    {
      title: "Your Business Hub profile",
      body: "The description, category, contact details and policies you publish after verification.",
    },
    {
      title: "Your website",
      body: "Service and location pages ChatGPT can read and quote. We build them through our [website design](/services/web-design) team.",
    },
    {
      title: "Listings and directories",
      body: "Yelp, Bing Places, Apple Maps and trade directories. OpenAI hasn’t published a full list of its local sources, so we keep them all correct.",
    },
    {
      title: "Reviews",
      body: "Recent reviews on Google, Yelp and industry sites that describe the work you actually do.",
    },
    {
      title: "Mentions on other sites",
      body: "Articles, roundups and community answers that name your business and link to it.",
    },
    {
      title: "Matching details everywhere",
      body: "One name, address, phone and set of hours on every site, starting with your [Google Business Profile](/local-seo-google-business-optimization).",
    },
  ],
};

/** Who can claim today (29 Dec 2026), from OpenAI's setup article. */
export const ELIGIBLE = {
  title: "Can your business claim a ChatGPT profile today?",
  lead: "It depends on your type of business, your location and the verification methods OpenAI offers you. An ads account isn’t required.",
  columns: ["Type of business", "What OpenAI allows", "What we do first"],
  rows: [
    [
      "Store, clinic or restaurant",
      "Search for your existing listing and claim it. You can create one only if Business Hub offers that option.",
      "Search past names and addresses, so we don’t claim the wrong location",
    ],
    [
      "Plumber, cleaner or other mobile service",
      "OpenAI’s guide has no separate rules for service-area businesses. If ChatGPT lists you, you can try to claim it.",
      "Check for a listing and which address it shows before you verify anything",
    ],
    [
      "Online store or online service",
      "Claim a profile or add one where available. Shopify stores can connect directly.",
      "Verify your website, then prepare product feeds and policies",
    ],
    [
      "Several locations or brands",
      "Each brand has its own profile, and claiming the brand doesn’t claim its locations.",
      "List every location, who owns it and which ones are locked",
    ],
  ] as [string, string, string][],
  note: "No listing yet? Don’t add a local business as an online one just to get in; OpenAI advises against it. We work on your website and directory listings first and check again.",
};

export const STEPS = {
  title: "How to claim your business in ChatGPT, step by step",
  lead: "Claiming a ChatGPT business profile takes three steps. OpenAI reviews each claim and emails you the decision.",
  items: [
    {
      title: "Find your business listing in Business Hub",
      body: "Sign in to ChatGPT, open Business Hub from the sidebar and search for the name customers know. Check the address on each result, then start the claim on the right one.",
    },
    {
      title: "Verify ownership and pass the ID check",
      body: "Enter a code sent to your business phone or email, prove you control the website, or connect Shopify. Then the owner or an authorized representative completes the identity check with Persona.",
    },
    {
      title: "Publish your profile and grow your mentions",
      body: "Publish your description, category, contact details and policies. OpenAI reviews changes, so they can take time to show. Then earn reviews and add answer-ready pages with our [AI SEO services](/services/ai-seo-services).",
    },
  ],
};

/** What to have ready, and who does it (29 Dec 2026). */
export const NEEDS = {
  title: "What you need before claiming, and what we handle",
  lead: "OpenAI Support won’t look at a final denial again without new evidence, so it pays to have the right papers ready first.",
  columns: ["What to prepare", "Your part", "Our part"],
  rows: [
    [
      "A ChatGPT account",
      "Use a login the business controls, not a former employee’s or an agency’s",
      "Join as an admin through our own account",
    ],
    [
      "The phone or email on the listing",
      "Enter the code yourself and don’t share it with anyone, including us",
      "Check the number first, since some internet-based lines don’t work",
    ],
    [
      "Website access",
      "Tell us who manages your domain or website",
      "Add the DNS record, meta tag or file and confirm it’s live",
    ],
    [
      "Legal business name",
      "Send the name exactly as it appears on your registration",
      "Match it to the claim and keep your trading name on the profile",
    ],
    [
      "ID and proof of authority",
      "Complete the check yourself with your own government ID",
      "Tell you which documents to have beside you",
    ],
  ] as [string, string, string][],
};

/** Verification problems and fixes (after the steps). */
export const TROUBLE = {
  title: "Why ChatGPT business verification fails, and how we fix it",
  lead: "Most stuck claims come down to one of six causes.",
  items: [
    {
      problem: "Your business isn’t in Business Hub",
      fix: "Search the name customers use, then older names and spellings. If nothing matches, we correct your details on your website and directories and check again later.",
    },
    {
      problem: "The listing says “Contact support”",
      fix: "The listing is locked and only OpenAI Support can help. We prepare the request with your proof of ownership. Opening a draft isn’t enough; it has to be sent.",
    },
    {
      problem: "The verification code never arrives",
      fix: "Use “Check status”, then “Retry sending”. If the listing shows a number you no longer have, contact OpenAI Support before asking for a code, or verify through your website instead.",
    },
    {
      problem: "The DNS record won’t verify",
      fix: "DNS changes take time to appear. We confirm the record is live before trying again, or switch to a meta tag or HTML file when OpenAI offers one.",
    },
    {
      problem: "The ID check was rejected",
      fix: "Your legal name, registration and proof of authority should agree. We find the mismatch and gather new evidence before you go back to OpenAI.",
    },
    {
      problem: "Someone else already claimed it",
      fix: "If it’s a colleague or an old agency, ask them to add you as an admin. If the wrong party holds it, we help you use “Dispute ownership” on the listing.",
    },
  ],
};

/** ChatGPT Business Hub vs Google Business Profile (after the problems). */
export const COMPARE = {
  title: "ChatGPT Business Hub vs Google Business Profile",
  lead: "Both are free business profiles that put your details in front of customers. Most businesses need both, kept identical.",
  columns: ["ChatGPT Business Hub", "Google Business Profile"],
  rows: [
    [
      "Where it shows",
      "ChatGPT answers, including local results",
      "Google Search, Google Maps and AI Overviews",
    ],
    [
      "Status",
      "Beta, launched November 10, 2026",
      "Established, used by most local businesses",
    ],
    [
      "Who can claim now",
      "Eligible businesses where ChatGPT is available; local ones usually need an existing listing",
      "Storefronts and service-area businesses in most countries",
    ],
    [
      "How you verify",
      "Phone, email, website or Shopify, then an ID check",
      "Video, phone, text, email or postcard, depending on the business",
    ],
    [
      "What you control",
      "Description, category, contact details, policies and products; no logo changes yet",
      "Categories, hours, services, photos, posts, products and attributes",
    ],
    [
      "Reviews",
      "No review system announced; ChatGPT reads reviews from other sites",
      "Google reviews on your profile, with owner replies",
    ],
    [
      "Insights",
      "Mentions, website clicks and discovery topics",
      "Views, searches, calls, directions and website clicks",
    ],
    [
      "Cost",
      "No charge listed for claiming; ChatGPT ads are separate",
      "Free; Google Ads are separate",
    ],
  ] as [string, string, string][],
  note: "Zonic Media manages both: ChatGPT Business Hub setup on this page, and [Google Business Profile optimization](/local-seo-google-business-optimization) for Google.",
};

export const FAQ = {
  title: "Claiming your business in ChatGPT: common questions",
  items: [
    {
      q: "What is ChatGPT Business Hub?",
      a: "ChatGPT Business Hub is OpenAI’s tool for claiming and managing a business profile in ChatGPT, launched in beta on November 10, 2026. After verification you can edit the details ChatGPT shows and see mentions and website clicks. The blue check means OpenAI verified that an owner or authorized representative manages the profile.",
    },
    {
      q: "How do I claim my business on ChatGPT?",
      a: "Sign in to ChatGPT, open Business Hub from the sidebar, search for your business and start the claim. Verify by phone, email, website or Shopify, wait for OpenAI’s decision by email, then complete the identity check. You can edit and publish your profile after that. Zonic Media can go through each step with you.",
    },
    {
      q: "Can an agency claim my business in ChatGPT for me?",
      a: "An agency can guide the claim and manage the profile, but the owner should start it. Claim with an account your business controls, then open Admins and add the agency’s ChatGPT email. Admins can manage the profile while ownership stays with you. The identity check is always yours to complete.",
    },
    {
      q: "Do you help businesses in my industry get into ChatGPT?",
      a: "Yes. We work with home services, dentists, law firms, real estate teams, dispensaries, online stores and many other [industries](/industries). OpenAI may hold back or decline some categories, so we check your eligibility first. If you can’t claim yet, your website, reviews and listings still give ChatGPT something to read.",
    },
    {
      q: "Is claiming a business in ChatGPT free?",
      a: "OpenAI lists no charge for claiming a profile, and you don’t need an ads account. ChatGPT ads are a separate, paid product. Our plans cover the setup, the fixes to your listings and website, and the monthly work; see our [pricing](/pricing).",
    },
    {
      q: "What documents does the ChatGPT ID check ask for?",
      a: "The check runs through Persona, which may ask for business registration details, proof that you can act for the business and a government-issued ID. Use your own ID, and submit it only inside the Persona screen. If the screen shows another person’s details, stop and contact OpenAI Support.",
    },
    {
      q: "How long does ChatGPT business verification take?",
      a: "OpenAI gives no fixed time. It reviews the claim and emails the decision, and later profile changes are reviewed too, so they may not show in answers right away. If your status says “Review in progress”, check your email instead of sending a second claim.",
    },
    {
      q: "Why did my ChatGPT business verification fail?",
      a: "Common causes are a code sent to an old phone number, a phone line OpenAI doesn’t support, a DNS record that isn’t live yet, or a legal name that doesn’t match your registration. Don’t keep resubmitting. Find the mismatch first, because OpenAI Support only reopens a final denial when there’s new evidence.",
    },
    {
      q: "Someone else already claimed my business in ChatGPT. What can I do?",
      a: "First find out who it is. A colleague or a past agency can simply add you as an admin. If the wrong person holds the profile, open the listing’s menu and choose “Dispute ownership” if it’s offered. You’ll verify your connection, then your authority. We help you gather the proof.",
    },
    {
      q: "Can service-area businesses claim a ChatGPT business profile?",
      a: "Only if ChatGPT already has a listing they can claim. OpenAI’s guide doesn’t mention service-area businesses, so plumbers, cleaners and other mobile trades should search first and check which address appears. If you work from home, decide whether you’re happy for that address to be public before you claim.",
    },
    {
      q: "Can I claim several locations or brands at once?",
      a: "Not through the normal setup. Each brand has its own profile, and claiming it doesn’t claim its locations. One admin can manage several profiles, though. Large companies that already work with an OpenAI account contact should ask them, because location profiles in managed claims are locked by default.",
    },
    {
      q: "Will claiming my business make it rank higher in ChatGPT?",
      a: "No. OpenAI says claiming doesn’t guarantee more visibility or give you control over ChatGPT’s recommendations. It lets you correct your details and see how often you appear. An unclaimed business can still be mentioned, so claiming is housekeeping, and your website, reviews and listings do the persuading.",
    },
    {
      q: "How do I get my business recommended by ChatGPT?",
      a: "Give it clear, matching facts to work with: a page for each main service on your [website](/services/web-design), recent reviews, correct directory listings and other sites that mention you. Nobody can buy or promise a recommendation. If ChatGPT doesn’t name you today, our free check shows which of these is missing.",
    },
    {
      q: "What are ChatGPT Maps?",
      a: "People use the name for the list of places, often with a map, that ChatGPT shows when someone asks for a local business. There’s no separate ChatGPT Maps profile to claim. Business Hub counts it as a local mention when your listing appears there, so an accurate listing is what matters.",
    },
    {
      q: "What can a ChatGPT Business Agent do?",
      a: "It answers questions about your products and policies inside ChatGPT and links to your website. It can’t take payments, make bookings or look up orders. Eligible businesses with a website can create one, and you can share it with a direct link. You won’t see the customer’s conversation.",
    },
    {
      q: "How can I see how often ChatGPT mentions my business?",
      a: "Open Insights in Business Hub. It shows mentions, website clicks and discovery topics for 7 or 28 days where available. A blank figure doesn’t always mean zero, because small numbers are held back. ChatGPT also adds utm_source=chatgpt.com to many links, so those visits can be separated in your analytics.",
    },
  ],
};

export const BANNER = {
  title: "Let Zonic Media claim your business in ChatGPT",
  lead: "Send us your business name and website. We’ll tell you if you can claim today and what to prepare.",
};

export const CONTACT = {
  title: "Start your ChatGPT business claim with Zonic Media",
  lead: "Zonic Media has optimized 1,500+ Google Business Profiles, and we bring the same care to ChatGPT. We’ll check what ChatGPT says about you today and reply with a clear plan. Already on Google Maps? Run our [free rank checker](/google-maps-business-ranking-tool-online) too.",
  points: [
    "Free ChatGPT visibility check",
    "Business Hub claim and verification",
    "Listings and reviews lined up",
    "Monthly mentions report",
  ],
  form: {
    formType: "claim-business-in-chatgpt",
    title: "Request your free ChatGPT check",
    subtitle: "Free, with no contract to sign.",
    submitText: "Get My Free Check",
    messageLabel: "Your website and main services",
    messagePlaceholder:
      "Your website and the services you want ChatGPT to know about",
  },
};

/** Plain text of a [label](href) string, for schema and meta. */
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
