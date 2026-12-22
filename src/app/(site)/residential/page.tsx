import type { Metadata } from "next";
import { CtaBand, DashList, PageHero, StandardBar } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { FadeUp } from "@/components/Motion";
import { Button, Eyebrow, Grid, Lede, PhotoSlot, Section, TextLink } from "@/components/ui";
import { estimate, residential } from "@/config/copy";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Residential Cleaning",
  description: `${residential.subheading} ${residential.paragraphs[0]}`,
  path: "/residential",
  ogDescription: residential.subheading,
});

export default function ResidentialPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Residential cleaning",
            description: residential.paragraphs[0],
            serviceType: "Residential cleaning",
            url: "/residential",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Residential", path: "/residential" },
          ]),
        ]}
      />

      <PageHero
        eyebrow={residential.heading}
        heading={residential.subheading}
        lede={residential.paragraphs[1]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="/contact?path=residential" size="lg">
            {estimate.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
          <TextLink href={site.phoneHref}>{site.phone}</TextLink>
        </div>
      </PageHero>

      <section className="relative -mt-10 px-(--spacing-gutter) pb-(--spacing-section) md:-mt-14">
        <FadeUp>
          <PhotoSlot
            ratio="16/9"
            src="/photography/res-hero.jpg"
            priority
            sizes="100vw"
            alt="A sitting room in soft daylight: a dark sofa, a pale chest of drawers, a floor lamp and two plants against a bare wall."
            note="Hero image. Editorial interior, natural light, no people, warm grade. 16:9."
            className="w-full"
          />
        </FadeUp>
      </section>

      <StandardBar />

      {/* ── 01 SERVICES ────────────────────────────────────────────────────── */}
      <Section labelledBy="services-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="01">Residential services</Eyebrow>
              <h2 id="services-heading" className="mt-6 text-display-l">
                {residential.subheading}
              </h2>
              <Lede className="mt-6">{residential.paragraphs[0]}</Lede>
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-6 md:col-start-7">
            <FadeUp delay={0.08}>
              <DashList items={residential.services} />
              <p className="mt-10 max-w-[52ch] text-body text-warm-grey">
                {residential.paragraphs[1]}
              </p>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 02 PHOTO BAND ──────────────────────────────────────────────────── */}
      <Section tone="dark" labelledBy="plan-heading">
        <Grid>
          <div className="col-span-4 md:col-span-6">
            <FadeUp>
              <PhotoSlot
                tone="dark"
                ratio="4/5"
                src="/photography/res-bedroom.jpg"
                alt="A tidy sitting room with a patterned rug, a low sofa and a radiator beneath a shuttered window."
                note="Editorial interior detail. Natural light, no people, warm grade. 4:5."
                sizes="(max-width: 768px) 100vw, 46vw"
              />
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-5 md:col-start-8">
            <FadeUp delay={0.1}>
              <Eyebrow number="02" tone="dark">
                Personalized cleaning plans
              </Eyebrow>
              <h2 id="plan-heading" className="mt-6 text-display-l">
                {estimate.paragraphs[0]}
              </h2>
              <Lede tone="dark" className="mt-6">
                {estimate.paragraphs[1]}
              </Lede>
              <div className="mt-10">
                <TextLink href="/process" tone="dark">
                  See our process
                </TextLink>
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <CtaBand
        heading={estimate.heading}
        body={estimate.paragraphs.join(" ")}
        primaryHref="/contact?path=residential"
        secondaryLabel="Managing a commercial property instead?"
        secondaryHref="/commercial"
      />
    </>
  );
}
