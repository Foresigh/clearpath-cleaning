import { z } from "zod";

/** Client-safe job definitions. Database access lives in src/lib/data/jobs.ts. */

export const employmentTypes = [
  { value: "full-time", label: "Full-time", schema: "FULL_TIME" },
  { value: "part-time", label: "Part-time", schema: "PART_TIME" },
  { value: "contract", label: "Contract", schema: "CONTRACTOR" },
  { value: "seasonal", label: "Seasonal", schema: "TEMPORARY" },
] as const;

export const jobStatuses = [
  { value: "draft", label: "Draft" },
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
] as const;

export type EmploymentType = (typeof employmentTypes)[number]["value"];
export type JobStatus = (typeof jobStatuses)[number]["value"];

export type Job = {
  id: string;
  slug: string;
  title: string;
  location: string;
  employment_type: EmploymentType;
  schedule: string;
  pay_range: string | null;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  status: JobStatus;
  created_at: Date;
  updated_at: Date;
  published_at: Date | null;
};

export function employmentTypeLabel(value: string): string {
  return employmentTypes.find((t) => t.value === value)?.label ?? value;
}

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

/** One item per non-empty line. */
const lines = z
  .string()
  .max(10_000)
  .transform((v) =>
    v
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s*[-*•]\s*/, "").trim())
      .filter(Boolean),
  )
  .pipe(z.array(z.string().max(500)).max(50, "Keep it to 50 lines or fewer."));

/** Fields a job must have before it can be open (listed on /careers). */
export const requiredToPublish = {
  location: "Enter where the work is before publishing.",
  schedule: "Enter the schedule before publishing.",
  summary: "Write a short summary before publishing.",
  description: "Write a description before publishing.",
} as const;

/** The fields still missing before this job can be published, with their messages. */
export function missingToPublish(job: {
  location: string;
  schedule: string;
  summary: string;
  description: string;
}): Record<string, string> {
  const missing: Record<string, string> = {};
  for (const [key, message] of Object.entries(requiredToPublish)) {
    if (!job[key as keyof typeof requiredToPublish].trim()) missing[key] = message;
  }
  return missing;
}

/** The admin job form. Responsibilities/requirements arrive as one-item-per-line text. */
export const jobFormSchema = z.object({
  title: z.string().trim().min(3, "Enter a job title.").max(150),
  location: z.string().trim().max(150).default(""),
  employmentType: z.enum(values(employmentTypes), {
    errorMap: () => ({ message: "Choose an employment type." }),
  }),
  schedule: z.string().trim().max(150).default(""),
  payRange: z.string().trim().max(100).default(""),
  summary: z.string().trim().max(500).default(""),
  description: z.string().trim().max(20_000).default(""),
  responsibilities: lines,
  requirements: lines,
  status: z.enum(values(jobStatuses), { errorMap: () => ({ message: "Choose a status." }) }),
}).superRefine((job, ctx) => {
  // A draft can be saved half-written; an open job is on /careers, so it must be complete.
  if (job.status !== "open") return;
  for (const [key, message] of Object.entries(requiredToPublish)) {
    if (!job[key as keyof typeof requiredToPublish]) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: [key], message });
    }
  }
});

export type JobFormInput = z.infer<typeof jobFormSchema>;

/** "Commercial Cleaning Technician (Evenings)" → "commercial-cleaning-technician-evenings" */
export function slugify(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "position";
}
