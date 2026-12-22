import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/admin-session";
import {
  applicationStatuses,
  availabilityOptions,
  desiredHoursOptions,
  labelFor,
  referralOptions,
} from "@/lib/applications";
import { getApplication, listResumes } from "@/lib/data/applications";
import { isUuid } from "@/lib/db";
import { removeApplication, saveApplication } from "../../../actions";
import { ConfirmButton, SubmitButton } from "../../../_components/ConfirmButton";
import {
  btn,
  DatabaseError,
  formatDate,
  input,
  Notice,
  PageHeader,
  Panel,
  StatusBadge,
} from "../../../_components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Application" };

const yesNo = (v: boolean) => (v ? "Yes" : "No");

function formatBytes(n: number) {
  return n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export default async function ApplicationDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  if (!isUuid(id)) notFound();

  let data;
  try {
    const [app, resumes] = await Promise.all([getApplication(id), listResumes(id)]);
    data = { app, resumes };
  } catch (error) {
    return (
      <>
        <PageHeader title="Application" />
        <DatabaseError error={error} />
      </>
    );
  }
  const { app, resumes } = data;
  if (!app) notFound();

  const rows: [string, ReactNode][] = [
    [
      "Position",
      app.job_id ? (
        <Link href={`/admin/jobs/${app.job_id}`} className="underline underline-offset-4">
          {app.job_title}
        </Link>
      ) : (
        "General application"
      ),
    ],
    ["Email", <a key="e" href={`mailto:${app.email}`} className="underline underline-offset-4">{app.email}</a>],
    ["Phone", <a key="p" href={`tel:${app.phone.replace(/[^\d+]/g, "")}`} className="underline underline-offset-4">{app.phone}</a>],
    ["City", app.city],
    ["Availability", app.availability.map((a) => labelFor(availabilityOptions, a)).join(", ") || "—"],
    ["Desired hours", labelFor(desiredHoursOptions, app.desired_hours)],
    ["Earliest start date", app.start_date ?? "—"],
    ["Reliable transportation", yesNo(app.has_transportation)],
    ["Authorized to work in the U.S.", yesNo(app.authorized_to_work)],
    ["Consents to a background check", yesNo(app.background_check_ok)],
    ["Years of cleaning experience", String(app.years_experience)],
    ["How they heard about us", app.referral_source ? labelFor(referralOptions, app.referral_source) : "—"],
    ["Applied", formatDate(app.created_at, true)],
    ["Last updated", formatDate(app.updated_at, true)],
  ];

  return (
    <>
      <PageHeader
        title={`${app.first_name} ${app.last_name}`}
        eyebrow="Applications — Applicant"
        description={<StatusBadge status={app.status} label={labelFor(applicationStatuses, app.status)} />}
        actions={
          <Link href="/admin/applications" className={btn.secondary}>
            Back to applications
          </Link>
        }
      />
      {sp.saved && <Notice>Saved.</Notice>}

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-6">
          <Panel title="Applicant">
            <dl className="grid gap-x-6 gap-y-3 text-small sm:grid-cols-[14rem_1fr]">
              {rows.map(([term, value]) => (
                <div key={term} className="contents">
                  <dt className="text-warm-grey">{term}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel title="Experience summary">
            <p className="whitespace-pre-wrap text-small">{app.experience_summary || "—"}</p>
          </Panel>

          <Panel title="Note from the applicant">
            <p className="whitespace-pre-wrap text-small">{app.cover_note || "—"}</p>
          </Panel>

          <Panel title="Resume">
            {resumes.length === 0 ? (
              <p className="text-small text-warm-grey">No resume uploaded.</p>
            ) : (
              <ul className="flex flex-col gap-2 text-small">
                {resumes.map((r) => (
                  <li key={r.id}>
                    <a href={`/api/admin/resumes/${r.id}`} className={btn.secondary} download>
                      Download {r.filename}
                    </a>{" "}
                    <span className="text-warm-grey">{formatBytes(r.size_bytes)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="flex flex-col gap-6">
          <Panel title="Review">
            <form action={saveApplication} className="flex flex-col gap-4">
              <input type="hidden" name="id" value={app.id} />
              <div>
                <label htmlFor="status" className="block text-small font-medium">
                  Status
                </label>
                <select id="status" name="status" defaultValue={app.status} className={`mt-2 ${input}`}>
                  {applicationStatuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="adminNotes" className="block text-small font-medium">
                  Admin notes
                </label>
                <p className="mt-1 text-[0.8125rem] text-warm-grey">Internal only. Never shown to the applicant.</p>
                <textarea
                  id="adminNotes"
                  name="adminNotes"
                  rows={8}
                  defaultValue={app.admin_notes}
                  className={`mt-2 ${input}`}
                />
              </div>
              <SubmitButton className={btn.primary}>Save</SubmitButton>
            </form>
          </Panel>

          <Panel title="Delete">
            <p className="mb-4 text-small text-warm-grey">
              Permanently removes this application and its resume.
            </p>
            <form action={removeApplication}>
              <input type="hidden" name="id" value={app.id} />
              <ConfirmButton
                className={btn.danger}
                message="Permanently delete this application and its resume?"
              >
                Delete application
              </ConfirmButton>
            </form>
          </Panel>
        </div>
      </div>
    </>
  );
}
