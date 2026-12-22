import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-session";
import { getJob } from "@/lib/data/jobs";
import { isUuid } from "@/lib/db";
import { removeJob } from "../../../actions";
import { ConfirmButton } from "../../../_components/ConfirmButton";
import { JobForm } from "../../../_components/JobForm";
import { btn, DatabaseError, formatDate, Notice, PageHeader, Panel, StatusBadge } from "../../../_components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Edit job" };

export default async function EditJobPage({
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

  let job;
  try {
    job = await getJob(id);
  } catch (error) {
    return (
      <>
        <PageHeader title="Edit job" />
        <DatabaseError error={error} />
      </>
    );
  }
  if (!job) notFound();

  return (
    <>
      <PageHeader
        title={job.title}
        eyebrow="Jobs — Edit posting"
        description={
          <>
            <StatusBadge status={job.status} /> · /careers/{job.slug} · created{" "}
            {formatDate(job.created_at)}
            {job.published_at && <> · first published {formatDate(job.published_at)}</>}
          </>
        }
        actions={
          <>
            {job.status === "open" && (
              <Link href={`/careers/${job.slug}`} className={btn.secondary} target="_blank">
                View on site
              </Link>
            )}
            <Link href={`/admin/applications?job=${job.id}`} className={btn.secondary}>
              Applications
            </Link>
            <Link href="/admin/jobs" className={btn.secondary}>
              Back to jobs
            </Link>
          </>
        }
      />
      {sp.saved === "created" && (
        <Notice>
          <strong className="font-semibold">Job posted successfully.</strong>{" "}
          {job.status === "open" ? (
            <>
              It is live on the careers page.{" "}
              <Link href={`/careers/${job.slug}`} target="_blank" className={btn.link}>
                View it
              </Link>
            </>
          ) : (
            "It is saved as a draft. Set the status to Open when it is ready to publish."
          )}
        </Notice>
      )}
      {sp.saved === "1" && (
        <Notice>
          <strong className="font-semibold">Changes saved successfully.</strong>{" "}
          {job.status === "open" ? "The careers page is up to date." : null}
        </Notice>
      )}
      {sp.incomplete && (
        <Notice tone="warn">
          <strong className="font-semibold">This job is not complete yet, so it was not published.</strong>{" "}
          Fill in the fields marked in red, set the status to Open and save.
        </Notice>
      )}

      <Panel>
        <JobForm job={job} highlightMissing={Boolean(sp.incomplete)} />
      </Panel>

      <Panel title="Danger zone" className="mt-8">
        <p className="mb-4 text-small text-warm-grey">
          Deleting a job keeps its applications; they become general applications. To stop
          accepting applications but keep the record, set the status to Closed instead.
        </p>
        <form action={removeJob}>
          <input type="hidden" name="id" value={job.id} />
          <ConfirmButton
            className={btn.danger}
            message={`Delete "${job.title}"? This cannot be undone.`}
          >
            Delete job
          </ConfirmButton>
        </form>
      </Panel>
    </>
  );
}
