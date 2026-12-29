import Link from "next/link";
import type { GuideBlock, ReadingLinks } from "@/components/rd/dfw-kit/guide";

/* Answer sections for /services/google-ads (29 Dec 2026): which campaign
   type to run, ads inside Google's AI answers, and when ads are the wrong
   first step. Product facts were read on Google Ads Help on 29 Dec 2026
   (18826097, 15909989, 16230205, 10724817, 13695777, 17213585). Local
   Services Ads detail stays on /services/local-service-ads-agency. */

export const ADS_TYPES: GuideBlock = {
  id: "ga-types",
  layout: "table",
  h2: "Which Google Ads Campaign Type Do You Need?",
  lead: "Most small accounts should start with Search, then add another type once calls and forms are tracked. This is how we choose.",
  head: ["Campaign type", "Where it shows", "A good fit when", "What to watch"],
  rows: [
    [
      "Search",
      "Google results, for the keywords you pick",
      "People already look for your service by name",
      "The real searches behind your clicks, because some never fit",
    ],
    [
      "AI Max for Search",
      "The same results, on more searches than your keyword list (it's a setting inside a Search campaign)",
      "Your Search campaign brings leads and tracking is accurate",
      "Which pages, brands and wording Google may use",
    ],
    [
      "Performance Max",
      "Search, Maps, YouTube, Display, Discover and Gmail from one campaign",
      "You have a steady flow of tracked leads for Google to learn from",
      "Lead quality, so send booked jobs back and not only form fills",
    ],
    [
      "Local Services Ads",
      "Google Search and Maps, charged per lead",
      "Your trade is eligible and someone answers the phone",
      <>
        Verification, reviews and the move into Google Ads, covered on our{" "}
        <Link href="/services/local-service-ads-agency">
          Local Services Ads management
        </Link>{" "}
        page
      </>,
    ],
    [
      "Demand Gen",
      "YouTube, Discover, Gmail, Maps and Display",
      "People don't search for you yet and you have strong photos or video",
      "It builds interest first, so don't judge it like Search",
    ],
  ],
};

export const ADS_AI: GuideBlock = {
  id: "ga-ai",
  layout: "list",
  h2: "Can Your Ads Show in AI Overviews and AI Mode?",
  lead: "Yes. Search, Shopping and Performance Max campaigns are eligible automatically, for now in English and in selected markets. You can't target those spots on their own or opt out of them separately from Search.",
  more: [
    "Exact and phrase match keywords appear there only when the search is clearly commercial. Broad match, AI Max and Performance Max can also match wider questions, so your exclusions and lead data matter more.",
    <>
      An ad is not a citation. Being named in the answer itself takes{" "}
      <Link href="/services/ai-seo-services">AI search optimization</Link>,
      which is separate work.
    </>,
  ],
  listTitle: "Set before AI Max goes on",
  points: [
    "Negative keywords for searches you never want to pay for",
    "Brand exclusions, so budget isn't spent on other companies' names",
    "Page exclusions for careers, blog posts and old offers",
    "Wording limits for claims and terms you don't use",
    "Booked jobs counted as conversions, not only clicks on a phone number",
  ],
};

export const ADS_FIT: GuideBlock = {
  id: "ga-fit",
  layout: "cards",
  h2: "Is Google Ads Right for Your Business Right Now?",
  lead: "Ads buy attention quickly, but they can't fix what happens after the click. We'd rather tell you that before you spend.",
  cards: [
    {
      title: "Start now",
      body: "Customers search when they need you, call one of the first companies they see, and a single new customer is worth several paid leads.",
    },
    {
      title: "Fix the phone first",
      body: "Calls go to voicemail during working hours, or nobody follows up on forms. Decide who answers before you pay for more of both.",
    },
    {
      title: "Fix the page first",
      body: "The page you'd send people to is slow, vague or has no clear way to call. One good landing page is often the first job.",
    },
    {
      title: "Choose another route",
      body: (
        <>
          Hardly anyone searches for what you sell, or a sale can&apos;t cover
          the clicks. Begin with{" "}
          <Link href="/services/local-seo-for-small-business">
            local SEO for small business
          </Link>{" "}
          and your free Google profile.
        </>
      ),
    },
  ],
};

export const ADS_READING: ReadingLinks = {
  title: "Google Ads guides for local businesses",
  items: [
    {
      href: "/blog/google-ads-for-local-businesses-more-calls",
      label: "How local businesses get more phone calls from Google Ads",
    },
    {
      href: "/blog/combine-seo-and-google-ads-for-local-businesses",
      label: "Combining SEO and Google Ads",
    },
    {
      href: "/blog/google-ads-vs-google-business-profile",
      label: "Google Ads or your Business Profile: which do you need?",
    },
    {
      href: "/blog/google-ads-more-calls-from-google-maps",
      label: "How advertising on Google Maps works",
    },
  ],
};
