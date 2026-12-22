import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { applicationFiltersFrom } from "@/lib/admin-filters";
import { applicationStatuses, labelFor } from "@/lib/applications";
import { listApplications } from "@/lib/data/applications";
import { listJobOptions } from "@/lib/data/jobs";
import {
  btn,
  DatabaseError,
  EmptyState,
  formatDate,
  input,
  Notice,
  PageHeader,
  Pagination,
  Panel,
  StatusBadge,
} from "../../_components/ui";
import { AdminIcon } from "../../_components/AdminIcons";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Applications" };

const PAGE_SIZE = 25;

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const filters = applicationFiltersFrom(params);

  const qs = (extra: Record<string, string | number | undefined>) => {
    const sp = new URLSearchParams();
    const merged = { job: filters.job, status: filters.status, q: filters.q, ...extra };
    for (const [k, v] of Object.entries(merged)) if (v !== undefined && v !== "") sp.set(k, String(v));
    const s = sp.toString();
    return s ? `?${s}` : "";
  };

  let data;
  try {
    const [list, jobs] = await Promise.all([
      listApplications(filters, filters.page, PAGE_SIZE),
      listJobOptions(),
    ]);
    data = { ...list, jobs };
  } catch (error) {
    return (
      <>
        <PageHeader title="Applications" />
        <DatabaseError error={error} />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Applications"
        eyebrow="03 — Applicants"
        image="/photography/process-02.jpg"
        description="Everyone who applied through the careers page, newest first."
        actions={
          <a href={`/api/admin/applications/export${qs({})}`} className={btn.secondary}>
            <AdminIcon name="download" className="h-4 w-4" />
            Export CSV
          </a>
        }
      />
      {params.deleted && <Notice>Application deleted.</Notice>}

      <Panel title="Filter" className="mb-6">
        <form method="get" className="grid gap-4 md:grid-cols-[1fr_1fr_2fr_auto] md:items-end">
          <div>
            <label htmlFor="f-job" className="block text-[0.8125rem] font-semibold">
              Position
            </label>
            <select id="f-job" name="job" defaultValue={filters.job ?? ""} className={`mt-2 ${input}`}>
              <option value="">All positions</option>
              <option value="general">General applications</option>
              {data.jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                  {j.status !== "open" ? ` (${j.status})` : ""}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-status" className="block text-[0.8125rem] font-semibold">
              Status
            </label>
            <select
              id="f-status"
              name="status"
              defaultValue={filters.status ?? ""}
              className={`mt-2 ${input}`}
            >
              <option value="">All statuses</option>
              {applicationStatuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-q" className="block text-[0.8125rem] font-semibold">
              Search name, email or phone
            </label>
            <input
              id="f-q"
              name="q"
              type="search"
              defaultValue={filters.q ?? ""}
              className={`mt-2 ${input}`}
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" className={btn.primary}>
              Filter
            </button>
            <Link href="/admin/applications" className={btn.secondary}>
              Reset
            </Link>
          </div>
        </form>
      </Panel>

      <Panel title={`${data.total} ${data.total === 1 ? "application" : "applications"}`} flush>
        {data.rows.length === 0 ? (
          <div className="p-5 md:p-6">
            <EmptyState image="/photography/res-bedroom.jpg" title="No applications match">
              Try another position or status, or reset the filters.
            </EmptyState>
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th className="py-2 pr-4 font-medium">Name</th>
                  <th className="py-2 pr-4 font-medium">Position</th>
                  <th className="py-2 pr-4 font-medium">City</th>
                  <th className="py-2 pr-4 font-medium">Contact</th>
                  <th className="py-2 pr-4 font-medium">Resume</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 font-medium">Applied</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <Link
                        href={`/admin/applications/${a.id}`}
                        className="font-medium hover:text-accent-deep"
                      >
                        {a.first_name} {a.last_name}
                      </Link>
                    </td>
                    <td>{a.job_title ?? "General application"}</td>
                    <td>{a.city}</td>
                    <td>
                      <span className="block">{a.email}</span>
                      <span className="block text-[0.75rem] text-warm-grey">{a.phone}</span>
                    </td>
                    <td>{a.resume_count > 0 ? "Yes" : "—"}</td>
                    <td>
                      <StatusBadge status={a.status} label={labelFor(applicationStatuses, a.status)} />
                    </td>
                    <td className="whitespace-nowrap text-warm-grey">{formatDate(a.created_at, true)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="px-5 pb-5 md:px-6">
        <Pagination
          page={filters.page}
          pageSize={PAGE_SIZE}
          total={data.total}
          hrefFor={(page) => `/admin/applications${qs({ page })}`}
        />
        </div>
      </Panel>
    </>
  );
}
