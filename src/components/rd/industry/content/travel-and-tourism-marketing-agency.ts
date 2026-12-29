import { PALETTES } from "../palettes";
import type { IndustryContent } from "../types";

/* TRAVEL AND TOURISM MARKETING AGENCY — redesign draft content (26 Oct 2026).

   Owner: "hero section having video in bg, also optimize the content new
   meta title and description, new keywords and content in it".

   Research, 26 Oct 2026:
   - Search Console, 90 days, URL contains "travel-and-tourism": almost no
     non-brand demand (tourism digital marketing agency 3 impressions at
     46.7; one each for destination marketing agency services, tourism
     marketing services/firm, travel digital marketing agency, tourism seo
     agency near me). Brand "zonic media" also lands here.
   - Semrush US: travel and tourism marketing agency 880 (KD 18, the URL's
     own phrase, so the primary) · tourism marketing agency 1,300 (42) ·
     travel marketing agency 1,000 (55) · tourism marketing 1,000 (17) ·
     travel marketing 720 (24) · travel seo 1,900 (25) · travel seo agency
     590 (12) · travel agency seo 390 (17) · tourism seo 390 (19) ·
     destination marketing agency 480 (25) · travel marketing company 480
     · tourism marketing company 390 · travel agency marketing 390 (7) ·
     travel digital marketing agency 390 · tourism digital marketing
     agency 320 · travel advertising agency 320 · tourism marketing
     services 260 · google ads for tour operators 210 (10) · tour operator
     marketing 170 (10) · vacation rental marketing 720 (9) · hotel seo
     agency 1,000 (17). Hotel/hospitality terms are supporting only.
   - Web research: direct bookings are operators' top goal while OTAs
     gain share; trip planning increasingly starts in AI assistants, which
     surface operators with clear, structured product data (itinerary,
     inclusions, meeting point, cancellation terms); Google Things to Do
     and booking links on Google matter for tours and stays; travelers
     want pre-booking answers; asking guests "how did you find us" proves
     which channels work.
   Rules: fresh copy only (nothing from the live page: its commission and
   booking-window figures, home-service cards, stale 500+ and badges are
   gone); no OTA, review site or competitor named; plan prices only in the
   cost FAQ and audit point; non-home niche, so the local SEO link points
   to /services/local-seo-for-small-business (owner rule, 25 Oct). Every
   live in-content link is kept. formType matches the live lead form.

   29 Dec 2026: tour operator vs hotel/resort lanes added; email marketing
   removed (not offered); Google facts checked against its help pages
   (Things to do, free booking links, Business Profile eligibility, AI Mode
   hotel booking). Sources: research_notes/Service pages Dec 29 2026. */

export const CONTENT: IndustryContent = {
  draftSlug: "travel-and-tourism-marketing-agency-2",
  liveUrl: "/services/travel-and-tourism-marketing-agency",
  niche: "Travel & Tourism",
  meta: {
    title: "Travel and Tourism Marketing Agency | Travel SEO & Ads",
    description:
      "Travel and tourism marketing agency for tour operators, hotels and destinations: travel SEO, Google Ads and booking-ready websites that grow direct bookings.",
    keywords: [
      "travel and tourism marketing agency",
      "tourism marketing agency",
      "travel marketing agency",
      "tourism marketing",
      "travel marketing",
      "travel seo",
      "travel seo agency",
      "tourism digital marketing agency",
      "travel digital marketing agency",
      "destination marketing agency",
      "tour operator marketing",
      "google ads for tour operators",
      "vacation rental marketing",
      "travel agency marketing",
      "tourism marketing services",
      "travel marketing company",
      "tourism seo services",
      "seo for tour operators",
      "resort marketing agency",
    ],
  },
  palette: PALETTES.tealRose,
  hero: {
    h1Lead: "Travel and Tourism Marketing Agency",
    h1Icon: "plane",
    h1Rest: "Built for Direct Bookings",
    lead: [
      "Travelers plan in search, on the map and in AI chats long before they book. We put your tours, stays and destination in front of them with travel SEO, ",
      { href: "/services/google-ads", label: "Google Ads" },
      " and a ",
      { href: "/services/web-design", label: "booking-ready website" },
      ", so more trips are booked with you, not through a commission site.",
    ],
    cta: "Get My Free Travel Marketing Audit",
    video: {
      src: "/video/travel-hero-720.mp4",
      srcSmall: "/video/travel-hero-540.mp4",
      poster: "/images/travel-tourism/travel-hero-poster.webp",
    },
    bento: {
      kind: "tiles",
      wide: {
        icon: "compass",
        title: "Found while trips are planned",
        sub: "Search, maps and AI travel answers",
        chips: ["Travel SEO", "Google Maps", "AI answers"],
      },
      left: {
        icon: "calendar",
        title: "More direct bookings",
        sub: "Fewer trips lost to commission sites",
      },
      right: {
        icon: "star",
        title: "Reviews travelers trust",
        sub: "Fresh Google ratings after every trip",
      },
      bottom: {
        title: "Booked ahead of each season",
        sub: "Campaigns timed to booking windows",
      },
    },
  },
  services: {
    title: "Tourism Marketing Services for Tours, Stays and Destinations",
    lead: "Travel digital marketing that follows a trip from first idea to confirmed booking.",
    cta: "Plan My Tourism Marketing",
    items: [
      {
        icon: "search",
        title: "Tourism SEO Services for Tours and Stays",
        desc: "Destination, activity and itinerary pages built around how travelers search, with schema that helps Google and AI tools read your tours, rates and policies.",
        points: [
          "Destination and activity pages",
          "Tour and lodging schema",
          "Rank reports by market",
        ],
        links: [
          {
            href: "/services/ai-seo-services",
            label: "AI search optimization",
          },
          {
            href: "/services/generative-engine-optimization",
            label: "Generative engine optimization",
          },
        ],
      },
      {
        icon: "target",
        title: "Tourism Advertising and Google Ads for Tour Operators",
        desc: "Search, brand-protection and remarketing campaigns timed to your booking windows, so paid clicks land on your own booking page instead of a reseller's.",
        points: [
          "Your brand name protected",
          "Booking-window schedules",
          "Bookings tracked to the ad",
        ],
        links: [
          { href: "/services/google-ads", label: "Google Ads management" },
        ],
      },
      {
        icon: "monitor",
        title: "Booking-Ready Travel Website Design",
        desc: "Fast pages with clear itineraries, real photos, honest inclusions and a booking engine that works on a phone in a few taps.",
        points: [
          "Mobile booking flow",
          "Itinerary and FAQ pages",
          "Speed tuned for photos",
        ],
        links: [
          { href: "/services/web-design", label: "Travel website design" },
        ],
      },
      {
        icon: "pin",
        title: "Google Maps for Tour Offices, Hotels and Attractions",
        desc: "Reseller links can appear on your Google profile without you adding them. We mark your own booking link as the preferred one, so it shows first, and keep photos and seasonal hours right.",
        points: [
          "Category and photo setup",
          "Your booking link shown first",
          "Suspension recovery",
        ],
        links: [
          {
            href: "/local-seo-google-business-optimization",
            label: "Google Business Profile optimization",
          },
          {
            href: "/services/gbp-reinstatement-service",
            label: "Suspended profile reinstatement",
          },
        ],
      },
      {
        icon: "star",
        title: "Reviews and Guest Reputation",
        desc: "Review requests sent as guests check out or step off the tour, with replies written in your voice so planners see a business that cares.",
        points: [
          "Post-trip review requests",
          "Guest replies written for you",
          "Reviews beside booking buttons",
        ],
        links: [
          {
            href: "/services/local-seo-for-small-business",
            label: "Local SEO for small businesses",
          },
        ],
      },
      {
        icon: "camera",
        title: "Travel Content Marketing and Social Media",
        desc: "Destination guides, short trip videos cut from your own footage and regular posts keep your tours or rooms in view while people compare dates and places.",
        points: [
          "Destination and season guides",
          "Short-form trip videos",
          "Regular social posts",
        ],
        links: [{ href: "/services", label: "All marketing services" }],
      },
    ],
  },
  growth: {
    title: "How Our Travel SEO Agency Brings Bookings Home",
    lead: "AI travel answers, the map and your own booking page, each built to win the trip.",
    rows: [
      {
        title: "Get Recommended When Travelers Plan Trips With AI",
        body: [
          "More trips now start with a question to ChatGPT, Gemini or Google's AI Mode, which began booking hotel rooms for some large brands in August 2026. With ",
          {
            href: "/services/ai-seo-services",
            label: "AI search optimization",
          },
          ", we publish itineraries, inclusions, meeting points and cancellation terms in a form those tools can quote, then back them with reviews, so your tour or stay has a better chance of being named.",
        ],
        points: [
          "Itineraries AI can read",
          "Policies stated plainly",
          "Reviews that describe trips",
          "Matching listings everywhere",
        ],
        cta: "See If AI Recommends Us",
        ui: {
          kind: "tripChat",
          prompt: "Plan 3 days in Charleston for food lovers",
          days: [
            "Arrive, stroll the old town and settle in",
            "Small-group food tour through the historic district",
            "Harbor cruise, then a farm-to-table dinner",
          ],
          pick: "Your Tour Co. · Food tour",
          note: "Small groups · Local guide · Free cancellation",
          img: "/images/travel-tourism/postcard-culinary-tour.webp",
        },
      },
      {
        title: "Rank on the Map Where Travelers Look on Arrival",
        body: [
          "Once travelers land, they search the map for tours, dinners and things to do nearby. We tune your ",
          {
            href: "/local-seo-google-business-optimization",
            label: "Google Business Profile",
          },
          " with the right categories, fresh photos, a booking link and steady reviews, so you show up in that moment.",
        ],
        points: [
          "Things-to-do categories",
          "Booking link on the profile",
          "Weekly photo posts",
          "Prompt review replies",
        ],
        cta: "Check My Map Ranking",
        ui: {
          kind: "thingsToDo",
          query: "things to do in key west",
          tabs: ["Things to do", "Tours", "Boat trips"],
          tours: [
            {
              name: "Your Tour Co. · Sunset sail",
              img: "/images/travel-tourism/postcard-cruise-deck.webp",
              tag: "Book online",
            },
            {
              name: "Another island tour",
              img: "/images/travel-tourism/postcard-island-escape.webp",
              tag: "Tour",
            },
            {
              name: "Another beach day trip",
              img: "/images/travel-tourism/postcard-coastal-resort.webp",
              tag: "Day trip",
            },
          ],
          toast: "New booking from Google · Sunset sail",
        },
      },
      {
        title: "Turn Lookers Into Direct Bookings on Your Own Site",
        body: [
          "Commission sites win when your booking page is slow or unclear. We build mobile pages that answer what is included, who the trip suits and where to meet, then make booking a few taps, so travelers book direct and you keep the guest's details.",
        ],
        points: [
          "Clear inclusions",
          "Few-tap mobile checkout",
          "Reasons to book direct",
          "Guest data you keep",
        ],
        cta: "Fix My Booking Page",
        ui: {
          kind: "directBook",
          url: "yourresortco.com/book",
          title: "Oceanfront Suite, Booked Direct",
          img: "/images/travel-tourism/destination-hero.webp",
          dates: "Fri – Sun",
          guests: "2 adults",
          perks: [
            "Best rate when you book direct",
            "Free date changes",
            "Late checkout on request",
          ],
          cta: "Book direct",
          toast: "Booking confirmed",
          toastNote: "Confirmation sent to the guest",
        },
      },
    ],
  },
  // Grey UI panels like the /home2 cards (owner, 26 Oct).
  growthPanel: "var(--panel)",
  audiences: {
    title: "Tour Operator Marketing vs. Hotel and Resort Marketing",
    lead: [
      "A tour sells by the seat, on a date. A room sells by the night and gets compared on every booking site. What works, and what Google shows, is different for each.",
    ],
    lanes: [
      {
        audience: "Tour and Activity Operators",
        icon: "hiking",
        pitch:
          "Many people pick a tour after the trip is booked, sometimes from the hotel lobby. You win on nearby searches, recent reviews, a clear meeting point and a booking page that shows open seats.",
        query: "Any seats left on Saturday's kayak tour?",
        flow: [
          "Searches nearby",
          "Reads new reviews",
          "Checks open seats",
          "Books on your site",
        ],
        badge: "Seat booked direct",
        jobs: [
          {
            name: "Local SEO for tour companies",
            tactic:
              "One page per tour, linked to your real office on Google Maps",
          },
          {
            name: "Google Things to do",
            tactic:
              "Tours listed through a booking system Google already works with",
          },
          {
            name: "Last-minute and private trips",
            tactic: "Ads and pages for today, this weekend and small groups",
          },
        ],
      },
      {
        audience: "Hotels, Resorts and Lodges",
        icon: "hotel",
        pitch:
          "Guests compare rooms for days, and a booking site often shows up when they search your own name. You win by covering that search, showing your own rate on Google and giving a reason to book direct.",
        query: "family beach resort with a pool and shuttle",
        flow: [
          "Compares stays",
          "Searches your name",
          "Sees your own rate",
          "Books direct",
        ],
        badge: "Room booked, no OTA commission",
        jobs: [
          {
            name: "Resort marketing by season",
            tactic:
              "Packages and pages for peak weeks, quiet months and groups",
          },
          {
            name: "Free booking links on Google",
            tactic:
              "Your booking engine sends live rates, so your site sits beside the OTAs",
          },
          {
            name: "Ads on your own name",
            tactic: "Fewer guests lost to resellers bidding on your brand",
          },
        ],
      },
    ],
    addOns: {
      title: "For tourism boards and attractions",
      items: [
        "Visitor guides",
        "Sample itineraries",
        "Ticket pages",
        "Seasonal ads",
      ],
    },
    cta: "Plan My Season",
  },
  ownLeads: {
    title: "Direct Bookings vs. Commission Bookings",
    body: [
      "Online travel agencies (OTAs) can fill quiet dates and reach people who have never heard of you. Each booking also costs a commission, and you may see little of the guest's details. We don't ask you to leave them. We grow the share of travelers who book with you directly.",
    ],
    cta: "Grow My Direct Bookings",
    colShared: "Booked through an OTA",
    colOwn: "Booked direct with you",
    rows: [
      [
        "Commission on the booking",
        "Taken from every reservation",
        "No OTA commission",
      ],
      [
        "Guest email and history",
        "Limited by the platform",
        "Yours for future trips",
      ],
      [
        "How your offer appears",
        "Listed beside rivals",
        "Your brand on its own",
      ],
      ["Add-ons and upgrades", "Limited to their checkout", "Offered your way"],
    ],
  },
  specialties: {
    title: "Marketing for Every Kind of Travel Business",
    lead: "A boutique hotel, a whale-watching tour and a tourism board win travelers in different ways.",
    photo: {
      src: "/images/travel-tourism/traveler-direct-booking-checkout.webp",
      alt: "Traveler completing a direct hotel booking on a smartphone beside luggage",
      caption: "Tours, stays and destinations",
      sub: "Each with its own path to booking",
    },
    items: [
      {
        icon: "hotel",
        name: "Hotels & Resorts",
        tactic: "Hotel SEO and direct-booking pages",
      },
      {
        icon: "hiking",
        name: "Tour & Activity Operators",
        tactic: "Things-to-do pages and ads by departure point",
      },
      {
        icon: "rental",
        name: "Vacation Rentals",
        tactic: "Property pages that rank and book direct",
      },
      {
        icon: "map",
        name: "Destinations & Tourism Boards",
        tactic: "Destination marketing with guides and seasonal ads",
      },
      {
        icon: "luggage",
        name: "Travel Agencies & Advisors",
        tactic: "Niche trip pages and inquiry forms",
      },
      {
        icon: "sailing",
        name: "Cruise, Boat & Charter",
        tactic: "Charter pages timed to the sailing season",
      },
      {
        icon: "compass",
        name: "Adventure & Eco Tours",
        tactic: "Trip pages with safety and gear details",
      },
      {
        icon: "ticket",
        name: "Attractions & Experiences",
        tactic: "Ticket pages and listings on Google",
      },
    ],
    more: "Run a campground, a ski school or a wedding venue? We plan marketing for those too.",
  },
  steps: {
    title: "Your Tourism Marketing Plan in Three Steps",
    lead: "We start well before peak season, so rankings, reviews and campaigns are ready when booking searches climb.",
    items: [
      {
        h: "We Audit Your Booking Channels",
        p: "We review your rankings, map listings, ads and booking flow, then show where travelers drop off and how much of your business runs through commission sites.",
      },
      {
        h: "We Map Plans to Your Booking Windows",
        p: "Together we choose the trips, markets and seasons to push first, with campaigns starting ahead of the weeks when travelers book.",
      },
      {
        h: "We Launch and Report in Bookings",
        p: "Pages, profiles, ads and review requests go live together. Monthly reports show direct bookings, revenue and the channels that produced them.",
      },
    ],
    audit: [
      ["Rank: things to do in your area", "behind"],
      ["Booking link on Google profile", "gap"],
      ["Mobile booking flow", "open"],
      ["Reviews vs nearby operators", "behind"],
    ],
    plan: [
      "Day tours",
      "Private charters",
      "Shoulder season",
      "Drive markets",
      "Repeat guests",
    ],
    launch: [
      "Profile and booking link live",
      "Tour pages published",
      "Brand search ads running",
      "Post-trip review requests on",
    ],
  },
  reviews: {
    title: "Clients Rate Our Work 5.0 on Google",
    lead: "Straight from our Google profile: what owners say about working with our team.",
  },
  pricing: {
    title: "Travel Marketing Plans for Every Season",
    compareTitle: "Compare Plans for Tours, Stays and Destinations",
    addOnsTitle: "Add Campaigns Before Peak Booking Season",
    customTitle: "Marketing several properties or destinations?",
  },
  faq: {
    title: "Travel Marketing FAQs for Tours, Hotels and Destinations",
    lead: "Direct bookings, travel SEO, ads, AI search and seasons.",
    items: [
      {
        q: "What does a tourism marketing agency handle for a travel business?",
        a: "A travel marketing agency helps tours, stays and destinations get found and booked. That means travel SEO for destination and activity searches, Google Ads around booking windows, a strong Google Business Profile, review programs, booking-ready websites and visibility in AI answers, all measured in bookings and revenue rather than clicks.",
      },
      {
        q: "How can a tour operator get more direct bookings instead of OTA bookings?",
        a: "Make booking with you the easier choice. Protect your brand name in search, add your own booking link on Google, answer pre-trip questions on your site, give a reason to book direct such as flexible changes or add-ons, and remarket to visitors who left without booking. Keep OTAs for reach, not as the main channel.",
      },
      {
        q: "Is travel SEO still worth it with AI Overviews and AI trip planners?",
        a: "Yes, but the target has moved. AI tools build answers from pages they can read and trust, so clear itineraries, inclusions, policies and reviews now help you rank and get named in AI answers at the same time. Travel SEO done this way serves both.",
      },
      {
        q: "What does SEO for tour operators include?",
        a: "A page for each tour with the itinerary, price, meeting point and cancellation terms, plus pages for the towns and activities you cover. Then the local part: your Google Business Profile, reviews and matching listings. It works the same way for a walking tour company and an adventure tour operator.",
      },
      {
        q: "What is Google Things to do, and should my tours be listed?",
        a: "It is where Google shows tours, attractions and activities with booking options. Listing is free, and paid ads are available too. Google advises single operators to join through a booking system that is already a connected partner. We check whether yours is, then keep names, photos and prices accurate.",
      },
      {
        q: "Can every tour departure point have its own Google Business Profile?",
        a: "Usually not. Google doesn't allow a profile for a service or meeting at a place you don't own or have authority to represent, such as a public dock or a hotel lobby. Your staffed office can have one. Put meeting points on each tour page, with a map and photos.",
      },
      {
        q: "How can a hotel or resort show its own rates on Google?",
        a: "Through free booking links. Google lists rates from your own site beside the booking sites, with no charge for the listing or the click, and nobody can pay to move up. Your booking engine or channel manager has to send live rates to Google. Hotel ads are separate and paid.",
      },
      {
        q: "Can travelers book a trip inside Google AI Mode?",
        a: "Hotel rooms, yes. Google began rolling this out in the US in August 2026 with large hotel groups and booking sites. That announcement didn't include tours, so an operator's own page and booking system still do that job. Clear prices, dates and policies help AI tools describe you correctly.",
      },
      {
        q: "How do you plan tourism marketing around travel seasons?",
        a: "By booking windows, not calendar months. Content and SEO run well ahead of peak season, ads scale as travelers start booking, and shoulder months get packages and ads aimed at people within driving distance.",
      },
      {
        q: "Do you work with hotels, vacation rentals and destination organizations?",
        a: "Yes. We work with boutique hotels, resorts, vacation rental managers, tour and activity operators, travel advisors, attractions and destination marketing organizations. One limit to know: Google doesn't give a Business Profile to an individual rental home, so rentals lean on their website and the manager's office profile.",
      },
      {
        q: "Does tourism advertising on Google work with a modest budget?",
        a: "Yes, when spend goes to the right searches: your brand name, tours near where travelers stay and remarketing to recent visitors. We schedule campaigns around booking windows, cut wasted clicks and track each booking back to its ad. Ad spend is billed at a 0% markup.",
      },
      {
        q: "What does travel and tourism marketing cost at Zonic Media?",
        a: "Plans cost $297, $950 or $1,500 each month, all month to month, with ad spend billed at a 0% markup. A single tour or rental usually starts on the first tier; operators with several products or markets tend to need more.",
      },
      {
        q: "How long before a travel business sees more bookings?",
        a: "Ads, profile fixes and booking-page changes can lift bookings within weeks. Travel SEO and destination content build over several months and keep growing after that. Monthly reports show both, so quick wins and long-term growth sit side by side.",
      },
    ],
  },
  audit: {
    title: "Free Travel Marketing Audit Before Your Next Season",
    lead: [
      "Tell us what you sell and where. We check how you rank for trip searches, review your Google profile, ",
      { href: "/services/web-design", label: "booking flow and website" },
      " and reviews against the businesses outranking you, and order every fix by how fast it lifts bookings. Travel sits among the ",
      { href: "/industries", label: "20+ industries we serve" },
      ". Rather speak to someone? Our ",
      { href: "/about", label: "team" },
      " is a ",
      { href: "/contact-us", label: "call or message away" },
      ", and you can read more about ",
      { href: "/", label: "Zonic Media" },
      " first.",
    ],
    points: [
      "Plans from $297 a month",
      "Free, with no obligation",
      "Direct-booking review included",
      "0% ad-spend markup",
    ],
    form: {
      formType: "travel-tourism-marketing",
      badge: "Free travel marketing audit",
      title: "Request Your Free Travel Marketing Audit",
      subtitle: "Free, with no long-term contract.",
      submitText: "Send My Travel Audit",
      messageLabel: "Your tours, stays or destination",
      messagePlaceholder:
        "What you sell, where your travelers come from, your booking system and your busiest season",
    },
  },
  banner: {
    title: "Fill Your Calendar With Travelers Who Book Direct",
    lead: "Book a free audit and find the fastest route to more direct bookings.",
    icons: ["plane", "map"],
  },
};
