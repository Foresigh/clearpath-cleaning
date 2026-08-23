import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ─────────────────────────────────────────────────────────────────────────────
   SECTION — the page rhythm. Handles vertical padding, gutters, dark bands,
   and the hairline rule that divides one section from the next.
   ───────────────────────────────────────────────────────────────────────────── */

export function Section({
  children,
  className,
  tone = "light",
  rule = false,
  id,
  as: Tag = "section",
  bleed = false,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "recessed" | "dark" | "brand-deep";
  rule?: boolean;
  id?: string;
  as?: "section" | "div" | "footer" | "header";
  bleed?: boolean;
  labelledBy?: string;
}) {
  const tones = {
    light: "bg-ground text-ink",
    recessed: "bg-ground-deep text-ink",
    dark: "bg-brand text-on-dark",
    "brand-deep": "bg-brand-deep text-on-dark",
  } as const;

  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        tones[tone],
        rule && "border-t border-warm-rule",
        "py-(--spacing-section)",
        className,
      )}
    >
      <div className={cn(!bleed && "px-(--spacing-gutter)")}>{children}</div>
    </Tag>
  );
}

/** The 12-column grid. Children position themselves with col-span utilities. */
export function Grid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-4 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-8", className)}>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   EYEBROW — uppercase, 11px, 0.14em tracking, warm grey. Optionally numbered.
   ───────────────────────────────────────────────────────────────────────────── */

export function Eyebrow({
  children,
  number,
  tone = "light",
  className,
  id,
}: {
  children: ReactNode;
  number?: string;
  tone?: "light" | "dark";
  className?: string;
  id?: string;
}) {
  return (
    <p
      id={id}
      className={cn(
        "flex items-center gap-3 text-eyebrow font-medium uppercase",
        tone === "dark" ? "text-on-dark-muted" : "text-warm-grey",
        className,
      )}
    >
      {number && (
        <>
          <span className={tone === "dark" ? "text-brass-light" : "text-brass-deep"}>{number}</span>
          <span
            aria-hidden="true"
            className={cn("h-px w-8", tone === "dark" ? "bg-brass/60" : "bg-warm-rule")}
          />
        </>
      )}
      {children}
    </p>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   BUTTON — three weights. No gradients, no full-brass fills.
   ───────────────────────────────────────────────────────────────────────────── */

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "on-dark";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 font-sans font-medium " +
  "transition-[background-color,color,border-color,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "disabled:opacity-45 disabled:pointer-events-none";

const buttonSizes = {
  md: "px-6 py-3 text-small",
  lg: "px-8 py-4 text-small",
} as const;

const buttonVariants = {
  primary: "bg-brand text-ground hover:bg-brand-deep",
  secondary: "border border-ink/25 text-ink hover:border-brass hover:bg-ink/[0.03]",
  ghost: "text-ink hover:text-brass-deep px-0",
  "on-dark": "bg-ground text-brand hover:bg-on-dark",
} as const;

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = cn(buttonBase, buttonSizes[size], buttonVariants[variant], className);

  if (href) {
    const external =
      href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return (
        <a href={href} className={classes} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

/** Text link with the animated brass underline. */
export function TextLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const classes = cn(
    "link-underline inline-block font-medium",
    tone === "dark" ? "text-on-dark" : "text-ink",
    className,
  );
  const external =
    href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  return external ? (
    <a href={href} className={classes}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   CARD — a bordered editorial block. Never a drop shadow.
   ───────────────────────────────────────────────────────────────────────────── */

export function Card({
  children,
  className,
  tone = "light",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        "flex flex-col p-7 md:p-9",
        tone === "dark"
          ? "border border-on-dark/15 bg-brand-deep"
          : "border border-warm-rule bg-ground",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** A 1px warm-grey hairline. The only divider on the site. */
export function Rule({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark" | "brass";
  className?: string;
}) {
  const tones = { light: "bg-warm-rule", dark: "bg-on-dark/20", brass: "bg-brass/70" } as const;
  return <div aria-hidden="true" className={cn("h-px w-full", tones[tone], className)} />;
}

/* ─────────────────────────────────────────────────────────────────────────────
   PHOTO SLOT — a correctly-proportioned placeholder carrying real alt text.
   Swap for <Image> when photography lands; see README.
   ───────────────────────────────────────────────────────────────────────────── */

export function PhotoSlot({
  alt,
  src,
  ratio = "4/5",
  tone = "light",
  className,
  note,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  /** Descriptive alt text. Must describe the actual image, not the ideal one. */
  alt: string;
  /** Path under /public. Omit to render the tonal placeholder instead. */
  src?: string;
  ratio?: "4/5" | "3/2" | "1/1" | "16/9" | "3/4" | "5/4";
  tone?: "light" | "dark";
  className?: string;
  /** Art-direction note for the photographer. Never shown to visitors. */
  note?: string;
  /** Set on above-the-fold images so they are not lazy-loaded. */
  priority?: boolean;
  sizes?: string;
}) {
  const [w, h] = ratio.split("/").map(Number);

  return (
    <figure
      className={cn(
        "media-zoom relative overflow-hidden",
        !src && (tone === "dark" ? "photo-placeholder-dark" : "photo-placeholder"),
        className,
      )}
      style={{ aspectRatio: `${w} / ${h}` }}
      data-art-direction={note}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="media-zoom-target object-cover photo-grade"
          />
          {/* Unifies stock photography from many sources into one warm system. */}
          <span aria-hidden="true" className="photo-wash absolute inset-0" />
        </>
      ) : (
        <div className="media-zoom-target absolute inset-0" />
      )}
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}

/** Lede paragraph — the one oversized paragraph per section. */
export function Lede({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-[52ch] text-lede",
        tone === "dark" ? "text-on-dark-muted" : "text-warm-grey",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Body prose at the 68ch measure the type spec calls for. */
export function Prose({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-[68ch] space-y-5 text-body",
        tone === "dark" ? "text-on-dark-muted" : "text-warm-grey",
        className,
      )}
    >
      {children}
    </div>
  );
}
