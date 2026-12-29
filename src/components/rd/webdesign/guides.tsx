import Link from "next/link";
import type { GuideBlock, ReadingLinks } from "@/components/rd/dfw-kit/guide";

/* Answer sections for /services/web-design (29 Dec 2026). They cover the
   choices a buyer makes before hiring, which no trade or city web design
   page answers in full: builder, template or custom; fix, redesign or new
   site; and whether search engines and AI assistants can read the site. */

export const WEB_COMPARE: GuideBlock = {
  id: "wd-compare",
  layout: "table",
  h2: "Custom Website, Template or Website Builder?",
  lead: "A website builder is enough for some businesses. Choose by how many customers the site has to win, who will keep it updated and whether you may want to move it later. We build the custom kind.",
  head: [
    "What to compare",
    "DIY website builder",
    "Ready-made template",
    "Custom design",
  ],
  rows: [
    [
      "Best for",
      "A new business that needs a simple page online this week",
      "A small site with a standard layout and a tight budget",
      "A business that counts on its site for calls, bookings or sales",
    ],
    [
      "Who does the work",
      "You write, design and fix everything",
      "You or a freelancer fills in a fixed layout",
      "A team plans, writes, designs and tests it with you",
    ],
    [
      "Design",
      "Limited to the blocks the builder offers",
      "Set by the theme, and bigger changes can take code",
      "Drawn around your services and the questions your customers ask",
    ],
    [
      "Speed and search",
      "Fine for the basics, with little control over the code",
      "Mixed, because many themes load features you never use",
      "Only what the page needs, plus a page for each main service",
    ],
    [
      "Moving it later",
      "Your text and photos can move; the design usually can't",
      "Depends on the platform it was made for",
      "Your files, content and domain go with you",
    ],
  ],
};

export const WEB_FIX_OR_NEW: GuideBlock = {
  id: "wd-fix",
  layout: "cards",
  h2: "Do You Need a Fix, a Redesign or a New Website?",
  lead: "An older site isn't always a bad one. Find out what is losing you customers before you pay for a new design.",
  cards: [
    {
      title: "Get found first",
      body: (
        <>
          The site is quick and easy to use, but few people reach it. That is a
          search problem, so{" "}
          <Link href="/services/seo-services">SEO services</Link> will do more
          than a new look.
        </>
      ),
    },
    {
      title: "Repair it",
      body: (
        <>
          Pages rank and the layout is clear, but a form fails or photos are too
          heavy. Our guide to{" "}
          <Link href="/blog/why-your-website-gets-traffic-but-no-leads-local-business-fix">
            traffic without leads
          </Link>{" "}
          lists the usual faults.
        </>
      ),
    },
    {
      title: "Redesign it",
      body: "The text and page addresses are worth keeping, but visitors leave, the site is awkward on a phone or nobody on your team can edit it.",
    },
    {
      title: "Start again",
      body: "You can't get control of the domain or files, the platform won't let you move, or the business now sells something different.",
    },
  ],
};

export const WEB_AI_READY: GuideBlock = {
  id: "wd-ai",
  layout: "list",
  h2: "Can Google and AI Assistants Read Your Website?",
  lead: "Google asks for no special file or markup for its AI answers. A page has to be in its index and allowed to show a snippet. ChatGPT finds pages with its own search crawler, OAI-SearchBot, so your site shouldn't block it.",
  more: [
    <>
      A readable site is the start, not a promise of a mention. To work on being
      named in the answers, see{" "}
      <Link href="/services/generative-engine-optimization">
        generative engine optimization
      </Link>{" "}
      or set up your{" "}
      <Link href="/services/chatgpt-business-profile">
        ChatGPT business profile
      </Link>
      .
    </>,
  ],
  listTitle: "Five checks for your current site",
  points: [
    "Services, hours and areas are real text, not words inside a picture",
    "The main content shows without a login or a pop-up in the way",
    "Google's crawler and OAI-SearchBot are allowed in",
    "Buttons are real buttons, and every form field has a label",
    "Name, phone and hours match your Google Business Profile",
  ],
};

export const WEB_TRADES: ReadingLinks = {
  title: "Website design for specific businesses",
  items: [
    { href: "/services/hvac-website-design", label: "HVAC website design" },
    {
      href: "/services/plumbing-website-design",
      label: "Plumbing website design",
    },
    {
      href: "/services/electrical-website-design",
      label: "Electrician website design",
    },
    {
      href: "/services/general-contractor-website-design",
      label: "General contractor website design",
    },
    {
      href: "/services/landscaping-website-design",
      label: "Landscaping website design",
    },
    {
      href: "/services/dental-website-design",
      label: "Dental website design",
    },
    {
      href: "/services/law-firm-website-design",
      label: "Law firm website design",
    },
    {
      href: "/services/real-estate-agent-website-design",
      label: "Real estate agent website design",
    },
  ],
};
