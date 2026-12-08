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
  formatDate,
  Notice,
  PageHeader,
  Panel,
  StatusBadge,
} from "../../_components/ui";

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
      description="Open jobs are listed on /careers. Drafts and closed jobs are hidden."
      actions={
        <Link href="/admin/jobs/new" className={btn.primary}>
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

      <Panel>
        {jobs.length === 0 ? (
          <p className="text-small text-warm-grey">
            No jobs yet. <Link href="/admin/jobs/new" className={btn.link}>Create the first one</Link>.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-small">
              <thead className="text-warm-grey">
                <tr className="border-b border-warm-rule">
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
                  <tr key={job.id} className="border-b border-warm-rule align-top last:border-0">
                    <td className="py-3 pr-4">
                      <Link href={`/admin/jobs/${job.id}`} className="font-medium underline underline-offset-4">
                        {job.title}
                      </Link>
                      <span className="block text-[0.8125rem] text-warm-grey">/careers/{job.slug}</span>
                    </td>
                    <td className="py-3 pr-4">{employmentTypeLabel(job.employment_type)}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="py-3 pr-4">
                      <Link href={`/admin/applications?job=${job.id}`} className="underline underline-offset-4">
                        {job.application_count}
                      </Link>
                      {job.new_count > 0 && <span className="text-warm-grey"> ({job.new_count} new)</span>}
                    </td>
                    <td className="py-3 pr-4">{formatDate(job.updated_at)}</td>
                    <td className="py-3">
                      <form action={changeJobStatus} className="flex gap-2">
                        <input type="hidden" name="id" value={job.id} />
                        <label htmlFor={`status-${job.id}`} className="sr-only">
                          Status for {job.title}
                        </label>
                        <select
                          id={`status-${job.id}`}
                          name="status"
                          defaultValue={job.status}
                          className="border border-warm-rule bg-ground px-2 py-1"
                        >
                          {jobStatuses.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <SubmitButton className={btn.secondary} pendingLabel="…">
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
