import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CityMap } from "@/components/home/CityMap";
import { EstimateBuilder } from "@/components/home/EstimateBuilder";
import { HeroVideo } from "@/components/home/HeroVideo";
import { PathRail } from "@/components/home/PathRail";
import { ServiceChooser } from "@/components/home/ServiceChooser";
import { Icon, type IconName } from "@/components/Icons";
import { FadeUp } from "@/components/Motion";
import {
  about,
  careers,
  estimate,
  homeIntro,
  processSteps,
  standard,
  supplyManagement,
} from "@/config/copy";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.metro}, ${site.regionName}` },
  description: homeIntro.paragraphs[0],
  alternates: { canonical: "/" },
};

/* ─────────────────────────────────────────────────────────────────────────────
   Page-local building blocks. Every section below the hero sits on "the clear
   path": its label is a node on the line that runs down the page.
   ───────────────────────────────────────────────────────────────────────────── */

function PathSection({
  id,
  labelledBy,
  tone = "white",
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  tone?: "white" | "pale";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-(--spacing-section)", tone === "pale" ? "bg-ground-deep" : "bg-white")}
    >
      <div className={cn("pathed", className)}>{children}</div>
    </section>
  );
}

/** A section label sitting on a node of the path. */
function PathLabel({ children }: { children: ReactNode }) {
  return (
    <p className="label-caps relative inline-flex items-center text-accent">
      <span aria-hidden="true" className="path-node" />
      {children}
    </p>
  );
}

/** Instrument Serif italic accent word inside a heading. */
function Accent({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={cn("serif-accent", light ? "text-accent-light" : "text-accent")}>{children}</span>;
}

const h2 = "font-display text-[clamp(2.375rem,4.6vw,4rem)] font-extrabold leading-none tracking-[-0.04em]";
const ctaClass =
  "inline-flex items-center gap-2.5 rounded-(--radius-control) bg-accent font-semibold text-white transition-colors duration-200 hover:bg-accent-deep";

const commitmentIcons: IconName[] = ["clipboard", "guarantee", "building", "vetted", "calendar", "license"];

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
      <HeroVideo>
        <div className="max-w-[47.5rem]">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-[0.84375rem] font-medium backdrop-blur-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-light" />
            Commercial &amp; Residential Cleaning · {site.metro}, {site.regionName}
          </span>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(3rem,6.6vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]"
          >
            Your Space. <br />
            <span className="text-accent-light">
              Our <span className="serif-accent text-[1.1em] tracking-[-0.02em]">Responsibility.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[37.5rem] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed text-[#dbe5ee]">
            {homeIntro.paragraphs[0]}
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link href="#estimate" className={cn(ctaClass, "px-6 py-[1.125rem]")}>
              {estimate.cta}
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
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.90625rem] text-[#e7eef4]">
            {["No-obligation service proposal", "Daytime, evening & weekend", "Supply management available"].map(
              (t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <Icon name="check" strokeWidth={2.5} className="h-4 w-4 text-accent-light" />
                  {t}
                </li>
              ),
            )}
          </ul>
        </div>
      </HeroVideo>

      <PathRail>
        {/* ── 1. WHERE DOES YOUR PATH BEGIN? ─────────────────────────────── */}
        <PathSection id="services" labelledBy="services-heading">
          <PathLabel>Our services</PathLabel>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
            <h2 id="services-heading" className={cn(h2, "max-w-[36rem]")}>
              Where does your <Accent>path</Accent> begin?
            </h2>
            <p className="max-w-[26rem] text-[1.0625rem] leading-relaxed text-warm-grey">
              {homeIntro.paragraphs[1]}
            </p>
          </div>
          <ServiceChooser />
        </PathSection>

        {/* ── 2. FACILITY SUPPLY MANAGEMENT ──────────────────────────────── */}
        <PathSection id="supply" labelledBy="supply-heading" tone="pale" className="flex flex-wrap items-center gap-14">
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
                  <li
                    key={s}
                    className="rounded-full border border-[#d8e4ea] bg-white px-4 py-2 text-[0.875rem] font-medium"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-warm-grey">
                {supplyManagement.closing.join(" ")}
              </p>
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

        {/* ── 3. THE CLEAR PATH STANDARD ─────────────────────────────────── */}
        <PathSection id="standard" labelledBy="standard-heading">
          <PathLabel>{standard.heading}</PathLabel>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-14 gap-y-5">
            <h2 id="standard-heading" className={cn(h2, "max-w-[36rem]")}>
              Accountability in Every <Accent>Detail.</Accent>
            </h2>
            <p className="max-w-[24rem] text-[1.0625rem] leading-relaxed text-warm-grey">{standard.intro}</p>
          </div>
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

        {/* ── 4. PROCESS: the steps sit on the path ──────────────────────── */}
        <PathSection id="process" labelledBy="process-heading" tone="pale" className="flex flex-wrap items-start gap-14">
          <div className="min-w-0 flex-[1_1_27.5rem]">
            <PathLabel>How it works</PathLabel>
            <h2 id="process-heading" className={cn(h2, "mt-4")}>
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
              <Image
                src="/photography/svc-floor-care.jpg"
                alt="A freshly polished commercial floor"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="photo-grade object-cover"
              />
            </div>
            <div className="relative mx-[1.125rem] -mt-[3.75rem] rounded-[1.375rem] bg-white px-7 py-6 shadow-[0_26px_50px_-26px_rgb(11_31_51/0.45)]">
              <p className="font-display text-[1.375rem] font-bold tracking-[-0.02em]">
                Every property is <Accent>unique.</Accent>
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-warm-grey">{estimate.paragraphs[2]}</p>
              <Link href="#estimate" className={cn(ctaClass, "mt-4 px-5 py-3.5 text-[0.9375rem]")}>
                {estimate.shortCta}
                <Icon name="arrow" className="h-[1.0625rem] w-[1.0625rem]" />
              </Link>
            </div>
          </div>
        </PathSection>

        {/* ── 5. ABOUT ───────────────────────────────────────────────────── */}
        <PathSection id="about" labelledBy="about-heading" className="flex flex-wrap items-center gap-14">
          <div className="min-w-0 flex-[1_1_28.75rem]">
            <PathLabel>{about.heading}</PathLabel>
            <FadeUp>
              <h2
                id="about-heading"
                className="mt-[1.125rem] font-display text-[clamp(1.75rem,3.2vw,2.625rem)] font-bold leading-[1.15] tracking-[-0.03em]"
              >
                At Clear Path, we believe a <Accent>well-maintained environment</Accent> reflects the
                professionalism and values of those who occupy it.
              </h2>
              <p className="mt-6 leading-relaxed text-warm-grey">{about.paragraphs[1]}</p>
              <p className="mt-3 leading-relaxed text-warm-grey">{about.paragraphs[2]}</p>
              <Link href="/about" className="link-underline mt-6 inline-block font-semibold text-ink">
                More about Clear Path
              </Link>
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

        {/* ── 6. SERVICE AREA ────────────────────────────────────────────── */}
        <PathSection id="area" labelledBy="area-heading" tone="pale">
          <PathLabel>Service area</PathLabel>
          <h2
            id="area-heading"
            className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.625rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
          >
            Proudly serving the Treasure <Accent>Valley</Accent>
          </h2>
          <CityMap />
        </PathSection>

        {/* ── 7. ESTIMATE ────────────────────────────────────────────────── */}
        <section id="estimate" aria-labelledby="estimate-heading" className="scroll-mt-24 bg-white pb-[7.5rem] pt-(--spacing-section)">
          <div className="pathed flex flex-wrap items-start gap-14">
            <div className="min-w-0 flex-[1_1_22.5rem]">
              <PathLabel>Complimentary estimate</PathLabel>
              <h2 id="estimate-heading" className={cn(h2, "mt-4")}>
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
            </div>
            <EstimateBuilder />
          </div>
        </section>
      </PathRail>

      {/* ── CAREERS ──────────────────────────────────────────────────────── */}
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
    </>
  );
}
