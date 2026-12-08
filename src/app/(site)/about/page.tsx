import type { Metadata } from "next";
import { CtaBand, PageHero, StandardBar } from "@/components/blocks";
import { FadeUp } from "@/components/Motion";
import { Eyebrow, Grid, Lede, PhotoSlot, Rule, Section, TextLink } from "@/components/ui";
import { about, estimate, homeIntro, standard } from "@/config/copy";
import { serviceAreaList, site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: `${about.paragraphs[0]} ${about.paragraphs[1]}`,
  path: "/about",
  ogDescription: about.paragraphs[1],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero eyebrow="About" heading={about.heading} lede={about.paragraphs[0]} />

      {/* ── 01 MISSION ─────────────────────────────────────────────────────── */}
      <Section labelledBy="mission-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <PhotoSlot
                ratio="4/5"
                src="/photography/process-03.jpg"
                alt="A stone reception counter, clear except for the veined marble wall behind it."
                note="Editorial architecture, no people, warm grade. 4:5 portrait."
                sizes="(max-width: 768px) 100vw, 40vw"
                className="w-full"
              />
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-6 md:col-start-7">
            <FadeUp delay={0.1}>
              <Eyebrow number="01">Our mission</Eyebrow>
              <h2 id="mission-heading" className="mt-6 text-display-l">
                {site.tagline}
              </h2>
              <div className="mt-8 max-w-[62ch] space-y-5 text-body text-warm-grey">
                <p>{about.paragraphs[1]}</p>
                <p>{about.paragraphs[2]}</p>
                <p>{homeIntro.paragraphs[1]}</p>
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <StandardBar tone="dark" />

      {/* ── 02 STANDARD ────────────────────────────────────────────────────── */}
      <Section tone="recessed" labelledBy="standard-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="02">{standard.heading}</Eyebrow>
              <h2 id="standard-heading" className="mt-6 text-display-l">
                {standard.subheading}
              </h2>
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-end md:col-span-5 md:col-start-8">
            <FadeUp delay={0.08}>
              <Lede>{standard.intro.replace(/:$/, ".")}</Lede>
              <div className="mt-8">
                <TextLink href="/clear-path-standard">Read the six commitments</TextLink>
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 03 SERVICE AREA ────────────────────────────────────────────────── */}
      <Section tone="dark" labelledBy="area-heading">
        <Grid>
          <div className="col-span-4 md:col-span-6">
            <FadeUp>
              <Eyebrow number="03" tone="dark">
                Service areas
              </Eyebrow>
              <h2 id="area-heading" className="mt-6 text-display-l">
                The {site.metro}.
              </h2>
              <Lede tone="dark" className="mt-6">
                Proudly serving {serviceAreaList()} and surrounding {site.metro} communities.
              </Lede>
              <Rule tone="dark" className="my-10" />
              <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
                {site.serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-3 text-small text-on-dark">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 bg-accent" />
                    {area}
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <CtaBand
        heading={estimate.heading}
        body={estimate.paragraphs.join(" ")}
        secondaryLabel="Read our process first"
        secondaryHref="/process"
      />
    </>
  );
}
