import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import Link from "next/link";
import { PathRail } from "@/components/home/PathRail";
import { Accent, HeroCopy, PathSection, PhotoHero, SectionHead } from "@/components/sections";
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

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: "Apply", path: "/careers/apply" },
        ])}
      />

      <PhotoHero image="/photography/svc-move.jpg" position="50% 55%">
        <HeroCopy
          pill={careers.subheading}
          title={
            job ? (
              <>
                Apply for <Accent light>{job.title}</Accent>
              </>
            ) : (
              <>
                General <Accent light>application</Accent>
              </>
            )
          }
          lede={careers.paragraphs[0]}
          cta={null}
          checks={null}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <PathSection labelledBy="form-heading" tone="pale">
          <SectionHead
            label="Online application"
            id="form-heading"
            title={
              <>
                Join our growing <Accent>team</Accent>
              </>
            }
            aside={
              <>
                {slug && !job
                  ? "That position is no longer open, but you are welcome to submit a general application. "
                  : `${careers.paragraphs[1]} `}
                <Link href="/careers" className="font-semibold text-accent underline-offset-4 hover:underline">
                  See open positions
                </Link>
              </>
            }
          />
          <div className="mt-11 rounded-(--radius-panel) bg-white p-6 sm:p-10">
            <ApplicationForm job={job ? { id: job.id, title: job.title } : undefined} />
          </div>
        </PathSection>
      </PathRail>
    </>
  );
}
