/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR BUSINESS DETAILS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything the AI could not invent lives here. Change it once and it updates
 *  the header, footer, every page's copy, the JSON-LD schema, and the metadata.
 *
 *  ⚠️  PLACEHOLDER VALUES — replace before launch.
 *      Search the repo for "PLACEHOLDER" to find the rest.
 */

export const site = {
  name: "ClearPath Cleaning",
  legalName: "ClearPath Cleaning Services, LLC",
  tagline: "Order, kept.",
  domain: "clearpathcleaners.com",
  url: "https://clearpathcleaners.com",

  // ── Contact ───────────────────────────────────────────────────────────────
  phone: "(208) 850-1062",
  phoneHref: "tel:+12088501062",
  email: "hello@clearpathcleaners.com", // PLACEHOLDER

  // ── Location & service area ───────────────────────────────────────────────
  // PLACEHOLDER metro. Swapping `city`/`region` updates copy + LocalBusiness schema.
  address: {
    street: "950 West Bannock Street, Suite 400", // PLACEHOLDER
    city: "Boise",
    region: "ID",
    regionName: "Idaho",
    postalCode: "83702", // PLACEHOLDER
    country: "US",
    latitude: 43.6166, // PLACEHOLDER
    longitude: -116.2023, // PLACEHOLDER
  },
  metro: "Treasure Valley",
  serviceAreas: [
    "North End",
    "East End",
    "Warm Springs",
    "Harris Ranch",
    "Boise Highlands",
    "Eagle",
    "Meridian",
    "Downtown Boise",
  ],

  // ── Credentials (list only what is true) ──────────────────────────────────
  yearsInBusiness: 14, // PLACEHOLDER
  founded: 2012, // PLACEHOLDER
  credentials: ["Licensed", "Bonded", "Insured"], // PLACEHOLDER

  // ── Hours ─────────────────────────────────────────────────────────────────
  hours: [
    { days: "Monday – Friday", time: "7:00a – 6:00p" },
    { days: "Saturday", time: "8:00a – 2:00p" },
    { days: "Sunday", time: "Closed" },
  ],
  // Machine-readable form for JSON-LD.
  openingHoursSpec: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "18:00" },
    { days: ["Saturday"], opens: "08:00", closes: "14:00" },
  ],

  // ── Pricing ───────────────────────────────────────────────────────────────
  // Shown as starting-at figures. Luxury buyers read hidden pricing as a
  // haggling setup — keep these current or remove the PriceNote component.
  pricing: {
    residentialFrom: 265, // per visit, USD — PLACEHOLDER
    residentialNote: "Recurring service, homes to 3,000 sq ft.",
    commercialFrom: 0.12, // per sq ft / month, USD — PLACEHOLDER
    commercialNote: "Nightly janitorial, 5,000 sq ft minimum.",
  },

  // ── Social proof ──────────────────────────────────────────────────────────
  rating: { value: 4.9, count: 212 }, // PLACEHOLDER — must reflect real reviews

  social: {
    instagram: "https://instagram.com/clearpathcleaners", // PLACEHOLDER
    linkedin: "https://linkedin.com/company/clearpathcleaners", // PLACEHOLDER
  },
} as const;

export type Site = typeof site;

/** "(208) 850-1062" → digits only, for tel: links built at runtime. */
export const phoneDigits = site.phone.replace(/\D/g, "");
