/* FAQs and process steps for /services/web-design. No price estimates
   beyond the published one-time fee. Build time: 2–3 weeks (owner,
   25 Oct 2026). FAQs feed the FAQPage JSON-LD; five added and two made
   more exact on 29 Dec 2026. */

export const WEB_FAQS: { question: string; answer: string }[] = [
  {
    question: "How long does a small business website take to build?",
    answer:
      "We launch most small business websites within 2 to 3 weeks. Your page count and how quickly content and feedback come back decide where you land in that window. You get a written timeline with your quote, and we can launch the key pages first.",
  },
  {
    question: "How much does website design cost for a small business?",
    answer:
      "Website builds start at $950. That is a one-time development fee, not a subscription: no monthly hosting charges, no rental fees, and the site and its domain are yours. The final fixed price depends on pages, features and content and is agreed after a free consultation, before work starts. Service businesses on a qualifying monthly plan can get the site through our free website offer.",
  },
  {
    question: "Will a website redesign hurt my Google rankings?",
    answer:
      "Not for long when the move is planned. We list every existing URL, keep the content that ranks, point old addresses to new ones with 301 redirects and submit a new sitemap. Rankings can move for a few weeks while Google recrawls the site, so we watch Search Console and fix what it reports.",
  },
  {
    question: "Do you write the content for my website?",
    answer:
      "Yes. Our team writes the copy from a short interview with you, using the words your customers search for. You approve every page before launch, or we can work from your existing text and photos.",
  },
  {
    question: "Who owns the website after it is built?",
    answer:
      "You do. The domain, design, content and accounts are set up in your name with full access for you. If you ever switch providers, the site and its files go with you.",
  },
  {
    question: "Which platform is best for a small business website?",
    answer:
      "For most service businesses we recommend WordPress: fast, flexible and easy for your team to edit. Online stores usually run best on Shopify. We write custom code only when a project needs features those platforms handle poorly.",
  },
  {
    question: "Will my new website show up on Google and in AI search?",
    answer:
      "It will be ready to, though nobody can promise a position or a mention. Every site launches with a page per service, clean headings, schema markup and fast load times, so Google and AI assistants can read and cite it. Competitive searches still take ongoing local SEO and reviews.",
  },
  {
    question: "Do you design websites for contractors?",
    answer:
      "Yes. Contractor website design is one of our specialties: roofing, HVAC, plumbing, electrical and remodeling companies get sites built to turn searches into calls and quote requests, with a page for every service and town. Cleaning, landscaping and pest control companies get the same approach, and so do clinics, law firms and real estate agents.",
  },
  {
    question: "What pages should a small business website have?",
    answer:
      "Start with a homepage, one page for each main service, an about page, reviews or past work, and a contact page. Add a page for a town only when you have something real to say about working there. If your forms collect personal details, you also need a privacy policy.",
  },
  {
    question: "How do I change text or photos after launch?",
    answer:
      "Log in and edit the page yourself. On WordPress and Shopify, changing words, prices or photos takes no code. If part of the site is custom coded, we agree in advance which parts you can edit and which need a developer.",
  },
  {
    question: "Will people with disabilities be able to use my website?",
    answer:
      "That is the goal. The usual standard is WCAG 2.2 level AA, which covers readable contrast, keyboard use, labeled forms and text for images, and we design with it in mind. An add-on accessibility widget doesn't replace that work. Your lawyer can tell you what the law requires of your business.",
  },
  {
    question: "What should I ask a web design company before hiring one?",
    answer:
      "Ask who will own the domain, files and content. Ask what the price leaves out, who writes the text, what happens to your old page addresses, and who will answer when something breaks. Get the replies in writing, then open two of their sites on your phone.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your logo, a list of services and areas, any photos you have, and logins for your domain and current site. Choose one person to approve pages, because slow feedback is what delays most builds. Missing something? We can start the page plan while you collect it.",
  },
];

/* Tags are stage names, not weeks; the build time (2–3 weeks) is in the
   FAQ. */
export const WEB_STEPS = [
  {
    tag: "Discover",
    title: "Goals and Customer Research",
    desc: "We study your goals, your customers and the sites you compete with, then plan pages around what wins customers in your market.",
  },
  {
    tag: "Design",
    title: "Wireframes, Then Your Design",
    desc: "Page layouts come first, then a custom design in your colors and style, refined with you until it feels right.",
  },
  {
    tag: "Build",
    title: "Build, Speed and SEO Setup",
    desc: "We code a fast, responsive site and add SEO structure, schema and call and form tracking as each page goes up.",
    chips: ["Responsive", "Schema", "Tracking"],
  },
  {
    tag: "Launch",
    title: "Device Testing and Go-Live",
    desc: "Pages are tested on phones, tablets and every major browser, then launched with redirects and uptime monitoring in place.",
    chips: ["Devices", "Redirects", "Uptime"],
  },
];
