import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Functional dashboard primitives. Deliberately plain; separate from the marketing system. */

export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 bg-brand px-4 py-2 text-small font-medium text-ground hover:bg-brand-deep disabled:opacity-50",
  secondary:
    "inline-flex items-center justify-center gap-2 border border-ink/25 bg-ground px-4 py-2 text-small font-medium text-ink hover:border-accent disabled:opacity-50",
  danger:
    "inline-flex items-center justify-center gap-2 border border-red-700/40 bg-ground px-4 py-2 text-small font-medium text-red-800 hover:bg-red-50 disabled:opacity-50",
  link: "text-small font-medium text-ink underline underline-offset-4 hover:text-accent-deep",
};

export const input =
  "w-full border border-warm-rule bg-ground px-3 py-2 text-small text-ink focus:border-accent-deep";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-[2rem] leading-tight">{title}</h1>
        {description && <p className="mt-2 text-small text-warm-grey">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border border-warm-rule bg-ground p-5 md:p-6", className)}>
      {title && <h2 className="mb-4 text-small font-medium uppercase tracking-wide">{title}</h2>}
      {children}
    </section>
  );
}

const badgeTones: Record<string, string> = {
  new: "bg-amber-100 text-amber-900",
  open: "bg-emerald-100 text-emerald-900",
  reviewing: "bg-sky-100 text-sky-900",
  interview: "bg-indigo-100 text-indigo-900",
  offer: "bg-violet-100 text-violet-900",
  hired: "bg-emerald-100 text-emerald-900",
  contacted: "bg-sky-100 text-sky-900",
  rejected: "bg-stone-200 text-stone-800",
  closed: "bg-stone-200 text-stone-800",
  draft: "bg-stone-100 text-stone-700",
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-[0.75rem] font-medium uppercase tracking-wide",
        badgeTones[status] ?? "bg-stone-100 text-stone-700",
      )}
    >
      {label ?? status}
    </span>
  );
}

export function Notice({ children, tone = "ok" }: { children: ReactNode; tone?: "ok" | "error" }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "mb-6 border-l-2 px-4 py-3 text-small",
        tone === "error" ? "border-red-700 bg-red-50 text-red-900" : "border-brand bg-ground text-ink",
      )}
    >
      {children}
    </p>
  );
}

export function Pagination({
  page,
  pageSize,
  total,
  hrefFor,
}: {
  page: number;
  pageSize: number;
  total: number;
  hrefFor: (page: number) => string;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-small">
      <span className="text-warm-grey">
        Page {page} of {pages} · {total} total
      </span>
      <span className="flex gap-3">
        {page > 1 ? (
          <Link href={hrefFor(page - 1)} className={btn.secondary}>
            Previous
          </Link>
        ) : null}
        {page < pages ? (
          <Link href={hrefFor(page + 1)} className={btn.secondary}>
            Next
          </Link>
        ) : null}
      </span>
    </nav>
  );
}

export function formatDate(d: Date | string | null | undefined, withTime = false): string {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleString("en-US", {
    timeZone: "America/Boise",
    year: "numeric",
    month: "short",
    day: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

/** Shown when DATABASE_URL is missing or the database cannot be reached. */
export function DatabaseError({ error }: { error: unknown }) {
  // Messages usually end in a full stop; drop it so the sentence below adds exactly one.
  const message = (error instanceof Error ? error.message : String(error)).replace(/\.$/, "");
  return (
    <Notice tone="error">
      The database is unavailable: {message}. Check <code>DATABASE_URL</code> and that migrations
      have run (<code>npm run db:migrate</code>).
    </Notice>
  );
}
