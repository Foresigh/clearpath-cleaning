import { z } from "zod";

/**
 * One schema, shared by the client form and the /api/quote route, so the
 * browser and the server can never disagree about what a valid request is.
 */

export const propertyTypes = [
  { value: "corporate-office", label: "Corporate office", hint: "Or professional building" },
  { value: "retail", label: "Retail", hint: "Store or showroom" },
  { value: "church", label: "Church", hint: "Or religious facility" },
  { value: "fitness", label: "Fitness center" },
  { value: "apartment-community", label: "Apartment community", hint: "Including common areas" },
  { value: "financial", label: "Financial institution" },
  { value: "salon", label: "Salon or business suite" },
  { value: "property-management", label: "Property management facility" },
  { value: "home", label: "Home or apartment", hint: "Residential cleaning" },
  { value: "other", label: "Something else", hint: "Tell us in the notes" },
] as const;

export const sizeRanges = [
  { value: "under-1500", label: "Under 1,500 sq ft" },
  { value: "1500-3000", label: "1,500 – 3,000 sq ft" },
  { value: "3000-6000", label: "3,000 – 6,000 sq ft" },
  { value: "6000-15000", label: "6,000 – 15,000 sq ft" },
  { value: "over-15000", label: "Over 15,000 sq ft" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const frequencies = [
  { value: "daily", label: "Daily or several times a week" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Every other week" },
  { value: "monthly", label: "Monthly" },
  { value: "one-time", label: "One time", hint: "Deep clean, move, or post-construction" },
  { value: "unsure", label: "Recommend something" },
] as const;

export const serviceOptions = [
  { value: "janitorial", label: "Routine janitorial" },
  { value: "deep", label: "Deep cleaning" },
  { value: "carpet", label: "Carpet cleaning" },
  { value: "windows", label: "Interior window cleaning" },
  { value: "floor-care", label: "Detailed floor care" },
  { value: "move", label: "Move-in / move-out cleaning" },
  { value: "post-construction", label: "Post-construction cleaning" },
  { value: "supply", label: "Facility supply management" },
  { value: "standard-home", label: "Standard home cleaning" },
  { value: "recurring", label: "Recurring housekeeping" },
  { value: "unsure", label: "Not sure — advise us" },
] as const;

/** value → label lookup for the admin views. */
export function optionLabel(list: readonly { value: string; label: string }[], value: string) {
  return list.find((o) => o.value === value)?.label ?? value;
}

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [string, ...string[]];

export const quoteSchema = z.object({
  propertyType: z.enum(values(propertyTypes)),
  size: z.enum(values(sizeRanges)),
  frequency: z.enum(values(frequencies)),
  services: z.array(z.enum(values(serviceOptions))).min(1, "Choose at least one service."),
  name: z.string().trim().min(2, "Please enter your name.").max(200),
  email: z.string().trim().max(320).email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(40, "Please enter a phone number we can reach you on.")
    .regex(/^[\d\s().+-]{10,}$/, "Please enter a phone number we can reach you on."),
  address: z.string().trim().min(5, "Please enter the property address.").max(500),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  /**
   * Honeypot. Real people never fill this; bots almost always do.
   * Deliberately permissive: rejecting it here would return a 422 and tell the
   * bot exactly which field caught it. The route accepts the request and
   * discards it instead — see src/app/api/quote/route.ts.
   */
  company: z.string().max(500).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
