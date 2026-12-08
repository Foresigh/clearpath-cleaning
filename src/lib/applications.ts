import { z } from "zod";

/**
 * Client-safe application definitions, shared by the careers form and the
 * /api/applications route so the two cannot disagree. Database access lives in
 * src/lib/data/applications.ts.
 */

export const availabilityOptions = [
  { value: "weekday-mornings", label: "Weekday mornings" },
  { value: "weekday-afternoons", label: "Weekday afternoons" },
  { value: "weekday-evenings", label: "Weekday evenings" },
  { value: "overnight", label: "Overnight" },
  { value: "weekends", label: "Weekends" },
] as const;

export const desiredHoursOptions = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "flexible", label: "Flexible — either works" },
] as const;

export const referralOptions = [
  { value: "indeed", label: "Indeed" },
  { value: "job-board", label: "Another job board" },
  { value: "search", label: "Google or another search engine" },
  { value: "social", label: "Social media" },
  { value: "friend", label: "A friend or employee referral" },
  { value: "other", label: "Other" },
] as const;

export const applicationStatuses = [
  { value: "new", label: "New" },
  { value: "reviewing", label: "Reviewing" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "hired", label: "Hired" },
  { value: "rejected", label: "Rejected" },
] as const;

export type ApplicationStatus = (typeof applicationStatuses)[number]["value"];

export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function labelFor(list: readonly { value: string; label: string }[], value: string) {
  return list.find((o) => o.value === value)?.label ?? value;
}

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

const yesNo = (message: string) =>
  z.enum(["yes", "no"], { errorMap: () => ({ message }) }).transform((v) => v === "yes");

export const applicationSchema = z.object({
  jobId: z.string().uuid().optional().or(z.literal("")),
  firstName: z.string().trim().min(1, "Please enter your first name.").max(100),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(100),
  email: z.string().trim().max(320).email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(40, "Please enter a phone number we can reach you on.")
    .regex(/^[\d\s().+-]{10,}$/, "Please enter a phone number we can reach you on."),
  city: z.string().trim().min(2, "Please enter the city you live in.").max(100),
  availability: z
    .array(z.enum(values(availabilityOptions)))
    .min(1, "Choose at least one time you are available."),
  desiredHours: z.enum(values(desiredHoursOptions), {
    errorMap: () => ({ message: "Choose the hours you are looking for." }),
  }),
  startDate: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))),
      "Please enter a valid date.",
    )
    .optional(),
  hasTransportation: yesNo("Please let us know whether you have reliable transportation."),
  authorizedToWork: yesNo("Please let us know whether you are authorized to work in the U.S."),
  backgroundCheckOk: yesNo("Please let us know whether you consent to a background check."),
  yearsExperience: z.preprocess(
    (v) => (v === "" || v === undefined ? 0 : v),
    z.coerce
      .number({ invalid_type_error: "Enter a number of years." })
      .int("Enter a whole number of years.")
      .min(0, "Enter 0 or more years.")
      .max(60, "Enter 60 years or fewer."),
  ),
  experienceSummary: z.string().trim().max(3000, "Keep this under 3,000 characters.").optional(),
  referralSource: z.enum(values(referralOptions)).optional().or(z.literal("")),
  coverNote: z.string().trim().max(3000, "Keep this under 3,000 characters.").optional(),
  consent: z.literal("yes", {
    errorMap: () => ({ message: "Please confirm the information you provided is accurate." }),
  }),
  /** Honeypot. Accepted silently by the route if filled — never surfaced as an error. */
  website: z.string().max(500).optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

/** FormData → plain object for applicationSchema (files are handled separately). */
export function applicationFromFormData(fd: FormData): Record<string, unknown> {
  // Missing text fields become "" so the friendly min-length messages apply
  // instead of zod's generic "Required".
  const obj: Record<string, unknown> = Object.fromEntries(
    ["firstName", "lastName", "email", "phone", "city", "desiredHours", "consent"].map((k) => [k, ""]),
  );
  for (const [key, value] of fd.entries()) {
    if (typeof value !== "string") continue;
    if (key === "availability") continue;
    obj[key] = value;
  }
  obj.availability = fd.getAll("availability").filter((v): v is string => typeof v === "string");
  return obj;
}

/** First message per field, keyed by field name. */
export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
