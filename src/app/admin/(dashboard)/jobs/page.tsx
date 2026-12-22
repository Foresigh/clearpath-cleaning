import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { listAllJobs } from "@/lib/data/jobs";
import { employmentTypeLabel, jobStatuses } from "@/lib/jobs";
import { changeJobStatus } from "../../actions";
import { SubmitButton } from "../../_components/ConfirmButton";
import {
  btn,
  DatabaseError,
  EmptyState,
  formatDate,
  Notice,
  PageHeader,
  Panel,
  StatusBadge,
} from "../../_components/ui";
import { AdminIcon } from "../../_components/AdminIcons";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Jobs" };

export default async function AdminJobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;

  const header = (
    <PageHeader
      title="Jobs"
      eyebrow="02 — Hiring"
      image="/photography/svc-janitorial.jpg"
      description="Open jobs are listed on /careers. Drafts and closed jobs are hidden."
      actions={
        <Link href="/admin/jobs/new" className={btn.primary}>
          <AdminIcon name="plus" className="h-4 w-4" />
          New job
        </Link>
      }
    />
  );

  let jobs;
  try {
    jobs = await listAllJobs();
  } catch (error) {
    return (
      <>
        {header}
        <DatabaseError error={error} />
      </>
    );
  }

  return (
    <>
      {header}
      {params.deleted && <Notice>Job deleted. Its applications were kept as general applications.</Notice>}
      {typeof params.updated === "string" && (
        <Notice>
          <strong className="font-semibold">Status updated.</strong>{" "}
          {params.updated === "open"
            ? "The job is now live on the careers page."
            : "The job is no longer listed on the careers page."}
        </Notice>
      )}

      <Panel title={`${jobs.length} ${jobs.length === 1 ? "job" : "jobs"}`} flush>
        {jobs.length === 0 ? (
          <div className="p-5 md:p-6">
            <EmptyState image="/photography/process-01.jpg" title="No jobs posted yet">
              Post the first opening and it will appear on the careers page as soon as it is open.{" "}
              <Link href="/admin/jobs/new" className={btn.link}>Create a job</Link>
            </EmptyState>
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th className="py-2 pr-4 font-medium">Title</th>
                  <th className="py-2 pr-4 font-medium">Type</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">Applications</th>
                  <th className="py-2 pr-4 font-medium">Updated</th>
                  <th className="py-2 font-medium">Change status</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <Link href={`/admin/jobs/${job.id}`} className="font-medium hover:text-accent-deep">
                        {job.title}
                      </Link>
                      <span className="mt-0.5 block text-[0.75rem] text-warm-grey">/careers/{job.slug}</span>
                    </td>
                    <td>{employmentTypeLabel(job.employment_type)}</td>
                    <td>
                      <StatusBadge status={job.status} />
                    </td>
                    <td>
                      <Link href={`/admin/applications?job=${job.id}`} className="underline underline-offset-4">
                        {job.application_count}
                      </Link>
                      {job.new_count > 0 && <span className="text-warm-grey"> ({job.new_count} new)</span>}
                    </td>
                    <td>{formatDate(job.updated_at)}</td>
                    <td>
                      <form action={changeJobStatus} className="flex gap-2">
                        <input type="hidden" name="id" value={job.id} />
                        <label htmlFor={`status-${job.id}`} className="sr-only">
                          Status for {job.title}
                        </label>
                        <select
                          id={`status-${job.id}`}
                          name="status"
                          defaultValue={job.status}
                          className="rounded-lg border-[1.5px] border-line bg-white px-2 py-1.5 text-small"
                        >
                          {jobStatuses.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <SubmitButton className={`${btn.secondary} px-3 py-1.5`} pendingLabel="…">
                          Update
                        </SubmitButton>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
