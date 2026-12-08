/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR BUSINESS DETAILS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Change it once and it updates the header, footer, every page's copy, the
 *  JSON-LD schema, and the metadata.
 *
 *  Only facts the client has supplied belong here. Anything still marked
 *  PLACEHOLDER must be confirmed or replaced before launch.
 */

export const site = {
  name: "Clear Path Commercial & Residential Cleaning",
  shortName: "Clear Path",
  tagline: "Beyond Cleaning. Complete Care for Your Space.",
  // Client text was cut off after "A Clearer"; "Path." completes it — confirm with the client.
  signOff: "A Cleaner Space. A Clearer Path.",
  domain: "clearpathcleaners.com", // PLACEHOLDER — confirm the production domain
  // Overridable per environment (e.g. a Railway preview URL) via NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://clearpathcleaners.com").replace(/\/$/, ""), // PLACEHOLDER default

  // ── Contact ───────────────────────────────────────────────────────────────
  phone: "(208) 850-1062",
  phoneHref: "tel:+12088501062",
  email: "hello@clearpathcleaners.com", // PLACEHOLDER — client has not supplied a business email yet

  // ── Service area ──────────────────────────────────────────────────────────
  metro: "Treasure Valley",
  region: "ID",
  regionName: "Idaho",
  serviceAreas: ["Boise", "Meridian", "Eagle", "Star", "Nampa", "Caldwell", "Kuna"],
} as const;

export type Site = typeof site;

/** "(208) 850-1062" → digits only, for tel: links built at runtime. */
export const phoneDigits = site.phone.replace(/\D/g, "");

/** "Boise, Meridian, … and Kuna" */
export function serviceAreaList(): string {
  const areas = [...site.serviceAreas];
  return `${areas.slice(0, -1).join(", ")} and ${areas.at(-1)}`;
}
