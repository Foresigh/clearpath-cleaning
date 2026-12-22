import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { applicationStatuses, labelFor } from "@/lib/applications";
import { dashboardCounts, listApplications } from "@/lib/data/applications";
import { listEstimates } from "@/lib/data/estimates";
import { optionLabel, propertyTypes } from "@/lib/quote";
import { AdminIcon, type AdminIconName } from "../_components/AdminIcons";
import { AmbientVideo } from "../_components/AmbientVideo";
import {
  btn,
  DatabaseError,
  EmptyState,
  formatDate,
  PageHeader,
  Panel,
  StatusBadge,
} from "../_components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Overview" };

/** Greeting and date for the business's own time zone, not the server's. */
function today() {
  const now = new Date();
  const hour = Number(
    now.toLocaleString("en-US", { timeZone: "America/Boise", hour: "numeric", hour12: false }),
  );
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const date = now.toLocaleDateString("en-US", {
    timeZone: "America/Boise",
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  return { greeting, date };
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default async function AdminOverviewPage() {
  await requireAdmin();

  let data;
  try {
    const [counts, recent, estimates] = await Promise.all([
      dashboardCounts(),
      listApplications({}, 1, 8),
      listEstimates("new", 1, 4),
    ]);
    data = { counts, recent: recent.rows, estimates: estimates.rows };
  } catch (error) {
    return (
      <>
        <PageHeader title="Overview" image="/photography/svc-janitorial.jpg" />
        <DatabaseError error={error} />
      </>
    );
  }

  const { counts } = data;
  const { greeting, date } = today();
  const waiting = counts.new_applications + counts.new_estimates;
  const summary =
    waiting === 0
      ? "Nothing is waiting on you. Everything new has been reviewed."
      : `${plural(counts.new_applications, "new application", "new applications")} and ${plural(
          counts.new_estimates,
          "new estimate request",
          "new estimate requests",
        )} are waiting for a reply.`;

  const stats: { label: string; value: number; href: string; icon: AdminIconName; note: string }[] = [
    { label: "Open jobs", value: counts.open_jobs, href: "/admin/jobs", icon: "jobs", note: "Live on /careers" },
    {
      label: "New applications",
      value: counts.new_applications,
      href: "/admin/applications?status=new",
      icon: "applications",
      note: "Not yet reviewed",
    },
    {
      label: "Total applications",
      value: counts.total_applications,
      href: "/admin/applications",
      icon: "overview",
      note: "All time",
    },
    {
      label: "New estimate requests",
      value: counts.new_estimates,
      href: "/admin/estimates?status=new",
      icon: "estimates",
      note: "Awaiting contact",
    },
  ];

  return (
    <>
      {/* Banner: floor care on loop. */}
      <section className="relative isolate mb-8 overflow-hidden rounded-[1.375rem] bg-brand text-white">
        <AmbientVideo
          src="/video/admin-floor-care.mp4"
          poster="/video/admin-floor-care-poster.jpg"
          className="-z-10 object-[50%_70%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-brand via-brand/85 to-brand/20" />
        <div className="flex min-h-[16rem] flex-col justify-end px-6 pb-8 pt-12 md:px-10 md:pb-10">
          <p className="label-caps text-[0.75rem] text-accent-light">Overview · {date}</p>
          <h1 className="mt-3 font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[3.25rem]">
            {greeting.split(" ")[0]}{" "}
            <span className="serif-accent text-accent-light">{greeting.split(" ").slice(1).join(" ")}.</span>
          </h1>
          <p className="mt-3 max-w-xl text-body text-on-dark">{summary}</p>
          <div className="mt-6 flex flex-wrap gap-3 pr-12">
            <Link href="/admin/jobs/new" className={btn.primary}>
              <AdminIcon name="plus" className="h-4 w-4" />
              Post a job
            </Link>
            <Link
              href="/admin/applications?status=new"
              className={btn.ghostLight}
            >
              Review new applications
            </Link>
          </div>
        </div>
      </section>

      {/* Counts. */}
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label}>
            <Link
              href={s.href}
              className="lift group relative flex h-full flex-col rounded-[1.125rem] border border-[#dfe8ee] bg-white p-4 transition-colors hover:border-[#9fd6cf] sm:p-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-accent">
                  <AdminIcon name={s.icon} className="h-5 w-5" />
                </span>
                <span aria-hidden="true" className="text-[0.6875rem] font-semibold text-warm-grey">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="mt-5 block font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] sm:mt-6 sm:text-[2.75rem]">
                {s.value}
              </span>
              <span className="mt-2 block text-small font-medium">{s.label}</span>
              <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-[0.75rem] text-warm-grey">
                {s.note}
                <AdminIcon
                  name="arrow"
                  className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <Panel
          title="Recent applications"
          flush
          action={
            <Link href="/admin/applications" className={btn.link}>
              View all
            </Link>
          }
        >
          {data.recent.length === 0 ? (
            <div className="p-5 md:p-6">
              <EmptyState image="/photography/process-02.jpg" title="No applications yet">
                Applications from{" "}
                <Link href="/careers" className={btn.link}>
                  the careers page
                </Link>{" "}
                will appear here as they arrive.
              </EmptyState>
            </div>
          ) : (
            <div className="relative overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Status</th>
                    <th>Applied</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.map((a) => (
                    <tr key={a.id}>
                      <td>
                        <Link href={`/admin/applications/${a.id}`} className="font-medium hover:text-accent-deep">
                          {a.first_name} {a.last_name}
                        </Link>
                      </td>
                      <td>{a.job_title ?? "General application"}</td>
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
        </Panel>

        <div className="flex flex-col gap-8">
          <Panel
            title="New estimate requests"
            flush
            action={
              <Link href="/admin/estimates" className={btn.link}>
                View all
              </Link>
            }
          >
            {data.estimates.length === 0 ? (
              <div className="p-5 md:p-6">
                <p className="text-small text-warm-grey">No new requests. You are all caught up.</p>
              </div>
            ) : (
              <ul className="divide-y divide-warm-rule">
                {data.estimates.map((e) => (
                  <li key={e.id}>
                    <Link
                      href="/admin/estimates?status=new"
                      className="flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#f6fafb] md:px-6"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-small font-medium">{e.name}</span>
                        <span className="block truncate text-[0.8125rem] text-warm-grey">
                          {optionLabel(propertyTypes, e.property_type)}
                        </span>
                      </span>
                      <span className="shrink-0 text-[0.75rem] text-warm-grey">
                        {formatDate(e.created_at)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            {[
              { href: "/careers", label: "Careers page", note: "What applicants see", image: "/photography/svc-recurring.jpg" },
              { href: "/contact", label: "Estimate form", note: "What clients fill in", image: "/photography/split-commercial.jpg" },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                target="_blank"
                className="group relative block aspect-[16/9] overflow-hidden rounded-[1.125rem] bg-brand"
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 22rem, (min-width: 640px) 50vw, 100vw"
                  className="photo-grade object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand/90 via-brand/30 to-transparent" />
                <span className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-white">
                  <span>
                    <span className="block text-[0.6875rem] font-semibold text-accent-light">{c.note}</span>
                    <span className="block text-small font-medium">{c.label}</span>
                  </span>
                  <AdminIcon name="website" className="h-4 w-4 shrink-0" />
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
