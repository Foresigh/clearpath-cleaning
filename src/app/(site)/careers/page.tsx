import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { Button, Eyebrow, Grid, Rule, Section } from "@/components/ui";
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

      <PageHero eyebrow={careers.heading} heading={careers.subheading} lede={careers.paragraphs[0]}>
        <p className="text-body text-warm-grey">{careers.paragraphs[1]}</p>
        <div className="mt-8">
          <Button href="/careers/apply" size="lg">
            {careers.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>
      </PageHero>

      <Section tone="recessed" labelledBy="openings-heading">
        <Grid>
          <div className="col-span-4 md:col-span-4">
            <Eyebrow number="01">Open positions</Eyebrow>
            <h2 id="openings-heading" className="mt-6 text-display-m">
              Employment opportunities
            </h2>
          </div>

          <div className="col-span-4 md:col-span-7 md:col-start-6">
            {jobs && jobs.length > 0 ? (
              <ul>
                {jobs.map((job, i) => (
                  <li key={job.id}>
                    {i > 0 && <Rule />}
                    <Link href={`/careers/${job.slug}`} className="group block py-7 md:py-8">
                      <div className="flex items-baseline justify-between gap-6">
                        <h3 className="font-display text-display-s">{job.title}</h3>
                        <Icon
                          name="arrow"
                          className="h-4 w-4 shrink-0 text-accent-deep transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                        />
                      </div>
                      <p className="mt-2 text-eyebrow uppercase text-warm-grey">
                        {[employmentTypeLabel(job.employment_type), job.schedule, job.location, job.pay_range]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      {job.summary && (
                        <p className="mt-3 max-w-[60ch] text-body text-warm-grey">{job.summary}</p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="border-t border-warm-rule pt-8">
                <p className="font-display text-display-s">
                  No open positions right now — submit a general application.
                </p>
                <p className="mt-4 max-w-[52ch] text-body text-warm-grey">
                  {jobs === null
                    ? `Our job listings are temporarily unavailable. You can still apply below, or call ${site.phone}.`
                    : careers.paragraphs[1]}
                </p>
                <div className="mt-8">
                  <Button href="/careers/apply">
                    Submit a general application
                    <Icon name="arrow" className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {jobs && jobs.length > 0 && (
              <p className="mt-10 text-body text-warm-grey">
                Don&rsquo;t see the right fit?{" "}
                <Link href="/careers/apply" className="link-underline text-ink">
                  Submit a general application
                </Link>
                .
              </p>
            )}
          </div>
        </Grid>
      </Section>

      <CtaBand
        heading={careers.subheading}
        body={careers.paragraphs.join(" ")}
        primaryLabel={careers.cta}
        primaryHref="/careers/apply"
      />
    </>
  );
}
