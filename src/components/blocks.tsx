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
        "px-(--spacing-gutter) py-10 md:py-12",
        dark ? "bg-brand text-on-dark" : "bg-ground-deep text-ink",
      )}
    >
      <h2 className="sr-only">{standard.heading}</h2>
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {standard.commitments.map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            <span
              className={cn(
                "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                dark ? "bg-white/10" : "bg-white",
              )}
            >
              <Icon
                name={item.icon}
                className={cn("h-5 w-5", dark ? "text-accent-light" : "text-accent")}
              />
            </span>
            <div>
              <p className="text-small font-semibold leading-snug">{item.title}</p>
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

/** A checked list, used for every service list on the site. */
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
        "grid gap-x-10 gap-y-3.5",
        columns === 2 && "sm:grid-cols-2",
        tone === "dark" ? "text-on-dark" : "text-ink",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body">
          <Icon
            name="check"
            strokeWidth={2.5}
            className={cn(
              "mt-[0.2em] h-[1.125rem] w-[1.125rem] shrink-0",
              tone === "dark" ? "text-accent-light" : "text-accent",
            )}
          />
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
   PAGE HERO — the standard interior-page opener: a pale panel, the label on
   a node of the clear path, the heading set large.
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
    <section className="relative bg-ground-deep px-(--spacing-gutter) pb-16 pt-14 md:pb-24 md:pt-24">
      <Grid>
        <div className="col-span-4 md:col-span-7">
          <FadeUp>
            <Eyebrow className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-full border-[3px] border-accent-bright bg-white"
              />
              {eyebrow}
            </Eyebrow>
            <h1 className="mt-6 text-display-xl font-extrabold">{heading}</h1>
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
