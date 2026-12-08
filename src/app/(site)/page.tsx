import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SuitePlan, UnitPlan } from "@/components/Drawings";
import { Icon } from "@/components/Icons";
import { FadeUp } from "@/components/Motion";
import { Button, Eyebrow, Lines, TextLink } from "@/components/ui";
import {
  about,
  careers,
  commercial,
  estimate,
  homeIntro,
  processSteps,
  residential,
  standard,
  supplyManagement,
} from "@/config/copy";
import { site } from "@/config/site";
import { JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.metro}, ${site.regionName}` },
  description: homeIntro.paragraphs[0],
  alternates: { canonical: "/" },
};

/* ─────────────────────────────────────────────────────────────────────────────
   Page-local building blocks. The homepage reads as a drawing set: numbered
   sheets, keyed lists and schedules. These stay here because no other page
   uses them.
   ───────────────────────────────────────────────────────────────────────────── */

/** A full-width band with the site gutter and section rhythm. */
function Sheet({
  id,
  labelledBy,
  className = "",
  children,
}: {
  id?: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`px-(--spacing-gutter) py-(--spacing-section) ${className}`}
    >
      {children}
    </section>
  );
}

const sectionTitle = "mt-3 font-display text-display-l";

/** Mono column heading above a schedule. */
function ScheduleHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-mono text-eyebrow font-normal uppercase text-warm-grey">{children}</h3>
  );
}

/** A two-column schedule: mono code on the left, the client's wording on the right. */
function Schedule({ prefix, items }: { prefix: string; items: readonly string[] }) {
  return (
    <ul className="mt-3 border-t border-ink">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4 border-b border-warm-rule py-3">
          <span aria-hidden="true" className="w-14 shrink-0 pt-0.5 font-mono text-eyebrow text-accent">
            {prefix}
            {String(i + 1).padStart(prefix.endsWith("-") ? 2 : 1, "0")}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Callout({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-[0.8125rem] text-white"
    >
      {n}
    </span>
  );
}

const services = commercial.janitorial.items;

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Commercial and residential cleaning",
          description: homeIntro.paragraphs[0],
          serviceType: "Cleaning service",
          url: "/",
        })}
      />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="flex flex-wrap gap-x-14 gap-y-12 px-(--spacing-gutter) pb-16 pt-12 md:pb-20 md:pt-16"
      >
        <div className="flex min-w-0 flex-[6_1_34rem] flex-col">
          <FadeUp>
            <Eyebrow>
              Commercial &amp; residential cleaning · {site.metro}, {site.regionName}
            </Eyebrow>
            <h1 id="hero-heading" className="mt-6 text-display-xl">
              <Lines text={homeIntro.heading} />
            </h1>
            <p className="mt-7 max-w-[38rem] text-lede text-ink-soft">{homeIntro.paragraphs[0]}</p>
            <p className="mt-4 max-w-[38rem] text-body text-warm-grey">{homeIntro.paragraphs[1]}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/contact" size="lg">
                {estimate.cta}
                <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <TextLink href={site.phoneHref} className="font-mono font-normal">
                {site.phone}
              </TextLink>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.1} className="relative min-h-[26rem] min-w-0 flex-[5_1_27rem] self-stretch">
          <figure className="absolute inset-0 m-0">
            {/* Dimension line above the photo, as on a drawing. */}
            <div
              aria-hidden="true"
              className="absolute inset-x-3.5 -top-6 flex items-center gap-2 font-mono text-[0.75rem] text-warm-grey"
            >
              <span className="h-3 w-px bg-warm-grey" />
              <span className="h-px flex-1 bg-warm-grey" />
              CLEAN · PROFESSIONAL · WELCOMING
              <span className="h-px flex-1 bg-warm-grey" />
              <span className="h-3 w-px bg-warm-grey" />
            </div>
            <Image
              src="/photography/com-hero.jpg"
              alt="An empty lounge on an upper office floor: low seating, a ring pendant light, and a glazed wall onto the skyline."
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="photo-grade object-cover object-[50%_60%]"
            />
            <div aria-hidden="true" className="absolute inset-3.5 border border-white/80" />
            <figcaption className="absolute bottom-0 right-0 min-w-[min(19rem,100%)] bg-ground font-mono text-[0.8125rem]">
              <dl className="grid grid-cols-[5.5rem_1fr] border border-ink">
                {[
                  ["FOR", "Businesses, property managers, homeowners"],
                  ["REGION", `${site.metro}, ${site.regionName}`],
                  ["SCOPE", "Cleaning + facility care"],
                ].map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="border border-ink px-2.5 py-1.5 text-warm-grey">{k}</dt>
                    <dd className="m-0 border border-ink px-2.5 py-1.5">{v}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </FadeUp>
      </section>

      {/* ── 01 ABOUT ───────────────────────────────────────────────────────── */}
      <Sheet labelledBy="about-heading" className="border-t border-ink bg-ground-deep">
        <div className="flex flex-wrap gap-x-14 gap-y-8">
          <div className="flex-[1_1_13rem]">
            <Eyebrow number="01">
              <span id="about-heading">{about.heading}</span>
            </Eyebrow>
          </div>
          <FadeUp className="min-w-0 flex-[4_1_40rem]">
            <p className="font-display text-display-m font-medium">{about.paragraphs[0]}</p>
            <div className="mt-7 flex flex-wrap gap-x-10 gap-y-4 text-body text-ink-soft">
              <p className="flex-[1_1_17rem]">{about.paragraphs[1]}</p>
              <p className="flex-[1_1_17rem]">{about.paragraphs[2]}</p>
              <p className="flex-[1_1_17rem]">{homeIntro.paragraphs[2]}</p>
            </div>
            <div className="mt-8">
              <TextLink href="/about">{about.heading} →</TextLink>
            </div>
          </FadeUp>
        </div>
      </Sheet>

      {/* ── 02 COMMERCIAL ──────────────────────────────────────────────────── */}
      <Sheet id="commercial" labelledBy="commercial-heading" className="border-t border-ink">
        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-4">
          <div>
            <Eyebrow number="02">Commercial</Eyebrow>
            <h2 id="commercial-heading" className={sectionTitle}>
              {commercial.heading}
            </h2>
          </div>
          <p className="max-w-[28rem] text-warm-grey">
            Our {commercial.janitorial.heading.toLowerCase()}, keyed to the areas of a typical
            commercial suite.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-start gap-x-12 gap-y-8">
          <FadeUp className="min-w-0 flex-[3_1_35rem]">
            <figure className="m-0 border border-ink bg-white p-4 sm:p-5">
              <SuitePlan className="block h-auto w-full" />
              <figcaption className="mt-3 flex flex-wrap justify-between gap-3 font-mono text-[0.8125rem] text-warm-grey">
                <span>FIG. 1 — Typical commercial suite (illustrative)</span>
                <span>Not to scale</span>
              </figcaption>
            </figure>
          </FadeUp>

          <div className="min-w-0 flex-[2_1_22rem]">
            <ScheduleHeading>Key — {commercial.janitorial.heading}</ScheduleHeading>
            <ol className="mt-3 border-t border-ink">
              {services.map((item, i) => (
                <li key={item} className="flex gap-3.5 border-b border-warm-rule py-2.5">
                  <Callout n={i + 1} />
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-x-12 gap-y-10">
          <div className="min-w-0 flex-[3_1_35rem]">
            <ScheduleHeading>Schedule — properties we serve</ScheduleHeading>
            <p className="mt-2 text-small text-warm-grey">{commercial.intro}</p>
            <Schedule prefix="C-" items={commercial.propertyTypes} />
          </div>
          <div className="min-w-0 flex-[2_1_22rem]">
            <ScheduleHeading>{commercial.specialized.heading}</ScheduleHeading>
            <Schedule prefix="ALT-" items={commercial.specialized.items} />
            <p className="mt-3 font-mono text-eyebrow text-warm-grey">{commercial.specialized.note}</p>
          </div>
        </div>
        <div className="mt-10">
          <TextLink href="/commercial">Commercial services →</TextLink>
        </div>
      </Sheet>

      {/* ── 03 SUPPLY MANAGEMENT ───────────────────────────────────────────── */}
      <Sheet id="supplies" labelledBy="supply-heading" className="bg-brand text-on-dark">
        <div className="flex flex-wrap gap-x-14 gap-y-10">
          <FadeUp className="min-w-0 flex-[1_1_26rem]">
            <Eyebrow number="03" tone="dark">
              {supplyManagement.heading}
            </Eyebrow>
            <h2 id="supply-heading" className={`${sectionTitle} text-white`}>
              <Lines text={supplyManagement.subheading} />
            </h2>
            <p className="mt-6 text-body text-on-dark-muted">{supplyManagement.paragraphs.join(" ")}</p>
            <p className="mt-4 text-small text-on-dark-muted">{supplyManagement.closing.join(" ")}</p>
            <div className="mt-8">
              <Button href="/commercial#supply" variant="on-dark">
                Facility supply management
                <Icon name="arrow" className="h-4 w-4" />
              </Button>
            </div>
          </FadeUp>

          <div className="flex min-w-0 flex-[1_1_30rem] flex-col gap-7">
            <ol
              aria-label="Supply management cycle"
              className="grid grid-cols-3 text-center font-mono text-eyebrow"
            >
              {["Monitor", "Purchase", "Replenish"].map((step, i) => (
                <li
                  key={step}
                  className={`relative border border-accent-light px-2 py-4 uppercase ${i > 0 ? "border-l-0" : ""} ${i === 2 ? "bg-accent text-white" : ""}`}
                >
                  {step}
                  {i < 2 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-3 top-1/2 z-10 flex h-[1.375rem] w-[1.375rem] -translate-y-1/2 items-center justify-center rounded-full border border-accent-light bg-brand text-accent-light"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <ul className="border-t border-on-dark/25">
              {supplyManagement.items.map((item, i, all) => (
                <li key={item} className="flex justify-between gap-4 border-b border-on-dark/12 py-3 text-white">
                  {item}
                  <span className="shrink-0 whitespace-nowrap font-mono text-eyebrow text-accent-light">
                    {i === all.length - 1 ? "ON APPROVAL" : "MANAGED"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Sheet>

      {/* ── 04 THE CLEAR PATH STANDARD ─────────────────────────────────────── */}
      <Sheet id="standard" labelledBy="standard-heading">
        <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-4">
          <div>
            <Eyebrow number="04">{standard.heading}</Eyebrow>
            <h2 id="standard-heading" className={sectionTitle}>
              {standard.subheading}
            </h2>
          </div>
          <p className="max-w-[25rem] text-warm-grey">{standard.intro}</p>
        </div>
        <ol className="mt-10 border-t-2 border-ink">
          {standard.commitments.map((item, i) => (
            <li
              key={item.title}
              className="flex flex-wrap gap-x-8 gap-y-1.5 border-b border-warm-rule py-5"
            >
              <span aria-hidden="true" className="flex-[0_0_5rem] pt-1 font-mono text-[0.875rem] text-accent">
                § 4.{i + 1}
              </span>
              <h3 className="flex-[1_1_17rem] font-display text-display-s">{item.title}</h3>
              <p className="flex-[2_1_22rem] pt-0.5 text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <TextLink href="/clear-path-standard">{standard.heading} →</TextLink>
        </div>
      </Sheet>

      {/* ── 05 RESIDENTIAL ─────────────────────────────────────────────────── */}
      <Sheet id="residential" labelledBy="residential-heading" className="border-t border-ink bg-ground-deep">
        <div className="flex flex-wrap items-center gap-x-14 gap-y-12">
          <FadeUp className="min-w-0 flex-[1_1_27rem]">
            <figure className="m-0 border border-ink bg-white p-4 sm:p-5">
              <UnitPlan className="block h-auto w-full" />
              <figcaption className="mt-3 font-mono text-[0.8125rem] text-warm-grey">
                FIG. 2 — Typical residence (illustrative, not to scale)
              </figcaption>
            </figure>
          </FadeUp>
          <div className="min-w-0 flex-[1_1_30rem]">
            <Eyebrow number="05">{residential.heading}</Eyebrow>
            <h2 id="residential-heading" className="mt-3 font-display text-display-l">
              {residential.subheading}
            </h2>
            {residential.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-body text-ink-soft">
                {p}
              </p>
            ))}
            <ul className="mt-6 flex flex-wrap gap-2 font-mono text-eyebrow">
              {residential.services.map((s) => (
                <li key={s} className="border border-ink px-3 py-2">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/contact?path=residential">{estimate.shortCta}</Button>
              <TextLink href="/residential">Residential services →</TextLink>
            </div>
          </div>
        </div>
      </Sheet>

      {/* ── 06 PROCESS ─────────────────────────────────────────────────────── */}
      <Sheet id="process" labelledBy="process-heading" className="border-t border-ink">
        <Eyebrow number="06">Process</Eyebrow>
        <h2 id="process-heading" className={sectionTitle}>
          Our Process
        </h2>
        <ol className="mt-10 border-t border-ink">
          {processSteps.map((step, i) => {
            const last = i === processSteps.length - 1;
            return (
              <li
                key={step.number}
                className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-warm-rule py-4"
              >
                <div className="min-w-0 flex-[1_1_19rem]">
                  <span className="block font-mono text-eyebrow text-accent">STEP {step.number}</span>
                  <h3 className="mt-1 font-display text-[1.3125rem] leading-tight">{step.name}</h3>
                  <p className="mt-1 text-warm-grey">{step.body}</p>
                </div>
                {/* Sequence bar: each step owns one fifth; step 05 runs on. */}
                <div
                  aria-hidden="true"
                  className="relative h-3.5 flex-[2_1_26rem]"
                  style={{
                    background: "repeating-linear-gradient(90deg,var(--color-warm-rule) 0 1px,transparent 1px 20%)",
                  }}
                >
                  <span
                    className="absolute inset-y-0"
                    style={{
                      left: `${i * 20}%`,
                      width: last ? undefined : "20%",
                      right: last ? 0 : undefined,
                      background: last
                        ? "repeating-linear-gradient(90deg,var(--color-accent) 0 14px,var(--color-accent-light) 14px 18px)"
                        : "var(--color-accent)",
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-3.5 font-mono text-eyebrow text-warm-grey">
          Bars show sequence, not duration. Step 05 continues for the life of the agreement.
        </p>
        <div className="mt-10">
          <TextLink href="/process">See our process →</TextLink>
        </div>
      </Sheet>

      {/* ── 07 ESTIMATE ────────────────────────────────────────────────────── */}
      <Sheet id="estimate" labelledBy="estimate-heading" className="bg-accent text-white">
        <div className="flex flex-wrap items-start gap-x-14 gap-y-10">
          <div className="min-w-0 flex-[1_1_26rem]">
            <Eyebrow number="07" tone="accent">
              {estimate.heading}
            </Eyebrow>
            <h2 id="estimate-heading" className={sectionTitle}>
              {estimate.paragraphs[0]}
            </h2>
            <p className="mt-6 max-w-[32rem] text-body text-on-accent">
              {estimate.paragraphs.slice(1).join(" ")}
            </p>
          </div>

          <div className="min-w-0 flex-[1_1_30rem] border border-ink bg-white p-6 text-ink sm:p-7">
            <p className="font-mono text-eyebrow uppercase text-warm-grey">Request for proposal</p>
            <p className="mt-3 font-display text-display-s">{processSteps[0].body}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { href: "/contact?path=commercial", label: "Commercial property", code: "C" },
                { href: "/contact?path=residential", label: "Home", code: "R" },
              ].map((door) => (
                <Link
                  key={door.href}
                  href={door.href}
                  className="group flex items-center justify-between gap-3 border border-warm-grey/50 px-4 py-3.5 transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className="font-mono text-eyebrow text-accent">
                      {door.code}
                    </span>
                    {door.label}
                  </span>
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-4 flex w-full items-center justify-center gap-2.5 bg-ink px-6 py-4 font-medium text-white transition-colors hover:bg-accent-deep"
            >
              {estimate.cta}
            </Link>
            <p className="mt-4 text-center font-mono text-eyebrow text-warm-grey">
              Or call{" "}
              <a href={site.phoneHref} className="link-underline text-ink">
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      </Sheet>

      {/* ── 08 CAREERS ─────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="careers-heading"
        className="flex flex-wrap items-center justify-between gap-x-14 gap-y-6 px-(--spacing-gutter) py-16 md:py-20"
      >
        <div className="min-w-0 flex-[1_1_35rem]">
          <Eyebrow number="08">{careers.heading}</Eyebrow>
          <h2 id="careers-heading" className="mt-3 font-display text-display-m">
            {careers.subheading}
          </h2>
          <p className="mt-3.5 max-w-[42rem] text-ink-soft">{careers.paragraphs.join(" ")}</p>
        </div>
        <Button href="/careers" variant="secondary" size="lg">
          {careers.cta} →
        </Button>
      </section>
    </>
  );
}
