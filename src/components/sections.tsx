import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { about, careers, estimate, processSteps, standard, supplyManagement } from "@/config/copy";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { CityMap } from "./home/CityMap";
import { EstimateBuilder, type Kind } from "./home/EstimateBuilder";
import { Icon, type IconName } from "./Icons";
import { FadeUp } from "./Motion";

/* ─────────────────────────────────────────────────────────────────────────────
   The mockup's sections, shared by every page. Each page opens with a dark
   hero (video on the homepage, a photograph elsewhere) under the floating
   header, then runs its sections down "the clear path" (<PathRail>): every
   section label is a node on that line.
   ───────────────────────────────────────────────────────────────────────────── */

export const h2Class =
  "font-display text-[clamp(2.375rem,4.6vw,4rem)] font-extrabold leading-none tracking-[-0.04em]";
export const ctaClass =
  "inline-flex items-center gap-2.5 rounded-(--radius-control) bg-accent font-semibold text-white transition-colors duration-200 hover:bg-accent-deep";

/** Instrument Serif italic accent word inside a heading. */
export function Accent({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={cn("serif-accent", light ? "text-accent-light" : "text-accent")}>{children}</span>;
}

export function PathSection({
  id,
  labelledBy,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  labelledBy: string;
  tone?: "white" | "pale";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-24 py-(--spacing-section)", tone === "pale" ? "bg-ground-deep" : "bg-white")}
    >
      <div className={cn("pathed", className)}>{children}</div>
    </section>
  );
}

/** A section label sitting on a node of the path. */
export function PathLabel({ children }: { children: ReactNode }) {
  return (
    <p className="label-caps relative inline-flex items-center text-accent">
      <span aria-hidden="true" className="path-node" />
      {children}
    </p>
  );
}

/** Label, big heading and an optional paragraph to its right. */
export function SectionHead({
  label,
  id,
  title,
  aside,
}: {
  label: string;
  id: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <>
      <PathLabel>{label}</PathLabel>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
        <h2 id={id} className={cn(h2Class, "max-w-[36rem]")}>
          {title}
        </h2>
        {aside && <div className="max-w-[26rem] text-[1.0625rem] leading-relaxed text-warm-grey">{aside}</div>}
      </div>
    </>
  );
}

/* ── Hero ──────────────────────────────────────────────────────────────────── */

const defaultChecks = ["No-obligation service proposal", "Daytime, evening & weekend", "Supply management available"];

export function HeroCopy({
  pill = `Commercial & Residential Cleaning · ${site.metro}, ${site.regionName}`,
  title,
  lede,
  cta = { label: estimate.cta, href: "/contact" },
  checks = defaultChecks,
  size = "lg",
}: {
  pill?: string;
  title: ReactNode;
  lede: ReactNode;
  cta?: { label: string; href: string } | null;
  checks?: string[] | null;
  size?: "lg" | "md";
}) {
  return (
    <div className="max-w-[47.5rem]">
      <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-[0.84375rem] font-medium backdrop-blur-sm">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent-light" />
        {pill}
      </span>
      <h1
        id="hero-heading"
        className={cn(
          "mt-6 font-display font-extrabold leading-[0.98] tracking-[-0.04em]",
          size === "lg" ? "text-[clamp(3rem,6.6vw,6rem)]" : "text-[clamp(2.75rem,5.4vw,4.75rem)]",
        )}
      >
        {title}
      </h1>
      <p className="mt-6 max-w-[37.5rem] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed text-[#dbe5ee]">
        {lede}
      </p>
      {cta && (
        <div className="mt-9 flex flex-wrap gap-3.5">
          <Link href={cta.href} className={cn(ctaClass, "px-6 py-[1.125rem]")}>
            {cta.label}
            <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-(--radius-control) border border-white/30 bg-white/14 px-6 py-[1.125rem] font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/25"
          >
            <Icon name="phone" className="h-[1.125rem] w-[1.125rem]" />
            {site.phone}
          </a>
        </div>
      )}
      {checks && (
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.90625rem] text-[#e7eef4]">
          {checks.map((t) => (
            <li key={t} className="inline-flex items-center gap-2">
              <Icon name="check" strokeWidth={2.5} className="h-4 w-4 text-accent-light" />
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** The inner-page hero: a full-bleed photograph under the navy wash. */
export function PhotoHero({
  image,
  position = "50% 50%",
  children,
}: {
  image: string;
  position?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[40rem] flex-col overflow-hidden bg-brand text-white"
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="photo-grade object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(8_24_40/0.92)_0%,rgb(8_24_40/0.74)_45%,rgb(8_24_40/0.25)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(0deg,rgb(8_24_40/0.75),rgb(8_24_40/0))]"
      />
      <div
        aria-hidden="true"
        className="path-x absolute bottom-0 h-28 w-0.5 bg-[linear-gradient(180deg,rgb(95_220_203/0),#5fdccb)]"
      />
      <div className="relative z-[1] flex flex-1 flex-col justify-center px-(--spacing-gutter) pb-28 pt-[10.5rem]">
        {children}
      </div>
    </section>
  );
}

/* ── Facility supply management ────────────────────────────────────────────── */

export function SupplySection({ tone = "pale" }: { tone?: "white" | "pale" }) {
  return (
    <PathSection id="supply" labelledBy="supply-heading" tone={tone} className="flex flex-wrap items-center gap-14">
      <div className="min-w-0 flex-[1_1_27.5rem]">
        <PathLabel>Facility supply management</PathLabel>
        <FadeUp>
          <h2
            id="supply-heading"
            className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
          >
            {supplyManagement.heading}
          </h2>
          <p className="mt-3.5 font-display text-[1.375rem] font-semibold text-accent">
            One Partner. <span className="serif-accent text-[1.12em]">One Point of Contact.</span>
          </p>
          <p className="mt-5 leading-relaxed text-warm-grey">{supplyManagement.paragraphs.join(" ")}</p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {supplyManagement.items.map((s) => (
              <li key={s} className="rounded-full border border-[#d8e4ea] bg-white px-4 py-2 text-[0.875rem] font-medium">
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-warm-grey">{supplyManagement.closing.join(" ")}</p>
        </FadeUp>
      </div>
      <div className="relative min-w-0 flex-[1_1_25rem]">
        <div className="relative aspect-[4/4.3] overflow-hidden rounded-(--radius-panel) bg-warm-rule">
          <Image
            src="/photography/svc-recurring.jpg"
            alt="A clean, well-stocked kitchenette"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="photo-grade object-cover"
          />
        </div>
        <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2 rounded-[1.125rem] bg-white/96 p-4 shadow-[0_26px_50px_-24px_rgb(11_31_51/0.5)] sm:inset-x-[1.125rem] sm:bottom-[1.125rem]">
          {(
            [
              ["eye", "Monitoring"],
              ["cart", "Purchasing"],
              ["refresh", "Replenishing"],
            ] as const
          ).map(([icon, label]) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint">
                <Icon name={icon} className="h-[1.1875rem] w-[1.1875rem] text-accent" />
              </span>
              <span className="text-[0.8125rem] font-semibold sm:text-[0.875rem]">{label}</span>
            </div>
          ))}
        </div>
        <span className="absolute right-[1.125rem] top-[1.125rem] rounded-full bg-ink px-3.5 py-2 text-[0.8125rem] font-semibold text-white">
          Optional service
        </span>
      </div>
    </PathSection>
  );
}

/* ── The Clear Path Standard ───────────────────────────────────────────────── */

const commitmentIcons: IconName[] = ["clipboard", "guarantee", "building", "vetted", "calendar", "license"];

export function StandardSection({ tone = "white" }: { tone?: "white" | "pale" }) {
  return (
    <PathSection id="standard" labelledBy="standard-heading" tone={tone}>
      <SectionHead
        label={standard.heading}
        id="standard-heading"
        title={
          <>
            Accountability in Every <Accent>Detail.</Accent>
          </>
        }
        aside={standard.intro}
      />
      <div className="mt-10 grid gap-x-8 border-t border-warm-rule sm:grid-cols-2 lg:grid-cols-3">
        {standard.commitments.map((c, i) => (
          <article key={c.title} className="border-b border-warm-rule pb-8 pt-7">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-[2.875rem] w-[2.875rem] items-center justify-center rounded-full border-[1.5px] border-[#9fd6cf]">
                <Icon name={commitmentIcons[i] ?? c.icon} className="h-[1.3125rem] w-[1.3125rem] text-accent" />
              </span>
              <span className="serif-accent text-[1.375rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mb-2 mt-5 font-display text-[1.375rem] font-bold tracking-[-0.015em]">{c.title}</h3>
            <p className="max-w-[20rem] text-[0.96875rem] leading-relaxed text-warm-grey">{c.body}</p>
          </article>
        ))}
      </div>
    </PathSection>
  );
}

/* ── Process: the steps sit on the path ────────────────────────────────────── */

export function ProcessSection({
  tone = "pale",
  image = "/photography/svc-floor-care.jpg",
  alt = "A freshly polished commercial floor",
  ctaHref = "#estimate",
}: {
  tone?: "white" | "pale";
  image?: string;
  alt?: string;
  ctaHref?: string;
}) {
  return (
    <PathSection id="process" labelledBy="process-heading" tone={tone} className="flex flex-wrap items-start gap-14">
      <div className="min-w-0 flex-[1_1_27.5rem]">
        <PathLabel>How it works</PathLabel>
        <h2 id="process-heading" className={cn(h2Class, "mt-4")}>
          Our <Accent>Process</Accent>
        </h2>
        <ol className="mt-12 flex flex-col gap-10">
          {processSteps.map((s, i) => (
            <li key={s.number} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "path-step-node inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent-bright text-[0.875rem] font-bold",
                  i === 0 ? "bg-accent-bright text-white" : "bg-white text-accent",
                )}
              >
                {i + 1}
              </span>
              <h3 className="mb-2 mt-1.5 font-display text-[1.5rem] font-bold tracking-[-0.02em]">{s.name}</h3>
              <p className="max-w-[32.5rem] leading-relaxed text-warm-grey">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 flex-[1_1_22.5rem] lg:sticky lg:top-28">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.625rem] bg-warm-rule">
          <Image src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="photo-grade object-cover" />
        </div>
        <div className="relative mx-[1.125rem] -mt-[3.75rem] rounded-[1.375rem] bg-white px-7 py-6 shadow-[0_26px_50px_-26px_rgb(11_31_51/0.45)]">
          <p className="font-display text-[1.375rem] font-bold tracking-[-0.02em]">
            Every property is <Accent>unique.</Accent>
          </p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-warm-grey">{estimate.paragraphs[2]}</p>
          <Link href={ctaHref} className={cn(ctaClass, "mt-4 px-5 py-3.5 text-[0.9375rem]")}>
            {estimate.shortCta}
            <Icon name="arrow" className="h-[1.0625rem] w-[1.0625rem]" />
          </Link>
        </div>
      </div>
    </PathSection>
  );
}

/* ── About ─────────────────────────────────────────────────────────────────── */

export function AboutSection({ tone = "white", more = true }: { tone?: "white" | "pale"; more?: boolean }) {
  return (
    <PathSection id="about" labelledBy="about-heading" tone={tone} className="flex flex-wrap items-center gap-14">
      <div className="min-w-0 flex-[1_1_28.75rem]">
        <PathLabel>{about.heading}</PathLabel>
        <FadeUp>
          <h2
            id="about-heading"
            className="mt-[1.125rem] font-display text-[clamp(1.75rem,3.2vw,2.625rem)] font-bold leading-[1.15] tracking-[-0.03em]"
          >
            At Clear Path, we believe a <Accent>well-maintained environment</Accent> reflects the professionalism
            and values of those who occupy it.
          </h2>
          <p className="mt-6 leading-relaxed text-warm-grey">{about.paragraphs[1]}</p>
          <p className="mt-3 leading-relaxed text-warm-grey">{about.paragraphs[2]}</p>
          {more && (
            <Link href="/about" className="link-underline mt-6 inline-block font-semibold text-ink">
              More about Clear Path
            </Link>
          )}
        </FadeUp>
      </div>
      <div className="relative min-w-0 flex-[1_1_22.5rem]">
        <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.625rem] bg-warm-rule">
          <Image
            src="/photography/com-hero.jpg"
            alt="A clean, modern office lounge"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="photo-grade object-cover"
          />
        </div>
        <ul className="absolute inset-x-[1.125rem] bottom-[1.125rem] grid grid-cols-2 gap-x-3.5 gap-y-2 rounded-[1.125rem] bg-white/96 p-3.5 shadow-[0_26px_50px_-24px_rgb(11_31_51/0.5)]">
          {["Accountability", "Attention to detail", "Clear communication", "Personalized client care"].map((v) => (
            <li key={v} className="flex items-center gap-2 text-[0.84375rem] font-semibold">
              <Icon name="check" strokeWidth={2.5} className="h-[0.9375rem] w-[0.9375rem] shrink-0 text-accent" />
              {v}
            </li>
          ))}
        </ul>
      </div>
    </PathSection>
  );
}

/* ── Service area map ──────────────────────────────────────────────────────── */

export function AreaSection({ tone = "pale" }: { tone?: "white" | "pale" }) {
  return (
    <PathSection id="area" labelledBy="area-heading" tone={tone}>
      <PathLabel>Service area</PathLabel>
      <h2
        id="area-heading"
        className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.625rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
      >
        Proudly serving the Treasure <Accent>Valley</Accent>
      </h2>
      <CityMap />
    </PathSection>
  );
}

/* ── Estimate ──────────────────────────────────────────────────────────────── */

export function EstimateSection({ initialKind }: { initialKind?: Kind }) {
  return (
    <section
      id="estimate"
      aria-labelledby="estimate-heading"
      className="scroll-mt-24 bg-white pb-[7.5rem] pt-(--spacing-section)"
    >
      <div className="pathed flex flex-wrap items-start gap-14">
        <div className="min-w-0 flex-[1_1_22.5rem]">
          <PathLabel>Complimentary estimate</PathLabel>
          <h2 id="estimate-heading" className={cn(h2Class, "mt-4")}>
            {estimate.paragraphs[0].replace(/unique\.$/, "")}
            <Accent>unique.</Accent>
          </h2>
          <p className="mt-5 leading-relaxed text-warm-grey">
            {estimate.paragraphs[1]} {estimate.paragraphs[2]}
          </p>
          <p className="mb-1.5 mt-8 text-[0.875rem] font-semibold text-warm-grey">Prefer to talk it through?</p>
          <a
            href={site.phoneHref}
            className="font-display text-[clamp(2rem,3.2vw,2.5rem)] font-extrabold tracking-[-0.03em] text-ink hover:text-accent"
          >
            {site.phone}
          </a>
          <p className="mt-3 text-[0.9375rem] text-warm-grey">
            Or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink hover:text-accent">
              {site.email}
            </a>
          </p>
        </div>
        <EstimateBuilder initialKind={initialKind} />
      </div>
    </section>
  );
}

/* ── Careers strip ─────────────────────────────────────────────────────────── */

export function CareersStrip() {
  return (
    <section id="careers" aria-labelledby="careers-heading" className="bg-ground-deep px-(--spacing-gutter) py-[5.5rem]">
      <div className="flex flex-wrap items-center gap-10 overflow-hidden rounded-(--radius-panel) bg-white p-[1.125rem]">
        <div className="relative h-56 min-w-0 flex-[0_1_23.75rem] overflow-hidden rounded-[1.25rem] bg-warm-rule sm:h-[16.25rem]">
          <Image
            src="/photography/svc-move.jpg"
            alt="A freshly cleaned, empty apartment"
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="photo-grade object-cover"
          />
        </div>
        <div className="min-w-0 flex-[1_1_25rem] px-2 py-3 sm:pl-1.5 sm:pr-6">
          <p className="label-caps text-accent">{careers.heading}</p>
          <h2
            id="careers-heading"
            className="mt-3 font-display text-[clamp(1.875rem,3.2vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.035em]"
          >
            Build Your Future With <Accent>Clear Path</Accent>
          </h2>
          <p className="mt-3.5 leading-relaxed text-warm-grey">{careers.paragraphs[0]}</p>
          <Link
            href="/careers"
            className="mt-5 inline-flex items-center gap-2.5 rounded-[0.8125rem] bg-ink px-5 py-[0.9375rem] font-semibold text-white transition-colors hover:bg-[#17324d]"
          >
            {careers.cta}
            <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
