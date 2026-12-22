import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ApplicationForm } from "@/components/ApplicationForm";
import Link from "next/link";
import { PathRail } from "@/components/home/PathRail";
import { Icon } from "@/components/Icons";
import { Accent, HeroCopy, PathSection, PhotoHero, SectionHead } from "@/components/sections";
import { careers } from "@/config/copy";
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

      <PhotoHero image="/photography/svc-move.jpg" position="50% 55%">
        <HeroCopy
          pill={meta ? `${careers.heading} · ${meta}` : careers.heading}
          title={job.title}
          lede={job.summary || careers.paragraphs[0]}
          cta={{ label: careers.cta, href: "#apply" }}
          checks={null}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        {(paragraphs.length > 0 || job.responsibilities.length > 0 || job.requirements.length > 0) && (
          <PathSection labelledBy="role-heading">
            <SectionHead
              label="The role"
              id="role-heading"
              title={
                <>
                  About the <Accent>role</Accent>
                </>
              }
            />
            <div className="mt-11 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              {paragraphs.length > 0 && (
                <div className="max-w-[68ch] space-y-5 text-[1.0625rem] leading-relaxed text-warm-grey">
                  {paragraphs.map((p, i) => (
                    <p key={i} className="whitespace-pre-line">
                      {p}
                    </p>
                  ))}
                </div>
              )}
              <div className="flex flex-col gap-5">
                {[
                  { title: "Responsibilities", items: job.responsibilities },
                  { title: "Requirements", items: job.requirements },
                ]
                  .filter((group) => group.items.length > 0)
                  .map((group) => (
                    <div key={group.title} className="rounded-[1.375rem] bg-ground-deep p-7">
                      <h3 className="font-display text-[1.375rem] font-bold tracking-[-0.02em]">{group.title}</h3>
                      <ul className="mt-5 flex flex-col gap-3">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-3 leading-relaxed">
                            <Icon name="check" className="mt-1 h-[1.125rem] w-[1.125rem] shrink-0 text-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>
          </PathSection>
        )}

        <PathSection id="apply" labelledBy="apply-heading" tone="pale">
          <SectionHead
            label="Apply"
            id="apply-heading"
            title={
              <>
                Apply for <Accent>{job.title}</Accent>
              </>
            }
            aside={
              <>
                It takes about five minutes. Questions? Call{" "}
                <a href={site.phoneHref} className="font-semibold text-ink underline-offset-4 hover:underline">
                  {site.phone}
                </a>
                .{" "}
                <Link href="/careers" className="font-semibold text-accent underline-offset-4 hover:underline">
                  All positions
                </Link>
              </>
            }
          />
          <div className="mt-11 rounded-(--radius-panel) bg-white p-6 sm:p-10">
            <ApplicationForm job={{ id: job.id, title: job.title }} />
          </div>
        </PathSection>
      </PathRail>
    </>
  );
}
