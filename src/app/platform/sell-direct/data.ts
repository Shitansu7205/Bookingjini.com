import type { Feature, LabelItem, NumberedItem, Stat } from "../blocks";

// All copy for the Sell direct pillar

/* ---------------------------------- Intro --------------------------------- */

export const INTRO = {
  eyebrow: "Sell direct · Win reach",
  description:
    "Most travellers research your hotel online, then book on an OTA. Sell Direct turns that visit into a direct booking on your own URL, with checkout in under 30 seconds.",
  features: [
    { title: "Booking Engine", description: "One-page checkout on your own URL. Rooms, add-ons and payment in one place." },
    { title: "Deal of the day", description: "A pop-up shows your best rate, offers and direct-only perks before guests leave." },
    { title: "Google & WhatsApp", description: "Be bookable where guests search and chat, without paying commission." },
    { title: "Every way to pay", description: "UPI, cards, net banking, pay at hotel and payment links." },
  ] satisfies Feature[],
};

export const PREVIEW_STATS: Stat[] = [
  { value: "63%", label: "research hotels online", accent: true },
  { value: "29%", label: "book hotels online" },
  { value: "<30s", label: "to check out" },
];

/* --------------------------- How travellers book -------------------------- */

export const LOOKERS = {
  badge: "How travellers book",
  title: "Most travellers look. Far fewer book.",
  description:
    "Travellers research your hotel online, then book somewhere else. Bookingjini closes the gap between the look and the booking.",
  stats: [
    { value: "63%", label: "research hotels online" },
    { value: "29%", label: "book hotels online" },
  ],
  gap: {
    label: "The gap",
    title: "34 pts of travellers don’t book online at all",
    description: "Bookingjini’s job: turn 34 more lookers into bookers, on your own website.",
  },
  source: "Source: Understanding the Indian hotel buyer, research by TSO and Google India, 2016–17.",
  deterrents: {
    label: "Why lookers don’t become bookers",
    title: "Lack of trust and personal contact are the top deterrents. We’ve solved both.",
    items: [
      { reason: "Too many terms and conditions", value: 29, fix: "Clear policies, shown up front" },
      { reason: "Online portals are not trustworthy", value: 28, fix: "Book with the hotel itself, not a portal" },
      { reason: "Better rates and discounts offline", value: 28, fix: "Your best rate, online" },
      { reason: "I prefer personal contact", value: 27, fix: "A real conversation, whenever they want one" },
      { reason: "Concerned about online cancellation policies", value: 22, fix: "Free-cancel tags at checkout" },
    ],
  },
};

/* ------------------------------ Guest journey ----------------------------- */

export const JOURNEY = {
  badge: "Every journey has 5 moments",
  title: "Guests don’t come to my website. They do.",
  description:
    "Many hotels believe guests only book through OTAs. But in a typical journey, the guest visits your website before booking. If they can’t book there, the OTA gets the booking.",
  moments: [
    { title: "Dreaming", quote: "I want to get away", description: "Family suggests a holiday. Searches weather and things to do." },
    { title: "Planning", quote: "Time to make a plan", description: "Browses hotels and OTA offers, checks the map and distances." },
    {
      title: "Booking",
      quote: "Let’s book it",
      description: "Visits the hotel’s own website. If booking is confusing, they go back to the OTA.",
    },
    { title: "Experiencing", quote: "Can’t wait to explore", description: "Enjoys the stay and the add-ons they booked direct." },
    { title: "Sharing", quote: "Look where we stayed", description: "Posts photos and tells friends, who look you up next." },
  ] satisfies NumberedItem[],
  // Index of the moment where the booking is won or lost
  highlight: 2,
  mustHaves: [
    {
      label: "Must have 1",
      title: "Booking Engine",
      description: "Converts the visit: guests book on your website in under 30 seconds, at 0% commission.",
    },
    {
      label: "Must have 2",
      title: "Google Hotel Center",
      description: "Puts your direct price on Google, right where guests compare rates.",
    },
  ] satisfies LabelItem[],
};

/* --------------------------- Why the engine converts ---------------------- */

export const CONVERTS = {
  badge: "Why our booking engine converts",
  title: "One page. Your URL. Booked in under 30 seconds.",
  description: "Every extra click and page change loses guests. Bookingjini removes them.",
  items: [
    {
      value: "Your URL",
      title: "Seamless URL",
      description:
        "The booking engine lives on your own domain. Guests never jump to an unfamiliar site, so they trust what they see.",
    },
    {
      value: "1 page",
      title: "One-page booking",
      description: "No retyping between search, rooms and payment pages. Everything happens on one screen.",
    },
    {
      value: "<30s",
      title: "Instant booking in under 30 seconds",
      description: "Fast on any phone, so guests finish the booking before they think about the OTA tab.",
    },
  ] satisfies NumberedItem[],
};

/* ------------------------------ Deal of the day --------------------------- */

export const DEAL = {
  badge: "Deal of the day",
  title: "Give every visitor a reason to book here, not on an OTA",
  description:
    "A pop-up greets guests on your website with the three things that win direct bookings. You choose what it shows.",
  points: [
    { title: "Best rates on your website", description: "Show your direct price next to what guests would pay elsewhere." },
    {
      title: "Offers you want to promote",
      description: "Long-stay discounts, festive packages or a flash sale, changed whenever you like.",
    },
    { title: "Perks only direct guests get", description: "Free breakfast, early check-in or a welcome drink." },
  ] satisfies Feature[],
  card: {
    label: "Best rate today",
    room: "Deluxe Sea View",
    direct: { label: "This website", price: "₹5,400" },
    other: { label: "Other sites", price: "₹6,200" },
    perks: ["Free breakfast", "Early check-in", "Welcome drink"],
    cta: "Book this deal",
  },
};

/* ------------------------------ More ways ---------------------------------- */

export const MORE_WAYS = {
  badge: "More ways to book direct",
  title: "Take direct bookings wherever guests find you",
  description: "On your website, on WhatsApp, with a shareable link, or with our team on the phone.",
  items: [
    {
      label: "Assisted booking",
      title: "Our team books for you",
      description:
        "Our team talks to guests on your behalf, answers their questions and turns enquiries into confirmed bookings.",
    },
    {
      label: "WhatsApp booking",
      title: "Book inside the chat",
      description: "Guests check rates, pick a room and pay without leaving WhatsApp.",
    },
    {
      label: "Instant booking engine",
      title: "Your engine, live in 10 seconds",
      description: "Paste one line of code into your website and your booking engine is ready.",
    },
  ] satisfies LabelItem[],
};

/* -------------------------------- Payments -------------------------------- */

export const PAYMENTS = {
  badge: "Payments",
  title: "Every way your guests pay",
  description: "The payment method each guest prefers, so no booking is lost at checkout.",
  methods: {
    title: "Payment methods",
    description: "Online at checkout, or at the property. Partial payments supported.",
    chips: ["UPI", "Credit & debit cards", "Net banking", "Pay at hotel", "Partial payment"],
  },
  gateway: {
    label: "Bring your own gateway",
    title: "Integrate the payment gateway you already use",
    description: "Keep your existing merchant rates. Settlements go straight to your account.",
    chips: ["PayU", "Easebuzz", "Airpay", "Stripe", "Worldline"],
  },
};

/* ------------------------------- Next steps -------------------------------- */

export const NEXT_STEPS = {
  badge: "Next steps",
  title: "Four more ways to grow your direct bookings",
  description:
    "The booking engine converts the guests who reach you. These bring more of them in, and close the ones who need a little help.",
  items: [
    {
      title: "AI Chatbot, built into your website",
      description: "Answers guest questions in seconds, captures leads and hands warm guests to your team.",
    },
    {
      title: "Google Hotel Center",
      description: "Shows your direct rate on Google, where guests compare prices before they book.",
    },
    {
      title: "Digital Marketing: SEO & SMO",
      description: "Search and social campaigns that bring past and new guests back to your website.",
    },
    {
      title: "Website Design",
      description: "A fast, mobile-first hotel website with the booking engine, chatbot and SEO built in.",
    },
  ] satisfies NumberedItem[],
};

/* ---------------------------- Why direct matters --------------------------- */

export const WHY_DIRECT = {
  badge: "Why direct matters",
  title: "More guests booking direct. Less revenue lost to commission.",
  description:
    "Every OTA booking hands over a slice of your rate. Here is what moving part of that business direct is worth.",
  example: {
    label: "Example: ₹50L of OTA revenue a year",
    title: "Move 30% of it direct and keep ₹2.7L more.",
    note: "Example rates. Your saving depends on your commission and direct share.",
    figures: [
      { label: "OTA revenue", value: "₹50L" },
      { label: "Commission at 18%", value: "₹9L" },
      { label: "30% shifted direct", value: "₹15L" },
      { label: "Commission saved", value: "₹2.7L", accent: true },
    ],
  },
};

/* --------------------------------- Results --------------------------------- */

export const RESULTS = {
  badge: "Results",
  title: "Hotels selling direct with Bookingjini",
  items: [
    { value: "30%", label: "of a resort’s revenue now comes from direct bookings.", caption: "Bookingjini customer" },
    { value: "54%", label: "of a legacy hotel’s business collected through payment links.", caption: "Bookingjini customer" },
    { value: "2% → 30%", label: "direct bookings while running at 80%+ occupancy.", caption: "Bookingjini customer" },
  ],
};
