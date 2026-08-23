import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/quote";

export const runtime = "nodejs";

/**
 * POST /api/quote — the quote request endpoint.
 *
 * Validation is real. Delivery is stubbed.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │  WIRE THE REAL INTEGRATION HERE                                          │
 * │                                                                          │
 * │  Replace the `console.info` below with whichever you use:                │
 * │                                                                          │
 * │  Email (Resend, Postmark, SendGrid):                                     │
 * │    await resend.emails.send({                                            │
 * │      from: "site@clearpathcleaners.com",                                 │
 * │      to: process.env.QUOTE_INBOX!,                                       │
 * │      subject: `Quote request — ${data.name} (${data.propertyType})`,     │
 * │      text: formatQuote(data),                                            │
 * │    });                                                                   │
 * │                                                                          │
 * │  CRM (HubSpot, Pipedrive, Jobber, Salesforce):                           │
 * │    await fetch(process.env.CRM_WEBHOOK_URL!, {                           │
 * │      method: "POST",                                                     │
 * │      headers: {                                                          │
 * │        "Content-Type": "application/json",                               │
 * │        Authorization: `Bearer ${process.env.CRM_TOKEN}`,                 │
 * │      },                                                                  │
 * │      body: JSON.stringify(data),                                         │
 * │    });                                                                   │
 * │                                                                          │
 * │  Put the secrets in .env.local (see .env.example). Never commit them.    │
 * │  Add a rate limiter (Upstash, or your host's) before going live.        │
 * └──────────────────────────────────────────────────────────────────────────┘
 */
export async function POST(request: Request) {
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

  // ── STUB ────────────────────────────────────────────────────────────────
  // Nothing leaves the server yet. Swap this for the integration above.
  console.info("[quote] new request", {
    receivedAt: new Date().toISOString(),
    propertyType: data.propertyType,
    size: data.size,
    frequency: data.frequency,
    services: data.services,
    name: data.name,
    email: data.email,
    phone: data.phone,
    address: data.address,
    notes: data.notes || undefined,
  });
  // ────────────────────────────────────────────────────────────────────────

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}
