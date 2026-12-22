"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-session";
import { applicationStatuses, type ApplicationStatus } from "@/lib/applications";
import {
  createSessionToken,
  getAuthConfig,
  passwordMatches,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
} from "@/lib/auth";
import { deleteApplication, updateApplication } from "@/lib/data/applications";
import { estimateStatuses, type EstimateStatus, updateEstimate } from "@/lib/data/estimates";
import { createJob, deleteJob, getJob, setJobStatus, updateJob } from "@/lib/data/jobs";
import { isUuid } from "@/lib/db";
import { jobFormSchema, jobStatuses, missingToPublish, type JobStatus } from "@/lib/jobs";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/**
 * Every admin mutation. Each one checks the session itself — the middleware
 * is not relied on as the only gate.
 */

const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
};

/** Only same-site /admin paths are allowed as a post-login destination. */
function safeNext(value: string): string {
  return value.startsWith("/admin") && !value.startsWith("//") && !value.includes("\\")
    ? value
    : "/admin";
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export async function login(formData: FormData) {
  const next = safeNext(str(formData, "next"));
  const back = (error: string) =>
    redirect(`/admin/login?error=${error}&next=${encodeURIComponent(next)}`);

  const ip = clientIp(await headers());
  const limit = rateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
  if (!limit.ok) back("rate");

  const config = getAuthConfig();
  if (!config) back("config");

  if (!(await passwordMatches(str(formData, "password"), config!))) back("invalid");

  (await cookies()).set(SESSION_COOKIE, await createSessionToken(config!), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  redirect(next);
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ── Jobs ─────────────────────────────────────────────────────────────────────

export type JobFormState = { errors?: Record<string, string>; message?: string };

export async function saveJob(_prev: JobFormState, formData: FormData): Promise<JobFormState> {
  await requireAdmin();

  const id = str(formData, "id");
  if (id && !isUuid(id)) return { message: "Unknown job." };

  const parsed = jobFormSchema.safeParse({
    title: str(formData, "title"),
    location: str(formData, "location"),
    employmentType: str(formData, "employmentType"),
    schedule: str(formData, "schedule"),
    payRange: str(formData, "payRange"),
    summary: str(formData, "summary"),
    description: str(formData, "description"),
    responsibilities: str(formData, "responsibilities"),
    requirements: str(formData, "requirements"),
    status: str(formData, "status"),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { errors, message: "Some fields are incomplete. They are marked in red." };
  }

  let savedId: string;
  const created = !id;
  if (id) {
    const job = await updateJob(id, parsed.data);
    if (!job) return { message: "That job no longer exists." };
    savedId = job.id;
  } else {
    savedId = (await createJob(parsed.data)).id;
  }

  revalidatePath("/careers", "layout");
  revalidatePath("/admin", "layout");
  redirect(`/admin/jobs/${savedId}?saved=${created ? "created" : "1"}`);
}

export async function changeJobStatus(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const status = str(formData, "status") as JobStatus;
  if (!isUuid(id) || !jobStatuses.some((s) => s.value === status)) return;
  if (status === "open") {
    // Publishing from the list must meet the same bar as the form.
    const job = await getJob(id);
    if (!job) redirect("/admin/jobs");
    if (Object.keys(missingToPublish(job)).length > 0) redirect(`/admin/jobs/${id}?incomplete=1`);
  }
  await setJobStatus(id, status);
  revalidatePath("/careers", "layout");
  revalidatePath("/admin", "layout");
  redirect(`/admin/jobs?updated=${encodeURIComponent(status)}`);
}

export async function removeJob(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  if (!isUuid(id)) return;
  await deleteJob(id);
  revalidatePath("/careers", "layout");
  revalidatePath("/admin", "layout");
  redirect("/admin/jobs?deleted=1");
}

// ── Applications ─────────────────────────────────────────────────────────────

export async function saveApplication(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const status = str(formData, "status") as ApplicationStatus;
  if (!isUuid(id) || !applicationStatuses.some((s) => s.value === status)) return;
  await updateApplication(id, status, str(formData, "adminNotes").slice(0, 10_000));
  revalidatePath("/admin", "layout");
  redirect(`/admin/applications/${id}?saved=1`);
}

export async function removeApplication(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  if (!isUuid(id)) return;
  await deleteApplication(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/applications?deleted=1");
}

// ── Estimate requests ────────────────────────────────────────────────────────

export async function saveEstimate(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const status = str(formData, "status") as EstimateStatus;
  if (!isUuid(id) || !estimateStatuses.some((s) => s.value === status)) return;
  await updateEstimate(id, status, str(formData, "adminNotes").slice(0, 10_000));
  revalidatePath("/admin", "layout");
  // Return to the same filtered page, with a confirmation.
  const filter = str(formData, "filter");
  const page = Number.parseInt(str(formData, "page"), 10);
  const sp = new URLSearchParams();
  if (estimateStatuses.some((s) => s.value === filter)) sp.set("status", filter);
  if (page > 1) sp.set("page", String(page));
  sp.set("saved", id);
  redirect(`/admin/estimates?${sp}#estimate-${id}`);
}
