import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icons";
import { FadeUp, Stagger, StaggerItem } from "./Motion";
import { Button, Eyebrow, Grid, Lede, Rule, Section } from "./ui";

/* ─────────────────────────────────────────────────────────────────────────────
   TRUST BAR — icon-and-text pairs near the fold. No badge clip-art.
   ───────────────────────────────────────────────────────────────────────────── */

const trustItems: { icon: IconName; label: string; detail: string }[] = [
  { icon: "license", label: "Licensed", detail: `${site.address.regionName} registered` },
  { icon: "bond", label: "Bonded", detail: "Coverage on every visit" },
  { icon: "insured", label: "Insured", detail: "$2M general liability" },
  { icon: "vetted", label: "Background-checked", detail: "Every crew member" },
  { icon: "guarantee", label: "Guaranteed", detail: "Re-cleaned within 24 hours" },
];

export function TrustBar({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "border-y px-(--spacing-gutter) py-8 md:py-10",
        dark ? "border-on-dark/15 bg-brand text-on-dark" : "border-warm-rule bg-ground text-ink",
      )}
    >
      <h2 className="sr-only">Credentials and guarantee</h2>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5 md:gap-x-8">
        {trustItems.map((item) => (
          <li key={item.label} className="flex items-start gap-3">
            <Icon
              name={item.icon}
              className={cn("mt-0.5 h-5 w-5 shrink-0", dark ? "text-brass" : "text-brass-deep")}
            />
            <div>
              <p className="text-small font-medium leading-snug">{item.label}</p>
              <p
                className={cn(
                  "mt-1 text-[0.8125rem] leading-snug",
                  dark ? "text-on-dark-muted" : "text-warm-grey",
                )}
              >
                {item.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   TESTIMONIALS — name, role, and neighborhood or company type.
   Replace with real, attributed quotes before launch.
   ───────────────────────────────────────────────────────────────────────────── */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  context: string;
};

export function Testimonials({
  eyebrow = "Clients",
  number = "04",
  heading,
  items,
  tone = "light",
}: {
  eyebrow?: string;
  number?: string;
  heading: string;
  items: Testimonial[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Section tone={dark ? "dark" : "light"} rule={!dark} labelledBy="testimonials-heading">
      <Grid>
        <div className="col-span-4 md:col-span-4">
          <Eyebrow number={number} tone={dark ? "dark" : "light"}>
            {eyebrow}
          </Eyebrow>
          <h2
            id="testimonials-heading"
            className="mt-6 text-display-m md:sticky md:top-32"
          >
            {heading}
          </h2>
        </div>

        <Stagger as="ul" className="col-span-4 flex flex-col md:col-span-7 md:col-start-6">
          {items.map((t, i) => (
            <StaggerItem as="li" key={t.name}>
              {i > 0 && <Rule tone={dark ? "dark" : "light"} className="my-10 md:my-12" />}
              <figure>
                <blockquote>
                  <p
                    className={cn(
                      "font-display text-display-s",
                      dark ? "text-on-dark" : "text-ink",
                    )}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption
                  className={cn(
                    "mt-6 text-small",
                    dark ? "text-on-dark-muted" : "text-warm-grey",
                  )}
                >
                  <span className={dark ? "text-on-dark" : "text-ink"}>{t.name}</span>
                  {" — "}
                  {t.role}, {t.context}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Grid>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   CTA BAND — the repeated close. One band at the natural end of each page.
   ───────────────────────────────────────────────────────────────────────────── */

export function CtaBand({
  heading,
  body,
  primaryLabel = "Request a Quote",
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
   PRICE NOTE — starting-at figures. Delete if the business declines to show them.
   ───────────────────────────────────────────────────────────────────────────── */

export function PriceNote({
  from,
  unit,
  note,
  tone = "light",
}: {
  from: string;
  unit: string;
  note: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("border-t pt-6", dark ? "border-on-dark/20" : "border-warm-rule")}>
      <p className={cn("text-eyebrow uppercase", dark ? "text-on-dark-muted" : "text-warm-grey")}>
        Starting at
      </p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-display-m">{from}</span>
        <span className={cn("text-small", dark ? "text-on-dark-muted" : "text-warm-grey")}>
          {unit}
        </span>
      </p>
      <p className={cn("mt-2 text-small", dark ? "text-on-dark-muted" : "text-warm-grey")}>{note}</p>
    </div>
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
