import { cn } from "@/lib/cn";

/**
 * The "Plan" wordmark: a room drawn in plan — walls in ink, a cobalt door
 * swing and a cobalt path leading in — beside the name set in condensed caps.
 * Optionally followed by a mono descriptor, like a title block on a drawing.
 */
export function Wordmark({
  className,
  tone = "ink",
  descriptor = false,
}: {
  className?: string;
  tone?: "ink" | "ground";
  /** Show "Commercial & Residential Cleaning" beside the name (wide screens). */
  descriptor?: boolean;
}) {
  const onDark = tone === "ground";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 leading-none",
        onDark ? "text-white" : "text-ink",
        className,
      )}
    >
      <svg
        viewBox="0 0 34 34"
        aria-hidden="true"
        fill="none"
        strokeWidth="2"
        className="h-[1.55em] w-auto shrink-0"
      >
        <path d="M3 31V3h28v28H17" stroke="currentColor" />
        <path
          d="M17 31a14 14 0 0 1 14-14"
          strokeDasharray="3 3"
          className={onDark ? "stroke-accent-light" : "stroke-accent"}
        />
        <path d="M17 31V17h14" className={onDark ? "stroke-accent-light" : "stroke-accent"} />
      </svg>
      <span className="font-display font-semibold uppercase tracking-[0.04em] whitespace-nowrap">
        Clear Path
      </span>
      {descriptor && (
        <span
          className={cn(
            "hidden border-l pl-3 font-mono text-[0.8125rem] leading-[1.3] xl:block",
            onDark ? "border-on-dark/30 text-on-dark-muted" : "border-warm-rule text-warm-grey",
          )}
        >
          Commercial &amp;
          <br />
          Residential Cleaning
        </span>
      )}
    </span>
  );
}
