import Link from "next/link";
import type { ReactNode } from "react";
import { estimate, standard } from "@/config/copy";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icons";
import { FadeUp } from "./Motion";
import { Button, Eyebrow, Grid, Lede, Section } from "./ui";

/* ─────────────────────────────────────────────────────────────────────────────
   STANDARD BAR — the six Clear Path commitments as icon-and-text pairs.
   Replaces the old credentials bar: only client-supplied claims appear here.
   ───────────────────────────────────────────────────────────────────────────── */

export function StandardBar({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "border-y px-(--spacing-gutter) py-8 md:py-10",
        dark ? "border-on-dark/15 bg-brand text-on-dark" : "border-warm-rule bg-ground text-ink",
      )}
    >
      <h2 className="sr-only">{standard.heading}</h2>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 md:gap-x-8 xl:grid-cols-6">
        {standard.commitments.map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            <Icon
              name={item.icon}
              className={cn("mt-0.5 h-5 w-5 shrink-0", dark ? "text-accent-light" : "text-accent-deep")}
            />
            <div>
              <p className="text-small font-medium leading-snug">{item.title}</p>
              <p
                className={cn(
                  "mt-1 text-[0.8125rem] leading-snug",
                  dark ? "text-on-dark-muted" : "text-warm-grey",
                )}
              >
                {item.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A plain hairline-dash list, used for every service list on the site. */
export function DashList({
  items,
  tone = "light",
  columns = 1,
  className,
}: {
  items: readonly string[];
  tone?: "light" | "dark";
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-x-10 gap-y-4",
        columns === 2 && "sm:grid-cols-2",
        tone === "dark" ? "text-on-dark" : "text-ink",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body">
          <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   CTA BAND — the repeated close. One band at the natural end of each page.
   ───────────────────────────────────────────────────────────────────────────── */

export function CtaBand({
  heading,
  body,
  primaryLabel = estimate.cta,
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  tone = "dark",
}: {
  heading: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <Section tone={dark ? "dark" : "recessed"} labelledBy="cta-heading">
      <FadeUp>
        <Grid>
          <div className="col-span-4 md:col-span-7">
            <h2 id="cta-heading" className="text-display-l">
              {heading}
            </h2>
            <Lede tone={dark ? "dark" : "light"} className="mt-6">
              {body}
            </Lede>
          </div>
          <div className="col-span-4 flex flex-col justify-end gap-4 md:col-span-4 md:col-start-9 md:items-start">
            <Button href={primaryHref} variant={dark ? "on-dark" : "primary"} size="lg">
              {primaryLabel}
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className={cn(
                  "link-underline text-small font-medium",
                  dark ? "text-on-dark" : "text-ink",
                )}
              >
                {secondaryLabel}
              </Link>
            )}
            <p className={cn("text-small", dark ? "text-on-dark-muted" : "text-warm-grey")}>
              Or call{" "}
              <a href={site.phoneHref} className="link-underline">
                {site.phone}
              </a>
            </p>
          </div>
        </Grid>
      </FadeUp>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   PAGE HERO — the standard interior-page opener. Offset, never centered.
   ───────────────────────────────────────────────────────────────────────────── */

export function PageHero({
  eyebrow,
  heading,
  lede,
  children,
}: {
  eyebrow: string;
  heading: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <section className="px-(--spacing-gutter) pb-16 pt-16 md:pb-24 md:pt-28">
      <Grid>
        <div className="col-span-4 md:col-span-7">
          <FadeUp>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-7 text-display-xl">{heading}</h1>
          </FadeUp>
        </div>
        <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
          <FadeUp delay={0.1}>
            <Lede>{lede}</Lede>
            {children && <div className="mt-8">{children}</div>}
          </FadeUp>
        </div>
      </Grid>
    </section>
  );
}
