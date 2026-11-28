import type { IconType } from "react-icons";
import { LuHash, LuTimer, LuTriangleAlert } from "react-icons/lu";

import type { ChipGroup, Feature, Stat } from "../blocks";

// All copy for the Distribute pillar. Numbers marked "sample" are illustrative, not customer data.

/* ---------------------------------- Intro --------------------------------- */

export const INTRO = {
  eyebrow: "Distribute · Widen reach",
  description:
    "One missed update on one channel causes errors on another. Channel Manager keeps rates, rooms and restrictions in two-way, real-time sync across 300+ OTAs, GDS and metasearch.",
  features: [
    { title: "No overbookings", description: "Pooled inventory closes every channel the moment a room sells." },
    { title: "Rate parity", description: "One master rate pushed everywhere, so no OTA undercuts your website." },
    { title: "Revenue management", description: "Dynamic pricing and demand forecasts set the right rate every night." },
    { title: "Works with your PMS", description: "Live in one day, alongside the PMS you already use." },
  ] satisfies Feature[],
};

// Intro visual (sample data)
export const SYNC_PREVIEW = {
  caption: "Bulk update · Deluxe Sea View",
  from: "₹5,400",
  to: "₹5,900",
  action: "Push to all channels",
  channels: ["Booking.com", "Agoda", "MakeMyTrip"],
  stats: [
    { value: "300+", label: "channel connections", accent: true },
    { value: "2.8 lakh", label: "rooms kept in sync" },
    { value: "99.9%", label: "sync uptime" },
  ] satisfies Stat[],
};

/* --------------------------------- Problem -------------------------------- */

export const PROBLEMS: { icon: IconType; title: string; description: string; fixedBy: string }[] = [
  {
    icon: LuTriangleAlert,
    title: "Overbookings",
    description:
      "Two OTAs sell your last room minutes apart. A guest arrives with a confirmed booking, and you pay for the walk and the bad review.",
    fixedBy: "Pooled inventory, closed everywhere instantly",
  },
  {
    icon: LuHash,
    title: "Broken rate parity",
    description:
      "A rate left unchanged on one site undercuts the rest. OTAs push you down their listings and guests stop trusting your price.",
    fixedBy: "One master rate pushed to every channel",
  },
  {
    icon: LuTimer,
    title: "Hours lost, prices guessed",
    description:
      "Your team spends the morning in extranets instead of with guests, and rates get set weeks ahead by gut feel.",
    fixedBy: "Bulk updates and data-led pricing",
  },
];

/* ------------------------------ How it works ------------------------------ */

export const STEPS: Feature[] = [
  {
    title: "Connect your channels",
    description: "We link the OTA, GDS and metasearch accounts you already have. No new contracts.",
  },
  { title: "Map rooms and rates", description: "Every room type and rate plan is matched to each channel, once." },
  { title: "Set your rules", description: "Master rate, channel mark-ups, minimum stays and stop-sells, in one place." },
  {
    title: "Go live",
    description: "Inventory pools across every channel and updates push in real time from then on.",
  },
];

/* -------------------------------- Dashboard ------------------------------- */

export type DashboardTabId = "revenue" | "connect" | "rules" | "pricing";

export const DASHBOARD_TABS: { id: DashboardTabId; title: string; description: string }[] = [
  {
    id: "revenue",
    title: "Where your bookings come from",
    description: "Revenue, commission and cancellations by channel, side by side.",
  },
  {
    id: "connect",
    title: "Switch on a new channel",
    description: "Room types mapped, rates and restrictions copied from your master rate.",
  },
  {
    id: "rules",
    title: "Your rules, running now",
    description: "Mark-ups, minimum stays and stop-sells apply on every channel automatically.",
  },
  { id: "pricing", title: "Price to demand", description: "Suggested rates when demand rises or competitors move." },
];

// Revenue tab (from the design)
export const CHANNEL_REVENUE: { name: string; share: number; amount: string; tone: "dark" | "primary" | "muted" }[] = [
  { name: "Booking.com", share: 38, amount: "₹14.2L", tone: "dark" },
  { name: "Your website", share: 24, amount: "₹9.1L", tone: "primary" },
  { name: "MakeMyTrip", share: 18, amount: "₹6.8L", tone: "muted" },
  { name: "Agoda", share: 12, amount: "₹4.5L", tone: "muted" },
  { name: "Expedia", share: 8, amount: "₹3.0L", tone: "muted" },
];

export const REVENUE_SUGGESTION = {
  title: "Deluxe Sea View · 14 Dec",
  text: "Demand is high and competitors are up 18%. Raise to ₹6,200.",
  action: "Suggested rate",
};

// Sample content for the other three tabs, in the same style
export const CONNECT_STEPS = [
  { label: "Room types mapped", detail: "4 of 4" },
  { label: "Rate plans copied from master rate", detail: "6 plans" },
  { label: "Minimum stays and stop-sells copied", detail: "12 rules" },
  { label: "Inventory added to the shared pool", detail: "42 rooms" },
];

export const RULES: { rule: string; scope: string; status: "Active" | "Scheduled" }[] = [
  { rule: "Mark-up +12% on master rate", scope: "Booking.com, Agoda", status: "Active" },
  { rule: "Minimum stay 2 nights", scope: "All channels · weekends", status: "Active" },
  { rule: "Stop-sell Standard rooms", scope: "OTAs · 24–26 Dec", status: "Scheduled" },
  { rule: "Close out when 2 rooms left", scope: "All OTAs", status: "Active" },
];

export const DEMAND_DAYS: { day: string; demand: "High" | "Medium" | "Low"; current: string; suggested: string }[] = [
  { day: "Fri 12 Dec", demand: "High", current: "₹5,400", suggested: "₹6,200" },
  { day: "Sat 13 Dec", demand: "High", current: "₹5,400", suggested: "₹6,400" },
  { day: "Sun 14 Dec", demand: "Medium", current: "₹5,400", suggested: "₹5,700" },
  { day: "Mon 15 Dec", demand: "Low", current: "₹5,400", suggested: "₹4,900" },
];

export const DASHBOARD_STATS: Record<DashboardTabId, { value: string; label: string }[]> = {
  revenue: [
    { value: "21 days", label: "Avg lead time" },
    { value: "₹3.1L", label: "Commission paid" },
    { value: "6.4%", label: "Cancellations" },
  ],
  connect: [
    { value: "Trip.com", label: "New channel" },
    { value: "< 1 day", label: "Time to go live" },
    { value: "0", label: "Rates retyped" },
  ],
  rules: [
    { value: "4", label: "Rules running" },
    { value: "18", label: "Channels covered" },
    { value: "0", label: "Overbookings this month" },
  ],
  pricing: [
    { value: "86%", label: "Forecast occupancy" },
    { value: "+18%", label: "Competitor rates" },
    { value: "₹5,800", label: "Suggested ADR" },
  ],
};

/* -------------------------------- Products -------------------------------- */

export const CORE_PRODUCT = {
  label: "Channels · Core product",
  title: "Channel Management",
  description: "Two-way, real-time sync of rates, rooms and restrictions with 300+ OTAs, GDS and metasearch.",
  chips: ["Real-time sync", "Pooled inventory", "Bulk updates"],
  points: [
    "Rates, rooms and restrictions in one place",
    "Stop-sell or open every channel in one click",
    "New bookings close inventory everywhere",
  ],
};

export const ADD_ON_PRODUCTS: { label: string; title: string; description: string }[] = [
  {
    label: "Channels",
    title: "Distribution Partners",
    description: "Reach OTAs, GDS, metasearch, wholesalers and travel agents from the same inventory.",
  },
  {
    label: "Pricing",
    title: "Revenue Management",
    description: "Set the right rate for every room type, every night, with your data in front of you.",
  },
  {
    label: "Pricing",
    title: "Dynamic Pricing",
    description: "Rates that move with demand and occupancy, always inside the limits you set.",
  },
  {
    label: "Pricing",
    title: "Demand Forecasting & Controls",
    description: "See demand building ahead of time and manage restrictions and stop-sells early.",
  },
];

/* ------------------------------ Integrations ------------------------------ */

const shown = (chips: string[]) => `${chips.length} shown`;

const GLOBAL_OTAS = ["Booking.com", "Expedia", "Agoda", "Airbnb", "Trip.com", "Hotels.com"];
const INDIAN_OTAS = ["MakeMyTrip", "Goibibo", "Cleartrip", "Yatra", "EaseMyTrip", "ixigo"];
const METASEARCH = ["Google Hotels", "Trivago", "Tripadvisor", "Kayak"];
const GDS = ["Amadeus", "Sabre", "Travelport", "Hotelbeds"];

export const CONNECTION_GROUPS: ChipGroup[] = [
  { title: "Global OTAs", caption: shown(GLOBAL_OTAS), chips: GLOBAL_OTAS },
  { title: "Indian OTAs", caption: shown(INDIAN_OTAS), chips: INDIAN_OTAS },
  { title: "Metasearch", caption: shown(METASEARCH), chips: METASEARCH },
  { title: "GDS & wholesale", caption: shown(GDS), chips: GDS },
];

// Real connections-list URL is pending, so this goes to contact for now
export const MORE_CONNECTIONS = {
  text: "And 300+ more connections across OTAs, GDS, metasearch and wholesalers.",
  cta: { label: "View all connections", href: "/contact" },
};

/* ----------------------------- PMS integration ---------------------------- */

export const PMS_SYNC_POINTS = [
  { title: "New bookings land in your PMS", description: "From every OTA and your website." },
  { title: "Rates and availability stay aligned", description: "Change once, everywhere updates." },
  { title: "Guest details, no retyping", description: "Names, stay dates and requests come through." },
  { title: "Changes and cancellations sync too", description: "Nothing left open on one side." },
];

/* -------------------------------- Resources ------------------------------- */

// Resource URLs are pending, so these go to contact for now
export const RESOURCES: {
  cover: string;
  kind: string;
  title: string;
  cta: string;
  href: string;
  tone: "dark" | "light" | "primary";
}[] = [
  {
    cover: "Top 10",
    kind: "Report",
    title: "India's Top Online Booking Channels, 2025",
    cta: "Read the report",
    href: "/contact",
    tone: "dark",
  },
  {
    cover: "RevPAR",
    kind: "Revenue series",
    title: "The economics behind every hotel booking decision",
    cta: "Read the series",
    href: "/contact",
    tone: "light",
  },
  { cover: "Parity", kind: "Checklist", title: "OTA commission audit checklist", cta: "Download free", href: "/contact", tone: "primary" },
];
