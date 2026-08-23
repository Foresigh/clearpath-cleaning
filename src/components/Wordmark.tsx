import { cn } from "@/lib/cn";

/**
 * Typographic wordmark: a stepped brass path mark beside the name.
 * The mark reads as direction and order — deliberately not a sparkle,
 * a bubble, or a droplet.
 */
export function Wordmark({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "ground";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 leading-none",
        tone === "ink" ? "text-ink" : "text-ground",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 16"
        aria-hidden="true"
        fill="none"
        className="h-[0.72em] w-auto shrink-0 text-brass"
      >
        <path
          d="M1 15h6.5V8.5H15V2h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
      <span className="font-display tracking-[-0.02em]">ClearPath</span>
    </span>
  );
}
