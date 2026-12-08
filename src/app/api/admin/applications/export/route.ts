import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/admin-session";
import { applicationFiltersFrom } from "@/lib/admin-filters";
import {
  applicationStatuses,
  availabilityOptions,
  desiredHoursOptions,
  labelFor,
  referralOptions,
} from "@/lib/applications";
import { csvRow } from "@/lib/csv";
import { exportApplications } from "@/lib/data/applications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const yesNo = (v: boolean) => (v ? "Yes" : "No");

/** GET /api/admin/applications/export?job=&status=&q= — CSV of matching applications. */
export async function GET(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const filters = applicationFiltersFrom(new URL(request.url).searchParams);
  const rows = await exportApplications(filters);

  const header = [
    "Application ID",
    "Applied",
    "Status",
    "Position",
    "First name",
    "Last name",
    "Email",
    "Phone",
    "City",
    "Availability",
    "Desired hours",
    "Earliest start",
    "Reliable transportation",
    "Authorized to work",
    "Background check OK",
    "Years experience",
    "Experience summary",
    "Referral source",
    "Cover note",
    "Admin notes",
    "Resume on file",
  ];

  const lines = [
    csvRow(header),
    ...rows.map((r) =>
      csvRow([
        r.id,
        r.created_at,
        labelFor(applicationStatuses, r.status),
        r.job_title ?? "General application",
        r.first_name,
        r.last_name,
        r.email,
        r.phone,
        r.city,
        r.availability.map((a) => labelFor(availabilityOptions, a)),
        labelFor(desiredHoursOptions, r.desired_hours),
        r.start_date ?? "",
        yesNo(r.has_transportation),
        yesNo(r.authorized_to_work),
        yesNo(r.background_check_ok),
        r.years_experience,
        r.experience_summary,
        r.referral_source ? labelFor(referralOptions, r.referral_source) : "",
        r.cover_note,
        r.admin_notes,
        yesNo(r.resume_count > 0),
      ]),
    ),
  ];

  const date = new Date().toISOString().slice(0, 10);
  // BOM so Excel opens UTF-8 correctly; CRLF per RFC 4180.
  return new Response(`\uFEFF${lines.join("\r\n")}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="applications-${date}.csv"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
