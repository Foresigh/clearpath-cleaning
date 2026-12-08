import { NextResponse } from "next/server";
import { insertEstimate } from "@/lib/data/estimates";
import { isDatabaseConfigured } from "@/lib/db";
import { quoteSchema } from "@/lib/quote";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

/**
 * POST /api/quote — the "Request a Complimentary Estimate" form.
 *
 * Validates against src/lib/quote.ts (shared with the client form) and stores
 * the request in `estimate_requests`, where it appears under /admin/estimates.
 *
 * To also notify someone by email, add a Resend/Postmark/SendGrid call after
 * the insert below (see .env.example). Keep the insert first so a mail outage
 * never loses a lead.
 */
export async function POST(request: Request) {
  const limit = rateLimit(`quote:${clientIp(request.headers)}`, 10, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { message: "Too many requests. Please wait a few minutes, or call us instead." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(payload);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { message: "Some details need another look.", fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot tripped: accept silently so the bot learns nothing.
  if (data.company) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!isDatabaseConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without a database: log instead of storing.
      console.info("[quote] DATABASE_URL not set — request not stored", {
        name: data.name,
        email: data.email,
        propertyType: data.propertyType,
      });
      return NextResponse.json({ ok: true }, { status: 201 });
    }
    console.error("[quote] DATABASE_URL is not set; cannot store estimate request.");
    return NextResponse.json(
      { message: "We could not save your request right now. Please call us instead." },
      { status: 503 },
    );
  }

  try {
    await insertEstimate(data);
  } catch (err) {
    console.error("[quote] insert failed:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { message: "We could not save your request right now. Please call us instead." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}
