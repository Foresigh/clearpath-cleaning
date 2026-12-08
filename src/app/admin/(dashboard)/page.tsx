import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { applicationStatuses, labelFor } from "@/lib/applications";
import { dashboardCounts, listApplications } from "@/lib/data/applications";
import { DatabaseError, formatDate, PageHeader, Panel, StatusBadge } from "../_components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Overview" };

export default async function AdminOverviewPage() {
  await requireAdmin();

  let data;
  try {
    const [counts, recent] = await Promise.all([
      dashboardCounts(),
      listApplications({}, 1, 10),
    ]);
    data = { counts, recent: recent.rows };
  } catch (error) {
    return (
      <>
        <PageHeader title="Overview" />
        <DatabaseError error={error} />
      </>
    );
  }

  const stats = [
    { label: "Open jobs", value: data.counts.open_jobs, href: "/admin/jobs" },
    { label: "New applications", value: data.counts.new_applications, href: "/admin/applications?status=new" },
    { label: "Total applications", value: data.counts.total_applications, href: "/admin/applications" },
    { label: "New estimate requests", value: data.counts.new_estimates, href: "/admin/estimates?status=new" },
  ];

  return (
    <>
      <PageHeader title="Overview" />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link
              href={s.href}
              className="block border border-warm-rule bg-ground p-5 hover:border-accent"
            >
              <span className="block text-small text-warm-grey">{s.label}</span>
              <span className="mt-2 block font-display text-[2.25rem] leading-none">{s.value}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Panel title="Recent applications" className="mt-8">
        {data.recent.length === 0 ? (
          <p className="text-small text-warm-grey">No applications yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-small">
              <thead className="text-warm-grey">
                <tr className="border-b border-warm-rule">
                  <th className="py-2 pr-4 font-medium">Name</th>
                  <th className="py-2 pr-4 font-medium">Position</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 font-medium">Applied</th>
                </tr>
              </thead>
              <tbody>
                {data.recent.map((a) => (
                  <tr key={a.id} className="border-b border-warm-rule last:border-0">
                    <td className="py-2 pr-4">
                      <Link href={`/admin/applications/${a.id}`} className="underline underline-offset-4">
                        {a.first_name} {a.last_name}
                      </Link>
                    </td>
                    <td className="py-2 pr-4">{a.job_title ?? "General application"}</td>
                    <td className="py-2 pr-4">
                      <StatusBadge status={a.status} label={labelFor(applicationStatuses, a.status)} />
                    </td>
                    <td className="py-2">{formatDate(a.created_at, true)}</td>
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
