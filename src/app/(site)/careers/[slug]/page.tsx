import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ApplicationForm } from "@/components/ApplicationForm";
import { DashList } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { Button, Eyebrow, Grid, Lede, Section, TextLink } from "@/components/ui";
import { site } from "@/config/site";
import { getOpenJobBySlug } from "@/lib/data/jobs";
import { isDatabaseConfigured } from "@/lib/db";
import { employmentTypeLabel, employmentTypes, type Job } from "@/lib/jobs";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const dynamic = "force-dynamic";

/** Deduplicated between generateMetadata and the page within one request. */
const loadJob = cache(async (slug: string): Promise<Job | null> => {
  if (!isDatabaseConfigured() || !/^[a-z0-9-]{1,100}$/.test(slug)) return null;
  try {
    return await getOpenJobBySlug(slug);
  } catch (err) {
    console.error("[careers] could not load job:", err instanceof Error ? err.message : err);
    return null;
  }
});

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await loadJob(slug);
  if (!job) return { title: "Position not found", robots: { index: false } };
  return pageMeta({
    title: `${job.title} — Careers`,
    description: job.summary || `Apply for ${job.title} at ${site.name}.`,
    path: `/careers/${job.slug}`,
  });
}

function jobPostingSchema(job: Job) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.summary, job.description].filter(Boolean).join("\n\n") || job.title,
    datePosted: (job.published_at ?? job.created_at).toISOString(),
    employmentType: employmentTypes.find((t) => t.value === job.employment_type)?.schema,
    hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.url },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || site.metro,
        addressRegion: site.region,
        addressCountry: "US",
      },
    },
    directApply: true,
    url: `${site.url}/careers/${job.slug}`,
  };
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;
  const job = await loadJob(slug);
  if (!job) notFound();

  const meta = [employmentTypeLabel(job.employment_type), job.schedule, job.location, job.pay_range]
    .filter(Boolean)
    .join(" · ");
  const paragraphs = job.description.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          jobPostingSchema(job),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Careers", path: "/careers" },
            { name: job.title, path: `/careers/${job.slug}` },
          ]),
        ]}
      />

      <section className="px-(--spacing-gutter) pb-16 pt-16 md:pb-20 md:pt-24">
        <Grid>
          <div className="col-span-4 md:col-span-8">
            <Eyebrow>Careers</Eyebrow>
            <h1 className="mt-7 text-display-xl">{job.title}</h1>
            <p className="mt-6 text-eyebrow uppercase text-warm-grey">{meta}</p>
          </div>
          <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
            {job.summary && <Lede>{job.summary}</Lede>}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="#apply" size="lg">
                Apply Now
                <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <TextLink href="/careers">All positions</TextLink>
            </div>
          </div>
        </Grid>
      </section>

      {(paragraphs.length > 0 || job.responsibilities.length > 0 || job.requirements.length > 0) && (
        <Section rule labelledBy="role-heading">
          <Grid>
            <div className="col-span-4 md:col-span-4">
              <h2 id="role-heading" className="text-display-m">
                About the role
              </h2>
            </div>
            <div className="col-span-4 flex flex-col gap-12 md:col-span-7 md:col-start-6">
              {paragraphs.length > 0 && (
                <div className="max-w-[68ch] space-y-5 text-body text-warm-grey">
                  {paragraphs.map((p, i) => (
                    <p key={i} className="whitespace-pre-line">
                      {p}
                    </p>
                  ))}
                </div>
              )}
              {job.responsibilities.length > 0 && (
                <div>
                  <h3 className="font-display text-display-s">Responsibilities</h3>
                  <DashList items={job.responsibilities} className="mt-6" />
                </div>
              )}
              {job.requirements.length > 0 && (
                <div>
                  <h3 className="font-display text-display-s">Requirements</h3>
                  <DashList items={job.requirements} className="mt-6" />
                </div>
              )}
            </div>
          </Grid>
        </Section>
      )}

      <Section tone="recessed" id="apply" labelledBy="apply-heading">
        <Grid>
          <div className="col-span-4 md:col-span-4">
            <Eyebrow number="01">Apply</Eyebrow>
            <h2 id="apply-heading" className="mt-6 text-display-m">
              Apply for {job.title}
            </h2>
            <p className="mt-6 max-w-[36ch] text-body text-warm-grey">
              It takes about five minutes. Questions? Call{" "}
              <a href={site.phoneHref} className="link-underline text-ink">
                {site.phone}
              </a>
              .
            </p>
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <ApplicationForm job={{ id: job.id, title: job.title }} />
          </div>
        </Grid>
      </Section>
    </>
  );
}
