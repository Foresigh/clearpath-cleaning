import { NextResponse } from "next/server";
import {
  applicationFromFormData,
  applicationSchema,
  fieldErrorsFrom,
  RESUME_MAX_BYTES,
} from "@/lib/applications";
import { insertApplication } from "@/lib/data/applications";
import { getOpenJobById } from "@/lib/data/jobs";
import { isDatabaseConfigured } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { checkResume } from "@/lib/resume";

export const runtime = "nodejs";

/** Resume cap plus generous room for the text fields and multipart framing. */
const MAX_BODY_BYTES = RESUME_MAX_BYTES + 512 * 1024;

/**
 * POST /api/applications — careers application (multipart/form-data).
 * Validates with the shared zod schema, checks the resume by size and magic
 * bytes, then stores the application and resume in one transaction.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`apply:${clientIp(request.headers)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { message: "Too many applications from this connection. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        message: "Your application is too large to upload.",
        fieldErrors: { resume: "Your resume must be 5 MB or smaller." },
      },
      { status: 413 },
    );
  }

  if (!(request.headers.get("content-type") || "").includes("multipart/form-data")) {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  // Honeypot: accept silently so bots learn nothing.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = applicationSchema.safeParse(applicationFromFormData(formData));
  const resume = await checkResume(formData.get("resume"));

  const fieldErrors = parsed.success ? {} : fieldErrorsFrom(parsed.error);
  if (resume.ok === false) fieldErrors.resume = resume.error;
  if (!parsed.success || resume.ok === false) {
    return NextResponse.json(
      { message: "Some details need another look.", fieldErrors },
      { status: 422 },
    );
  }

  if (!isDatabaseConfigured()) {
    console.error("[applications] DATABASE_URL is not set; cannot store application.");
    return NextResponse.json(
      { message: "Online applications are temporarily unavailable. Please call us instead." },
      { status: 503 },
    );
  }

  const data = parsed.data;

  try {
    let jobId: string | null = null;
    if (data.jobId) {
      const job = await getOpenJobById(data.jobId);
      if (!job) {
        return NextResponse.json(
          {
            message:
              "This position is no longer accepting applications. You can submit a general application instead.",
          },
          { status: 422 },
        );
      }
      jobId = job.id;
    }

    await insertApplication(
      data,
      jobId,
      resume.ok === true
        ? { filename: resume.filename, mime: resume.kind.mime, bytes: resume.bytes }
        : null,
    );
  } catch (err) {
    console.error("[applications] insert failed:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { message: "We could not save your application right now. Please try again shortly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}
