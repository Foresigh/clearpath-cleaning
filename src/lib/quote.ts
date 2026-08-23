import { z } from "zod";

/**
 * One schema, shared by the client form and the /api/quote route, so the
 * browser and the server can never disagree about what a valid request is.
 */

export const propertyTypes = [
  { value: "home", label: "Home", hint: "Single-family, townhome, or condo" },
  { value: "office", label: "Office", hint: "Class A, professional, or coworking" },
  { value: "medical", label: "Medical suite", hint: "Practice, dental, or outpatient" },
  { value: "retail", label: "Retail", hint: "Boutique, showroom, or gallery" },
  { value: "property", label: "Multi-property", hint: "Portfolio or property management" },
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
  { value: "nightly", label: "Nightly", hint: "Five to seven visits a week" },
  { value: "weekly", label: "Weekly", hint: "The most common choice" },
  { value: "biweekly", label: "Every other week" },
  { value: "monthly", label: "Monthly" },
  { value: "one-time", label: "One time", hint: "Deep clean, move, or build-out" },
  { value: "unsure", label: "Recommend something" },
] as const;

export const serviceOptions = [
  { value: "recurring", label: "Recurring housekeeping" },
  { value: "deep", label: "Deep clean" },
  { value: "move", label: "Move-in / move-out" },
  { value: "post-construction", label: "Post-construction" },
  { value: "janitorial", label: "Janitorial" },
  { value: "floor-care", label: "Floor care" },
  { value: "windows", label: "Interior glass" },
  { value: "unsure", label: "Not sure — advise us" },
] as const;

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [string, ...string[]];

export const quoteSchema = z.object({
  propertyType: z.enum(values(propertyTypes)),
  size: z.enum(values(sizeRanges)),
  frequency: z.enum(values(frequencies)),
  services: z.array(z.enum(values(serviceOptions))).min(1, "Choose at least one service."),
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s().+-]{10,}$/, "Please enter a phone number we can reach you on."),
  address: z.string().trim().min(5, "Please enter the property address."),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  /**
   * Honeypot. Real people never fill this; bots almost always do.
   * Deliberately permissive: rejecting it here would return a 422 and tell the
   * bot exactly which field caught it. The route accepts the request and
   * discards it instead — see src/app/api/quote/route.ts.
   */
  company: z.string().optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
