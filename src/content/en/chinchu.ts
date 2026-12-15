import { siteConfig } from "@/config/site";
import type { ChinchuContent } from "@/content/chinchu-types";
import { NHALO_SECTIONS } from "@/i18n/config";

export const CHINCHU: ChinchuContent = {
  hero: {
    tag: "Chinchu · Web + App · Coming soon",
    title: "Find owner-listed rentals, zero brokerage fee",
    lead: "Chinchu helps renters find rooms, mini apartments, serviced apartments and whole houses across Vietnam. The listed price already includes rent, service fees and parking for one motorbike — no surprises.",
    bullets: [
      "Fixed price with fees included",
      "Contact the person who posted directly",
      "Zero brokerage fee for renters",
      "Book a viewing right on the website",
    ],
    primary: "Notify me at launch",
    secondary: "Landlord? See NhàLo",
    note: "Chinchu is in trial. This page will be updated at the official launch.",
    visual: {
      search: "Find a room near work…",
      button: "Search",
      chips: [
        "Under 5 million",
        "Mini apartment",
        "Private bathroom",
        "Elevator",
        "Flexible hours",
      ],
      rooms: [
        { title: "Private room 25m² · Cau Giay", price: "4,200,000 ₫/month" },
        { title: "Mini apartment 30m² · Thanh Xuan", price: "5,500,000 ₫/month" },
        { title: "Serviced 1-bed apartment · Nam Tu Liem", price: "7,800,000 ₫/month" },
      ],
      verified: "Owner-listed · verified via NhàLo",
      note: "Prices are fixed monthly costs, excluding electricity and water. Illustration only.",
    },
  },
  why: {
    tag: "Why Chinchu",
    title: "Real rooms. Real owners. Zero brokerage.",
    lead: "Listings are posted by landlords directly on Chinchu or through the NhàLo app — renters see the real price and reach the right person.",
    items: [
      {
        icon: "account_balance_wallet",
        title: "Fixed fees included",
        desc: "Rent, service fees and parking for one motorbike are added in. Only electricity and water are billed by actual use.",
      },
      {
        icon: "chat",
        title: "Talk to the poster directly",
        desc: "Call or message the landlord directly, with no middleman.",
      },
      {
        icon: "person",
        title: "Zero brokerage fee",
        desc: "Renters pay no brokerage fee when renting through Chinchu.",
      },
      {
        icon: "calendar_month",
        title: "Book viewings online",
        desc: "Pick a viewing time on the page and the landlord confirms.",
      },
    ],
  },
  price: {
    tag: "Transparent pricing",
    title: "See the price, know what you pay each month",
    lead: "Chinchu adds fixed costs into the listed price. No more finding out about service and parking fees only after you arrive.",
    before: {
      label: "Typical listings",
      items: [
        "Says “3.5 million”, extra service fees revealed on site",
        "Parking, wifi and cleaning fees mentioned later",
        "Through a broker, pay an extra half to one month’s rent",
      ],
    },
    after: {
      label: "On Chinchu",
      items: [
        "Listed price includes rent, service fees and one motorbike",
        "Only electricity and water, billed by actual use",
        "Renters pay no brokerage fee",
      ],
    },
    example: {
      title: "Example: Private room 25m² · Cau Giay",
      lines: [
        { label: "Rent", value: "3,500,000 ₫" },
        { label: "Service fee (trash, wifi, cleaning)", value: "500,000 ₫" },
        { label: "Parking for 1 motorbike", value: "200,000 ₫" },
      ],
      totalLabel: "Price shown on Chinchu",
      total: "4,200,000 ₫/month",
      utilities:
        "Electricity and water: billed monthly by actual use, with unit prices stated in the listing.",
    },
  },
  steps: {
    tag: "How it works",
    title: "Find the right room in 3 steps",
    lead: "No account needed to browse. Sign in when you want to save rooms or book a viewing.",
    items: [
      {
        title: "Search by area, school or price",
        desc: "Type a location or school name, choose a property type and price range. Quick filters: private bathroom, elevator, no shared owner, flexible hours.",
      },
      {
        title: "Check the details and save",
        desc: "Real photos, prices with fixed fees included, amenities and house rules spelled out. Save the rooms you like to compare.",
      },
      {
        title: "Book a viewing, meet the owner",
        desc: "Book a viewing on the website, or call and message the poster directly. No broker involved.",
      },
    ],
  },
  types: {
    tag: "Property types",
    title: "Every type of rental, for every need",
    lead: "From rooms for students to serviced apartments for professionals and whole houses for families.",
    items: [
      {
        icon: "storefront",
        title: "Rooms",
        desc: "Affordable, close to schools and workplaces. Great for students and new graduates.",
        price: "Usually 2–4 million/month",
      },
      {
        icon: "apartment",
        title: "Mini apartments",
        desc: "Self-contained, with elevator and fingerprint lock. More privacy than a room.",
        price: "Usually 4–7 million/month",
      },
      {
        icon: "bolt",
        title: "Serviced apartments",
        desc: "Fully furnished with housekeeping. Move in with just a suitcase.",
        price: "Usually 6–12 million/month",
      },
      {
        icon: "home",
        title: "Whole houses",
        desc: "No shared owner, several rooms. Suits families or groups of friends.",
        price: "Varies by area and size",
      },
    ],
  },
  landlord: {
    kicker: "Landlord with empty rooms?",
    title: "List rooms on Chinchu with one tap in the NhàLo app",
    desc: "Free, with no brokerage fee. Empty rooms in NhàLo show up on Chinchu for renters to find.",
    cta: "Discover NhàLo",
    safety:
      "Rent safely: always view the room in person before paying a deposit, and never transfer money before meeting the landlord.",
  },
  guide: {
    tag: "Guides",
    title: "Renting guides",
    lead: "Two-minute reads before a viewing so you don’t miss a thing.",
    readTime: "2 min read · Coming soon",
    items: [
      { label: "Viewing", title: "What to check when viewing a room" },
      { label: "Costs", title: "How much to prepare before moving in" },
      {
        label: "Property types",
        title: "Rooms, mini apartments, serviced apartments: what’s the difference?",
      },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Frequently asked questions",
    lead: "Can’t find your answer? Message Chinchu on Zalo — the team replies during business hours.",
    items: [
      {
        q: "Does Chinchu charge renters?",
        a: "No. Renters pay no brokerage fee when finding and renting a room through Chinchu.",
      },
      {
        q: "What does “fixed fees included” mean?",
        a: "The listed price adds up rent, service fees and parking for one motorbike. Electricity and water are billed by actual use each month.",
      },
      {
        q: "Who posts the listings on Chinchu?",
        a: "Landlords post directly on Chinchu or through the NhàLo app.",
      },
      {
        q: "When will Chinchu officially launch?",
        a: "Chinchu is in trial. Leave your contact details or message Chinchu on Zalo to hear when it launches.",
      },
      {
        q: "How can landlords list a room?",
        a: "Install the NhàLo app, mark a room as vacant and tap to post it on Chinchu. It’s completely free.",
      },
    ],
  },
  zalo: {
    title: "Questions about Chinchu? Message us on Zalo",
    desc: "Ask about rooms, how to search, or sign up for launch news. Message the Chinchu Zalo OA or leave your details and BizTown will call you back.",
    zaloCta: "Message Chinchu on Zalo",
    contactCta: "Contact us",
    qrTitle: "Scan to message",
    qrSub: "Chinchu Zalo OA",
    qrAlt: "QR code to open the Chinchu Zalo OA",
  },
  footer: {
    tagline:
      "Owner-listed rooms, mini apartments and serviced apartments. Prices include fixed fees, zero brokerage fee for renters.",
    maker: "A BizTown product, built by Townsoft Vina.",
    taxCode: "Tax code: 0109151007",
    address: "6, Lane 7 Le Duc Tho, Tu Liem, Hanoi",
    social: "Chinchu on social media",
    zaloLabel: "Chinchu Zalo OA",
    columns: [
      {
        title: "Chinchu",
        links: [
          { label: "Why Chinchu", to: { section: "why" } },
          { label: "Transparent pricing", to: { section: "price" } },
          { label: "How to find a room", to: { section: "steps" } },
          { label: "FAQ", to: { section: "faq" } },
        ],
      },
      {
        title: "Landlords",
        links: [
          { label: "List rooms via NhàLo", to: { page: "nhalo" } },
          { label: "Get the NhàLo app", to: { page: "nhalo", hash: NHALO_SECTIONS.download } },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Message Chinchu on Zalo", to: { external: siteConfig.chinchuZalo } },
          { label: "Contact BizTown", to: { page: "contact" } },
          { label: "Help center", to: { page: "support" } },
        ],
      },
    ],
    copyright: "© 2026 Chinchu, Townsoft Vina",
  },
};
