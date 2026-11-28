import type { CheckItem, ChipGroup, Feature, Stat, TimelineStep } from "../blocks";

// All copy for the Manage pillar. Figures in the mockups are illustrative sample data.

/* ---------------------------------- Intro --------------------------------- */

export const INTRO = {
  eyebrow: "Manage · Lower cost",
  description:
    "Front desk, housekeeping, restaurant, payments and accounts share one record of every booking. Nothing is re-typed, no charge goes missing and the books close themselves.",
  features: [
    { title: "Front desk", description: "Drag-and-drop tape chart, group bookings and check-in in minutes." },
    { title: "Housekeeping", description: "Live room status, with tasks assigned and closed from a phone." },
    { title: "Billing & POS", description: "GST-compliant invoices, split folios and restaurant charges posted to the room." },
    { title: "Night audit & reports", description: "Automated night audit, daily reports by email and statutory reports." },
  ] satisfies Feature[],
};

// Tape chart mockup: `start`/`width` are % of the timeline track
export const TAPE_CHART = {
  title: "Tape chart · Wed 10 Dec",
  occupancy: "78% occupancy",
  rows: [
    { room: "101", label: "Ananya R. · Direct", start: 12, width: 58, tone: "primary" },
    { room: "102", label: "Booking.com", start: 0, width: 46, tone: "muted" },
    { room: "201", label: "Group · Patel family", start: 30, width: 70, tone: "light" },
  ] as const,
  audit: "Night audit done at 3:00 am · 42 folios balanced",
  stats: [
    { value: "₹10 Cr+", label: "processed every day", accent: true },
    { value: "12", label: "products, one login" },
    { value: "9,300+", label: "hotels on the platform" },
  ] satisfies Stat[],
};

/* ------------------------------ How it works ------------------------------ */

export const HOW_IT_WORKS = {
  badge: "How it works",
  description:
    "No more copying the same booking into six systems. On Bookingjini it reaches the front desk, housekeeping, the restaurant and accounts on its own, from the moment it’s made.",
  steps: [
    {
      label: "10:15 AM",
      title: "A booking lands",
      description: "An OTA booking gets a room and a folio the moment it’s made.",
      product: "Reservation Management",
    },
    {
      label: "2:00 PM",
      title: "Check-in in minutes",
      description: "Guest details are already filled in from the booking. Just verify ID.",
      product: "Property Management",
    },
    {
      label: "8:40 PM",
      title: "Dinner goes on the bill",
      description: "The restaurant posts the charge straight to the room folio.",
      product: "Point of Sale",
    },
    {
      label: "3:00 AM",
      title: "The night audit runs itself",
      description: "Folios close, payouts match and the report is in your inbox by morning.",
      product: "Automated Reconciliation",
    },
  ] satisfies TimelineStep[],
  fixes: [
    { title: "Every booking typed twice", description: "Now one reservation record, shared by every team." },
    { title: "Charges that never reach the bill", description: "Now outlet charges post straight to the room." },
    { title: "A month-end that takes a week", description: "Now automated reconciliation and GST-ready billing." },
  ] satisfies Feature[],
};

/* -------------------------------- Every team ------------------------------- */

export const EVERY_TEAM = {
  badge: "Every team",
  title: "Built for every team in the building",
  description:
    "Reception, housekeeping, the kitchen and accounts each get the screen they need, all working from the same booking.",
  frontDesk: {
    label: "Front desk",
    title: "Spend the shift with guests, not screens",
    points: [
      {
        title: "Every booking on one tape chart",
        description: "Direct, OTA and walk-in bookings side by side. Extend or split a stay with drag-and-drop.",
      },
      { title: "Check-in in minutes", description: "Booking details are pre-filled. Capture ID and signature in one step." },
      {
        title: "Groups and companies made simple",
        description: "Block rooms for a wedding or a group and run their bills together.",
      },
    ] satisfies CheckItem[],
  },
  teams: [
    {
      label: "Housekeeping",
      title: "Rooms ready before guests ask",
      points: [
        { title: "Live room status", description: "Clean, dirty, inspected or out of order, from a phone." },
        { title: "Tasks assigned automatically", description: "Checkouts become cleaning tasks the moment they happen." },
        { title: "Maintenance tickets", description: "Log a fault, assign it and close it with a photo." },
      ],
    },
    {
      label: "Restaurant & outlets",
      title: "Every order on the right bill",
      points: [
        { title: "Orders straight to the kitchen", description: "KOTs print or display where they’re cooked." },
        { title: "Post to the room", description: "In-house guests sign and settle at checkout." },
        { title: "Menus, taxes and discounts", description: "Set once for each outlet." },
      ],
    },
    {
      label: "Payments & accounts",
      title: "Books that close themselves",
      points: [
        { title: "GST-ready invoices", description: "Correct tax on every line, every time." },
        { title: "Split and transfer folios", description: "Company pays the room, guest pays the bar." },
        { title: "Automated reconciliation", description: "Gateway payouts matched to bookings." },
      ],
    },
  ] satisfies { label: string; title: string; points: CheckItem[] }[],
};

export type ArrivalStatus = "arriving" | "checked-in" | "due-out" | "early";

export const ARRIVALS: { name: string; detail: string; room: string; status: string; tone: ArrivalStatus }[] = [
  { name: "Ananya Rao", detail: "Direct · 2 nights", room: "204", status: "Arriving 2:00 pm", tone: "arriving" },
  { name: "Vikram Menon", detail: "Booking.com · 1 night", room: "102", status: "Checked in", tone: "checked-in" },
  { name: "Patel family", detail: "Direct · Group of 3 rooms", room: "202+", status: "Arriving 4:30 pm", tone: "arriving" },
  { name: "Rohan Das", detail: "MakeMyTrip · 1 night", room: "201", status: "Due out 11:00", tone: "due-out" },
  { name: "Meera Iyer", detail: "Direct · 3 nights", room: "305", status: "Early arrival", tone: "early" },
];

/* ------------------------------- Key features ------------------------------ */

export const KEY_FEATURES = {
  badge: "Key features",
  title: "Everything a hotel manager checks before switching",
  description:
    "Six modules, one login. Each one shares the same reservation, guest and billing record, so nothing has to be entered twice.",
  modules: [
    {
      title: "Reservations & front desk",
      points: ["Drag-and-drop tape chart", "Group and corporate bookings", "Walk-ins and room moves", "Guest ID and digital registration"],
    },
    {
      title: "Housekeeping & maintenance",
      points: ["Live room status from a phone", "Task assignment by floor or staff", "Maintenance tickets with photos", "Requests, laundry and room prep"],
    },
    {
      title: "Billing & accounts",
      points: ["GST-compliant invoices", "Split and transfer folios", "Agent and corporate credit", "Food, laundry and extras on one bill"],
    },
    {
      title: "Point of sale",
      points: ["Kitchen and restaurant orders", "Post charges to the room", "Menus, taxes and discounts", "Outlet sales reports"],
    },
    {
      title: "Payments",
      points: ["Cards, UPI and payment links", "Collect before arrival or at checkout", "Automated reconciliation", "Refunds in a click"],
    },
    {
      title: "Reports & night audit",
      points: ["Automated night audit", "Daily report by email", "Occupancy, ADR and RevPAR", "Police and foreign-guest reports"],
    },
  ],
};

/* --------------------------------- PMS app -------------------------------- */

export const PMS_APP = {
  badge: "The Bookingjini PMS app",
  title: "Your whole PMS, in your pocket",
  description:
    "Front office, housekeeping, food and beverages, finance and maintenance all run from one app on your team’s phones.",
  phones: {
    glance: {
      title: "Today at a glance",
      description: "Arrivals, departures and revenue so far, the moment you open the app.",
      hotel: "Sea Breeze Resort",
      tabs: ["Today", "MTD", "YTD"],
      rows: [
        { label: "Occupancy", value: "78%" },
        { label: "Arrivals", value: "18" },
        { label: "Departures", value: "15" },
        { label: "In-house guests", value: "64" },
      ],
      revenue: { label: "Revenue so far today", value: "₹3.84L" },
    },
    billing: {
      title: "Check-in and billing",
      description: "Price breakdown, payments and balance on every room, before the guest reaches the desk.",
      heading: "Check-in · Room 204",
      subheading: "Deluxe Room · 2 nights · Ananya Rao",
      lines: [
        { label: "Room charges", value: "₹10,800" },
        { label: "Restaurant", value: "₹1,240" },
        { label: "GST", value: "₹1,287" },
        { label: "Advance paid", value: "− ₹5,000" },
      ],
      balance: { label: "Balance", value: "₹8,327" },
      cta: "Collect now",
    },
    rates: {
      title: "Rates and inventory",
      description: "Change rates and open or close rooms from anywhere. Every channel updates.",
      heading: "Rates & inventory",
      subheading: "Deluxe Room · 12 - 14 Dec",
      days: [
        { day: "Fri 12", rate: "₹5,380", left: "6 left" },
        { day: "Sat 13", rate: "₹6,200", left: "2 left", highlight: true },
        { day: "Sun 14", rate: "₹4,900", left: "9 left" },
      ],
      cta: "Update all channels",
    },
  },
  cards: [
    { title: "Front office in your hand", description: "Check-in, walk-ins, reservations and room moves." },
    { title: "Rates and inventory on the go", description: "Update rates and stop-sells across every channel." },
    { title: "Housekeeping and maintenance", description: "Room status and tasks, closed from the floor." },
    { title: "Food and beverages", description: "Room service and restaurant orders, posted to the room." },
  ] satisfies Feature[],
};

/* ---------------------------------- Groups --------------------------------- */

export const GROUPS = {
  label: "For chains and tourism corporations",
  title: "Forty properties. One view.",
  points: [
    { title: "Group reports by property", description: "Compare occupancy, ADR and revenue across every property." },
    { title: "One guest record across the group", description: "A guest recognised at one property is recognised at all of them." },
    { title: "Rates and access by property", description: "Each manager sees and changes only what they should." },
    { title: "Central billing and accounts", description: "Consolidated GST and payment reports for head office." },
  ] satisfies CheckItem[],
  cta: { label: "Talk to our group team", href: "/contact" },
  table: {
    title: "Group dashboard · this week",
    columns: ["Property", "Occ.", "ADR", "Revenue"],
    rows: [
      ["Puri Beach Resort", "84%", "₹5,200", "₹14.6L"],
      ["Konark Heritage", "76%", "₹4,600", "₹9.2L"],
      ["Chilika Lake Cottages", "69%", "₹3,900", "₹6.1L"],
      ["Similipal Eco Camp", "58%", "₹3,600", "₹3.4L"],
      ["Bhubaneswar City Hotel", "81%", "₹4,700", "₹11.8L"],
    ],
    total: ["All 40 properties", "71%", "₹4,380", "₹1.12 Cr"],
  },
};

/* ------------------------------- Integrations ------------------------------ */

export const INTEGRATIONS = {
  badge: "Integrations",
  title: "Connected to everything else you run",
  description:
    "The rest of Bookingjini is built in. Payment and hardware partners plug in through our open API, and accounting integrations are on the way.",
  groups: [
    {
      title: "Built into Bookingjini",
      caption: "No setup",
      chips: ["Booking Engine", "Channel Manager", "Revenue Management", "Guest Marketing CRM"],
    },
    { title: "Payments", caption: "Gateways", chips: ["PayU", "Stripe", "Airpay", "Easebuzz"] },
    { title: "Hardware", caption: "At the property", chips: ["POS printers", "Pine Labs", "Razorpay POS"] },
    { title: "Accounting", caption: "Coming soon", chips: ["Export-ready GST reports"] },
  ] satisfies ChipGroup[],
  security: {
    title: "Guest card and data kept safe",
    description: "Staff only see what their role allows.",
    badges: ["ISO 27001 certified", "GST-ready", "SSL"],
  },
};
