import type { CheckItem, ChipGroup, Feature, Stat, TimelineStep } from "../blocks";

// All copy for the Retain pillar lives here

/* ---------------------------------- Intro --------------------------------- */

export const INTRO = {
  eyebrow: "Retain · Guests for life",
  description:
    "An OTA is a great way to be found by a new guest, and an expensive way to be found by the same guest twice. Retain captures every guest, stays in touch after checkout and brings them back to your website.",
  features: [
    { title: "Guest profiles", description: "One profile per guest, across every channel and every stay." },
    { title: "Online check-in", description: "Guests share their own details and consent before they arrive." },
    { title: "Automated messages", description: "Confirmations, directions and offers by email, SMS and WhatsApp." },
    { title: "Welcome-back offers", description: "A reason to book direct next time, at zero commission." },
  ] satisfies Feature[],
};

export const PROFILE_PREVIEW = {
  initials: "AR",
  name: "Ananya Rao",
  caption: "Repeat guest · first met on an OTA",
  badge: "Booked direct",
  cells: [
    { label: "Stays", value: "3" },
    { label: "Booked direct", value: "2 of 3" },
    { label: "Commission", value: "Paid once" },
  ],
  stats: [
    { value: "0%", label: "commission on repeat stays", accent: true },
    { value: "1", label: "profile per guest" },
    { value: "5", label: "products, one login" },
  ] satisfies Stat[],
};

/* ------------------------------ How it works ------------------------------ */

export const HOW_IT_WORKS = {
  badge: "How it works",
  description:
    "Hotels blame OTAs for commission. But once a guest has stayed with you, it's on you to make sure they never need the OTA again. Think of that first commission as the cost of an introduction.",
  steps: [
    {
      label: "Booking day",
      title: "An OTA makes the introduction",
      description: "A guest finds you on Booking.com. The commission is the cost of meeting them.",
      product: "Guest Intelligence",
    },
    {
      label: "Check-in",
      title: "Get their real details",
      description: "The OTA hides the email. Online check-in collects their own phone, email and consent.",
      product: "Guest Check-in",
    },
    {
      label: "After checkout",
      title: "Say thank you, ask for a review",
      description: "A thank-you lands the next morning, and a happy guest leaves a review that wins the next one.",
      product: "Reputation Management",
    },
    {
      label: "Six months later",
      title: "They come back direct",
      description: "A welcome-back offer arrives before their next trip. They book on your website, commission-free.",
      product: "Guest Marketing CRM",
    },
  ] satisfies TimelineStep[],
  fixes: [
    { title: "Paying commission on the same guest twice", description: "Now the OTA is paid once, for the introduction." },
    { title: "Guests you can't reach after checkout", description: "Now their own phone and email are captured at check-in." },
    { title: "Reviews nobody answers", description: "Now every review site sits in one inbox." },
  ] satisfies Feature[],
};

/* ------------------------------ Every moment ------------------------------ */

export const EVERY_MOMENT = {
  badge: "Every moment",
  title: "Built for every moment of the guest’s journey",
  description: "Before arrival, at check-in, after checkout and on the review sites, all working from one guest profile.",
  spotlight: {
    label: "Before and during the stay",
    title: "Talk to your guest before the OTA does",
    points: [
      {
        title: "Messages that send themselves",
        description: "Confirmation, directions, the online check-in link and a welcome on arrival day.",
      },
      { title: "One inbox for every reply", description: "Answer guest questions by email, SMS and WhatsApp from one screen." },
      {
        title: "Upgrades sold before arrival",
        description: "Offer a better room, breakfast or a late checkout, paid ahead. Works with Upsells.",
      },
    ] satisfies CheckItem[],
  },
  cards: [
    {
      label: "At check-in",
      title: "Get the guest’s own details",
      points: [
        { title: "Online check-in link", description: "Guests fill in their own details before arrival." },
        { title: "ID upload", description: "Aadhaar, passport or licence, verified before they reach the desk." },
        { title: "Consent to hear from you", description: "Captured properly, so every future message is allowed." },
      ],
    },
    {
      label: "After checkout",
      title: "Turn a stay into the next booking",
      points: [
        { title: "Thank-you and review request", description: "Sent the morning after, while the stay is fresh." },
        { title: "Anniversary and birthday offers", description: "Timed to the dates guests actually travel." },
        { title: "Welcome-back rate", description: "A direct-only reason to skip the OTA next time." },
      ],
    },
    {
      label: "Reviews",
      title: "Every review site in one inbox",
      points: [
        { title: "Google, Booking.com and Expedia", description: "All reviews together, newest first." },
        { title: "Reply from one screen", description: "Answer every review without logging in everywhere." },
        { title: "Alerts for low ratings", description: "Catch a bad stay before it becomes a pattern." },
      ],
    },
  ] satisfies { label: string; title: string; points: CheckItem[] }[],
};

export type MessageStatus = "Sent" | "Next" | "Scheduled";

export const MESSAGE_SCHEDULE = {
  title: "Ananya Rao · Room 204 · 14–16 Feb",
  rows: [
    { when: "On booking", title: "Booking confirmed", detail: "Directions and what to expect", channel: "Email", status: "Sent" },
    { when: "2 days before", title: "Check in online", detail: "Skip the desk in 2 minutes", channel: "SMS", status: "Sent" },
    { when: "Arrival day", title: "Your room is ready", detail: "With a breakfast upgrade offer", channel: "WhatsApp", status: "Next" },
    { when: "Day after", title: "Thank you + review", detail: "Asks how the stay went", channel: "Email", status: "Scheduled" },
    { when: "+11 months", title: "Anniversary offer", detail: "Returning guest rate, direct only", channel: "Email", status: "Scheduled" },
  ] satisfies { when: string; title: string; detail: string; channel: string; status: MessageStatus }[],
  footnote: "Every message is set up once. It runs for every guest, on every booking.",
};

/* ------------------------------ Guest phones ------------------------------ */

export const GUEST_PHONES = {
  badge: "What your guest sees",
  title: "Your hotel, on their phone, every step of the way",
  description: "From the first message to the welcome-back offer, every touchpoint carries your name, not the OTA’s.",
  captions: [
    { title: "Before and during the stay", description: "A personal welcome, an online check-in link and quick replies." },
    { title: "Online check-in", description: "The guest enters their own details and chooses to hear from you." },
    { title: "The welcome-back offer", description: "A reason to skip the OTA, sent at the right moment, booked on your website." },
  ],
  note: "Illustrative screens with sample data",
};

/* ------------------------------ Guest for life ---------------------------- */

export const GUEST_MATH = {
  label: "The math of a guest for life",
  title: "Pay for the introduction. Keep every stay after it.",
  stayValue: 6000,
  stays: 4,
  returningGuests: 1000,
  rates: [15, 18, 22],
  defaultRate: 18,
  cta: { text: "Get My Free Revenue Check", href: "/contact" },
};

/* ------------------------------ Integrations ------------------------------ */

export const INTEGRATIONS = {
  badge: "Integrations",
  title: "Every stay, every channel, one guest profile",
  description:
    "Profiles build themselves from your booking engine, PMS and channel manager. Messages and reviews connect to the places your guests already are.",
  groups: [
    { title: "Built into Bookingjini", caption: "No setup", chips: ["Booking Engine", "Property Management", "Channel Manager", "Payments"] },
    { title: "Messaging", caption: "One inbox", chips: ["Email", "SMS", "WhatsApp"] },
    { title: "Review sites", caption: "One inbox", chips: ["Google", "Booking.com", "Expedia"] },
  ] satisfies ChipGroup[],
};
