import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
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
  tone?: "light" | "recessed" | "dark" | "brand-deep" | "accent";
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
    accent: "bg-accent text-white",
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
   EYEBROW — the section label: small, bold, tracked caps in teal.
   Numbered eyebrows read "02 — Commercial cleaning services".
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
  tone?: "light" | "dark" | "accent";
  className?: string;
  id?: string;
}) {
  const tones = { light: "text-accent", dark: "text-accent-light", accent: "text-on-accent" } as const;
  return (
    <p
      id={id}
      className={cn(
        "label-caps",
        tones[tone],
        className,
      )}
    >
      {number && <>{number} — </>}
      {children}
    </p>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   BUTTON — rounded, one teal fill. No gradients.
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
  "inline-flex items-center justify-center gap-2.5 rounded-(--radius-control) font-sans font-semibold " +
  "transition-[background-color,color,border-color,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "disabled:opacity-45 disabled:pointer-events-none";

const buttonSizes = {
  md: "px-5 py-3.5 text-small",
  lg: "px-7 py-[1.0625rem] text-[1rem]",
} as const;

const buttonVariants = {
  primary: "bg-accent text-white hover:bg-accent-deep",
  secondary: "border-[1.5px] border-line bg-white text-ink hover:border-accent hover:text-accent-deep",
  ghost: "text-ink hover:text-accent-deep px-0",
  "on-dark": "bg-white text-ink hover:bg-mint",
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

/** Text link with the animated accent underline. */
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
   CARD — a rounded white block with a soft border.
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
        "flex flex-col rounded-(--radius-card) p-7 md:p-9",
        tone === "dark"
          ? "border border-on-dark/15 bg-brand-deep"
          : "border border-line bg-white",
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
  tone?: "light" | "dark" | "accent";
  className?: string;
}) {
  const tones = { light: "bg-warm-rule", dark: "bg-on-dark/20", accent: "bg-accent/70" } as const;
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
        "media-zoom relative overflow-hidden rounded-(--radius-card)",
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

/**
 * Sets each sentence of a short line ("Your Space. Our Responsibility.") on
 * its own line. The space is kept before each break so the text still reads
 * as two sentences to screen readers, search engines and copy-paste.
 */
export function Lines({ text }: { text: string }) {
  const parts = text.split(/(?<=\.)\s+/);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={part}>
          {i > 0 && (
            <>
              {" "}
              <br />
            </>
          )}
          {part}
        </Fragment>
      ))}
    </>
  );
}
