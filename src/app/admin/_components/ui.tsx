import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Dashboard primitives in the site's "Clear Path" language: rounded white
 * cards on a pale ground, teal actions, Bricolage headings.
 */

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-small font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

export const btn = {
  primary: `${base} bg-accent text-white hover:bg-accent-deep`,
  secondary: `${base} border-[1.5px] border-line bg-white text-ink hover:border-accent hover:text-accent-deep`,
  danger: `${base} border-[1.5px] border-red-700/40 bg-white text-red-800 hover:bg-red-50`,
  /** On dark photography/video. */
  light: `${base} bg-white text-ink hover:text-accent-deep`,
  ghostLight: `${base} border border-white/40 bg-white/12 text-white backdrop-blur-sm hover:bg-white/22`,
  link: "text-small font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent",
};

export const input =
  "w-full rounded-[0.6875rem] border-[1.5px] border-[#c9d3dc] bg-[#f8fafb] px-3.5 py-2.5 text-small text-ink transition-colors placeholder:text-warm-grey hover:border-warm-grey/60 focus:border-accent focus:bg-white";

/** Small field or column label. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("text-[0.75rem] font-semibold text-warm-grey", className)}>{children}</span>;
}

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  image,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  eyebrow?: string;
  /** A photograph from /public/photography: renders the header as a banner. */
  image?: string;
}) {
  if (image) {
    return (
      <div className="relative mb-8 overflow-hidden rounded-[1.375rem] bg-brand">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) min(76rem, calc(100vw - 21rem)), 100vw"
          className="photo-grade object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-brand via-brand/90 to-brand/35" />
        <div className="relative flex min-h-[13.5rem] flex-col justify-end gap-6 px-5 pb-8 pt-14 md:px-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="label-caps text-[0.75rem] text-accent-light">
              {eyebrow ?? "Clear Path — Admin"}
            </p>
            <h1 className="mt-3 font-display text-[2.25rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-white md:text-[2.75rem]">
              {title}
            </h1>
            {description && <p className="mt-3 text-small text-on-dark-muted">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    );
  }
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="label-caps text-[0.75rem] text-accent">{eyebrow}</p>}
        <h1 className="mt-1.5 font-display text-[2.25rem] font-extrabold leading-tight tracking-[-0.03em]">{title}</h1>
        {description && <p className="mt-2 text-small text-warm-grey">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
  flush = false,
}: {
  title?: string;
  /** A link or control shown at the right of the title bar. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  /** No inner padding, for tables that run edge to edge. */
  flush?: boolean;
}) {
  return (
    <section className={cn("overflow-hidden rounded-[1.25rem] border border-[#dfe8ee] bg-white", className)}>
      {title && (
        <div className="flex items-center justify-between gap-4 border-b border-warm-rule px-5 py-4 md:px-6">
          <h2 className="font-display text-[1.125rem] font-bold tracking-[-0.015em] text-ink">
            {title}
          </h2>
          {action}
        </div>
      )}
      <div className={cn(!flush && "p-5 md:p-6")}>{children}</div>
    </section>
  );
}

const badgeTones: Record<string, string> = {
  new: "bg-mint text-accent-deep",
  open: "bg-mint text-accent-deep",
  reviewing: "bg-amber-50 text-amber-800",
  interview: "bg-sky-50 text-sky-800",
  offer: "bg-violet-50 text-violet-800",
  hired: "bg-emerald-50 text-emerald-800",
  contacted: "bg-sky-50 text-sky-800",
  rejected: "bg-stone-100 text-stone-700",
  closed: "bg-stone-100 text-stone-700",
  draft: "bg-stone-100 text-stone-700",
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.75rem] font-semibold capitalize",
        badgeTones[status] ?? badgeTones.draft,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label ?? status}
    </span>
  );
}

/** ok = success (green, with a check); warn = needs attention; error = something failed. */
export function Notice({
  children,
  tone = "ok",
}: {
  children: ReactNode;
  tone?: "ok" | "warn" | "error";
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "mb-6 flex items-start gap-3 rounded-[0.875rem] border px-4 py-3.5 text-small",
        tone === "ok" && "border-[#abefc6] bg-success-bg text-ink",
        tone === "warn" && "border-amber-200 bg-amber-50 text-ink",
        tone === "error" && "border-[#f4c7c3] bg-danger-bg text-ink",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-bold text-white",
          tone === "ok" && "bg-success",
          tone === "warn" && "bg-amber-600",
          tone === "error" && "bg-danger",
        )}
      >
        {tone === "ok" ? (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        ) : (
          "!"
        )}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** An empty list, with a photograph so it reads as a pause rather than an error. */
export function EmptyState({
  image,
  title,
  children,
}: {
  image: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[11rem_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[0.875rem]">
        <Image src={image} alt="" fill sizes="11rem" className="photo-grade object-cover" />
      </div>
      <div>
        <p className="font-display text-[1.25rem] font-bold tracking-[-0.015em]">{title}</p>
        {children && <div className="mt-2 text-small text-warm-grey">{children}</div>}
      </div>
    </div>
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
