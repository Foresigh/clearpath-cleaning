import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-session";
import { estimateStatuses, listEstimates } from "@/lib/data/estimates";
import { frequencies, optionLabel, propertyTypes, serviceOptions, sizeRanges } from "@/lib/quote";
import { saveEstimate } from "../../actions";
import { SubmitButton } from "../../_components/ConfirmButton";
import {
  btn,
  DatabaseError,
  EmptyState,
  formatDate,
  input,
  PageHeader,
  Pagination,
  StatusBadge,
} from "../../_components/ui";
import { cn } from "@/lib/cn";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Estimate requests" };

const PAGE_SIZE = 20;

export default async function AdminEstimatesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const rawStatus = typeof params.status === "string" ? params.status : "";
  const status = estimateStatuses.some((s) => s.value === rawStatus) ? rawStatus : undefined;
  const page = Math.max(1, Number.parseInt(String(params.page ?? "1"), 10) || 1);

  let data;
  try {
    data = await listEstimates(status, page, PAGE_SIZE);
  } catch (error) {
    return (
      <>
        <PageHeader title="Estimate requests" />
        <DatabaseError error={error} />
      </>
    );
  }

  const tabs = [{ value: "", label: "All" }, ...estimateStatuses];

  return (
    <>
      <PageHeader
        title="Estimate requests"
        eyebrow="04 — Clients"
        image="/photography/split-commercial.jpg"
        description="Submissions from the Request a Complimentary Estimate form on /contact."
      />

      <nav aria-label="Filter by status" className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = (status ?? "") === t.value;
          return (
            <Link
              key={t.value}
              href={t.value ? `/admin/estimates?status=${t.value}` : "/admin/estimates"}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-full border-[1.5px] px-4 py-2 text-small font-semibold transition-colors",
                active
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-warm-grey hover:border-accent hover:text-ink",
              )}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>

      {data.rows.length === 0 ? (
        <div className="border border-warm-rule bg-white p-5 md:p-6">
          <EmptyState image="/photography/entry-hall.jpg" title="No estimate requests here yet">
            Requests from the estimate form on{" "}
            <Link href="/contact" className={btn.link}>
              the contact page
            </Link>{" "}
            will appear here.
          </EmptyState>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {data.rows.map((r) => (
            <li key={r.id} id={`estimate-${r.id}`} className="scroll-mt-6 overflow-hidden rounded-[1.25rem] border border-[#dfe8ee] bg-white p-5 transition-colors hover:border-[#9fd6cf] md:p-6">
              <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-[1.25rem] font-semibold">{r.name}</h2>
                    <StatusBadge status={r.status} />
                    <span className="text-[0.75rem] text-warm-grey">{formatDate(r.created_at, true)}</span>
                  </div>
                  <dl className="mt-4 grid gap-x-6 gap-y-2.5 border-t border-warm-rule pt-4 text-small sm:grid-cols-[9rem_1fr] [&_dt]:font-semibold [&_dt]:text-[0.75rem] [&_dt]:leading-[1.6rem]">
                    <dt className="text-warm-grey">Email</dt>
                    <dd className="break-words">
                      <a href={`mailto:${r.email}`} className="underline underline-offset-4">{r.email}</a>
                    </dd>
                    <dt className="text-warm-grey">Phone</dt>
                    <dd>
                      <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`} className="underline underline-offset-4">{r.phone}</a>
                    </dd>
                    <dt className="text-warm-grey">Address</dt>
                    <dd className="break-words">{r.address}</dd>
                    <dt className="text-warm-grey">Property</dt>
                    <dd>
                      {optionLabel(propertyTypes, r.property_type)} · {optionLabel(sizeRanges, r.size)}
                    </dd>
                    <dt className="text-warm-grey">Frequency</dt>
                    <dd>{optionLabel(frequencies, r.frequency)}</dd>
                    <dt className="text-warm-grey">Services</dt>
                    <dd>{r.services.map((s) => optionLabel(serviceOptions, s)).join(", ")}</dd>
                    {r.notes && (
                      <>
                        <dt className="text-warm-grey">Notes</dt>
                        <dd className="whitespace-pre-wrap break-words">{r.notes}</dd>
                      </>
                    )}
                  </dl>
                </div>
                <form action={saveEstimate} className="flex flex-col gap-3 rounded-[0.875rem] bg-ground-deep p-4">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="filter" value={status ?? ""} />
                  <input type="hidden" name="page" value={page} />
                  {params.saved === r.id && (
                    <p role="status" className="flex items-center gap-2 border-l-[3px] border-success bg-success-bg px-3 py-2 text-small font-medium text-success">
                      Saved successfully.
                    </p>
                  )}
                  <div>
                    <label htmlFor={`status-${r.id}`} className="block text-[0.8125rem] font-semibold">
                      Status
                    </label>
                    <select
                      id={`status-${r.id}`}
                      name="status"
                      defaultValue={r.status}
                      className={`mt-2 ${input}`}
                    >
                      {estimateStatuses.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`notes-${r.id}`} className="block text-[0.8125rem] font-semibold">
                      Admin notes
                    </label>
                    <textarea
                      id={`notes-${r.id}`}
                      name="adminNotes"
                      rows={3}
                      defaultValue={r.admin_notes}
                      className={`mt-2 ${input}`}
                    />
                  </div>
                  <SubmitButton className={btn.primary}>Save</SubmitButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Pagination
        page={page}
        pageSize={PAGE_SIZE}
        total={data.total}
        hrefFor={(p) => `/admin/estimates?${new URLSearchParams({ ...(status ? { status } : {}), page: String(p) })}`}
      />
    </>
  );
}
