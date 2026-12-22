import type { Metadata } from "next";
import Link from "next/link";
import { PathRail } from "@/components/home/PathRail";
import { Icon } from "@/components/Icons";
import {
  Accent,
  AreaSection,
  ctaClass,
  HeroCopy,
  PathSection,
  PhotoHero,
  SectionHead,
  StandardSection,
} from "@/components/sections";
import { careers } from "@/config/copy";
import { site } from "@/config/site";
import { listOpenJobs } from "@/lib/data/jobs";
import { isDatabaseConfigured } from "@/lib/db";
import { employmentTypeLabel, type Job } from "@/lib/jobs";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

// Open positions come from the database on every request; never at build time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Careers",
  description: `${careers.subheading}. ${careers.paragraphs.join(" ")}`,
  path: "/careers",
  ogDescription: careers.paragraphs[0],
});

async function loadJobs(): Promise<Job[] | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    return await listOpenJobs();
  } catch (err) {
    console.error("[careers] could not load jobs:", err instanceof Error ? err.message : err);
    return null;
  }
}

export default async function CareersPage() {
  const jobs = await loadJobs();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <PhotoHero image="/photography/svc-move.jpg" position="50% 55%">
        <HeroCopy
          pill={`${careers.heading} · ${site.metro}, ${site.regionName}`}
          title={
            <>
              Build Your Future With <Accent light>Clear Path</Accent>
            </>
          }
          lede={careers.paragraphs[0]}
          cta={{ label: careers.cta, href: "/careers/apply" }}
          checks={null}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <PathSection id="openings" labelledBy="openings-heading">
          <SectionHead
            label="Open positions"
            id="openings-heading"
            title={
              <>
                Employment <Accent>opportunities</Accent>
              </>
            }
            aside={careers.paragraphs[1]}
          />

          {jobs && jobs.length > 0 ? (
            <ul className="mt-11 grid gap-4 md:grid-cols-2">
              {jobs.map((job) => (
                <li key={job.id}>
                  <Link
                    href={`/careers/${job.slug}`}
                    className="lift group flex h-full flex-col rounded-[1.375rem] border border-warm-rule bg-white p-7"
                  >
                    <span className="flex items-start justify-between gap-6">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[0.875rem] bg-mint">
                        <Icon name="vetted" className="h-6 w-6 text-accent" />
                      </span>
                      <Icon
                        name="arrow"
                        className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                    <h3 className="mt-6 font-display text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">
                      {job.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] font-medium text-accent">
                      {[employmentTypeLabel(job.employment_type), job.schedule, job.location, job.pay_range]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {job.summary && <p className="mt-3 leading-relaxed text-warm-grey">{job.summary}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-11 rounded-(--radius-panel) bg-ground-deep p-8 sm:p-11">
              <p className="font-display text-[1.5rem] font-bold tracking-[-0.02em]">
                No open positions right now — submit a general application.
              </p>
              <p className="mt-3 max-w-[52ch] leading-relaxed text-warm-grey">
                {jobs === null
                  ? `Our job listings are temporarily unavailable. You can still apply below, or call ${site.phone}.`
                  : careers.paragraphs[1]}
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/careers/apply" className={`${ctaClass} px-6 py-4`}>
              Submit a general application
              <Icon name="arrow" className="h-[1.125rem] w-[1.125rem]" />
            </Link>
            {jobs && jobs.length > 0 && (
              <p className="text-warm-grey">Don&rsquo;t see the right fit? We still want to hear from you.</p>
            )}
          </div>
        </PathSection>
        <StandardSection tone="pale" />
        <AreaSection tone="white" />
      </PathRail>
    </>
  );
}
