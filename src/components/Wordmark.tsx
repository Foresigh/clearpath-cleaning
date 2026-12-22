import { cn } from "@/lib/cn";

/**
 * The "Pathway C" mark: a heavy C whose opening is crossed by a curving road,
 * dashed down the middle, ending in a four-point sparkle. A clear path out of
 * the C, and the spark of a clean space at the end of it.
 *
 * `tone="light"` is for white grounds, `tone="dark"` for the navy bands.
 */
export function LogoMark({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const ring = dark ? "#ffffff" : "#0b1f33";
  const road = dark ? "#5fdccb" : "#14a89a";
  const gap = dark ? "#0b1f33" : "#ffffff";
  return (
    <svg viewBox="0 0 66 64" aria-hidden="true" className={cn("h-auto shrink-0", className)}>
      <path
        d="M40.33 17.46A19.5 19.5 0 1 0 45.37 46"
        fill="none"
        stroke={ring}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M18 53C24 43 34 36.5 46 27.4 49.9 24.4 52.3 20.6 53.5 16.6L55.3 17.3C54.7 21.6 52.3 26.4 48.9 30.4 41.5 39 35.6 45.4 32.6 53Z"
        fill={road}
        stroke={gap}
        strokeWidth="2.2"
        paintOrder="stroke"
        strokeLinejoin="round"
      />
      <path
        d="M25.3 51.8C30.6 43.2 38.2 37.6 47.4 28.9 50.8 25.6 53 21.6 54.4 17.2"
        fill="none"
        stroke={gap}
        strokeWidth="1.15"
        strokeDasharray="2.4 2.6"
        strokeLinecap="round"
      />
      <path
        d="M56.5 2.5c.85 5.2 2.8 7.15 8 8-5.2.85-7.15 2.8-8 8-.85-5.2-2.8-7.15-8-8 5.2-.85 7.15-2.8 8-8z"
        fill={road}
      />
    </svg>
  );
}

export function Wordmark({
  className,
  tone = "light",
  descriptor = false,
  markClassName,
}: {
  className?: string;
  tone?: "light" | "dark";
  /** Show "Commercial & Residential Cleaning" under the name. */
  descriptor?: boolean;
  markClassName?: string;
}) {
  const dark = tone === "dark";
  return (
    <span className={cn("inline-flex items-center gap-3 leading-none", className)}>
      <LogoMark tone={tone} className={cn("w-[2.75rem]", markClassName)} />
      <span className="flex flex-col gap-[0.2em]">
        <span
          className={cn(
            "whitespace-nowrap font-display text-[1.375rem] font-bold tracking-[-0.02em]",
            dark ? "text-white" : "text-ink",
          )}
        >
          Clear <span className={dark ? "text-accent-light" : "text-accent"}>Path</span>
        </span>
        {descriptor && (
          <span
            className={cn(
              "hidden whitespace-nowrap text-[0.59375rem] font-semibold tracking-[0.14em] sm:block",
              dark ? "text-on-dark-muted" : "text-warm-grey",
            )}
          >
            COMMERCIAL &amp; RESIDENTIAL CLEANING
          </span>
        )}
      </span>
    </span>
  );
}
