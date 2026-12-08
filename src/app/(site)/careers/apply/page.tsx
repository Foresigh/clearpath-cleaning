import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Eyebrow, Grid, Lede, Section, TextLink } from "@/components/ui";
import { careers } from "@/config/copy";
import { site } from "@/config/site";
import { getOpenJobBySlug } from "@/lib/data/jobs";
import { isDatabaseConfigured } from "@/lib/db";
import type { Job } from "@/lib/jobs";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Apply — Careers",
  description: `Submit an online application to join the ${site.name} team. ${careers.paragraphs[0]}`,
  path: "/careers/apply",
});

async function loadJob(slug: string | undefined): Promise<Job | null> {
  if (!slug || !isDatabaseConfigured() || !/^[a-z0-9-]{1,100}$/.test(slug)) return null;
  try {
    return await getOpenJobBySlug(slug);
  } catch {
    return null;
  }
}

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const slug = typeof params.job === "string" ? params.job : undefined;
  const job = await loadJob(slug);
  const heading = job ? `Apply for ${job.title}` : "General application";

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: "Apply", path: "/careers/apply" },
        ])}
      />

      <section className="px-(--spacing-gutter) pb-16 pt-16 md:pb-20 md:pt-24">
        <Grid>
          <div className="col-span-4 md:col-span-7">
            <Eyebrow>{careers.subheading}</Eyebrow>
            <h1 className="mt-7 text-display-xl">{heading}</h1>
          </div>
          <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
            <Lede>{careers.paragraphs[0]}</Lede>
            {slug && !job && (
              <p className="mt-6 text-small text-warm-grey">
                That position is no longer open, but you are welcome to submit a general
                application.
              </p>
            )}
            <div className="mt-6">
              <TextLink href="/careers">See open positions</TextLink>
            </div>
          </div>
        </Grid>
      </section>

      <Section tone="recessed" rule labelledBy="form-heading">
        <h2 id="form-heading" className="sr-only">
          Application form
        </h2>
        <Grid>
          <div className="col-span-4 md:col-span-10 lg:col-span-8">
            <ApplicationForm job={job ? { id: job.id, title: job.title } : undefined} />
          </div>
        </Grid>
      </Section>
    </>
  );
}
