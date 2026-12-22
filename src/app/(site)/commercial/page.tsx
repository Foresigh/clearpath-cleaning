import type { Metadata } from "next";
import { CtaBand, DashList, PageHero, StandardBar } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { FadeUp, Stagger, StaggerItem } from "@/components/Motion";
import { Button, Eyebrow, Grid, Lede, PhotoSlot, Section, TextLink } from "@/components/ui";
import { commercial, estimate, supplyManagement } from "@/config/copy";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Commercial Cleaning",
  description: `Routine janitorial, specialized cleaning and complete facility supply management for offices, retail, churches, fitness centers, apartment communities and more across the ${site.metro}.`,
  path: "/commercial",
  ogDescription: `${supplyManagement.heading}. ${supplyManagement.subheading}`,
});

export default function CommercialPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: commercial.janitorial.heading,
            description: `${commercial.janitorial.items.join("; ")}.`,
            serviceType: "Commercial cleaning",
            url: "/commercial#janitorial",
          }),
          serviceSchema({
            name: commercial.specialized.heading,
            description: `${commercial.specialized.items.join("; ")}. ${commercial.specialized.note}`,
            serviceType: "Commercial cleaning",
            url: "/commercial#specialized",
          }),
          serviceSchema({
            name: supplyManagement.heading,
            description: `${supplyManagement.paragraphs[1]} ${supplyManagement.items.join(", ")}.`,
            serviceType: "Facility supply management",
            url: "/commercial#supply",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Commercial", path: "/commercial" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Commercial cleaning"
        heading={commercial.heading}
        lede={`Routine janitorial, specialized cleaning and complete facility supply management — ${supplyManagement.subheading.toLowerCase()}`}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="/contact?path=commercial" size="lg">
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
            src="/photography/com-hero.jpg"
            priority
            sizes="100vw"
            alt="An empty lounge on an upper office floor: low seating, a ring pendant light, and a glazed wall onto the skyline."
            note="Hero image. Editorial architecture, no people, warm grade. 16:9."
            className="w-full"
          />
        </FadeUp>
      </section>

      <StandardBar />

      {/* ── 01 PROPERTY TYPES ──────────────────────────────────────────────── */}
      <Section labelledBy="properties-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-5">
              <Eyebrow number="01">Properties we serve</Eyebrow>
              <h2 id="properties-heading" className="mt-6 text-display-l">
                {commercial.intro}
              </h2>
            </div>
            <div className="col-span-4 md:col-span-6 md:col-start-7">
              <Stagger as="ul" className="grid gap-2.5 sm:grid-cols-2">
                {commercial.propertyTypes.map((type) => (
                  <StaggerItem as="li" key={type} className="rounded-[0.875rem] bg-ground-deep p-5 font-semibold">
                    <span className="text-body">{type}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Grid>
        </FadeUp>
      </Section>

      {/* ── 02 ROUTINE JANITORIAL ──────────────────────────────────────────── */}
      <Section tone="recessed" id="janitorial" labelledBy="janitorial-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="02">Routine janitorial</Eyebrow>
              <h2 id="janitorial-heading" className="mt-6 text-display-l">
                {commercial.janitorial.heading}
              </h2>
              <PhotoSlot
                ratio="3/2"
                src="/photography/svc-janitorial.jpg"
                alt="An office reception under a slatted timber ceiling, the desk clear and the lighting low and even."
                note="Editorial architecture, no people, warm grade. 3:2."
                sizes="(max-width: 768px) 100vw, 40vw"
                className="mt-10 w-full"
              />
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-6 md:col-start-7">
            <FadeUp delay={0.08}>
              <DashList items={commercial.janitorial.items} />
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 03 SPECIALIZED ─────────────────────────────────────────────────── */}
      <Section rule id="specialized" labelledBy="specialized-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="03">Specialized cleaning</Eyebrow>
              <h2 id="specialized-heading" className="mt-6 text-display-l">
                {commercial.specialized.heading}
              </h2>
              <Lede className="mt-6">{commercial.specialized.note}</Lede>
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-6 md:col-start-7">
            <FadeUp delay={0.08}>
              <DashList items={commercial.specialized.items} columns={2} />
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 04 FACILITY SUPPLY MANAGEMENT ──────────────────────────────────── */}
      <Section tone="dark" id="supply" labelledBy="supply-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="04" tone="dark">
                {supplyManagement.heading}
              </Eyebrow>
              <h2 id="supply-heading" className="mt-6 text-display-l md:sticky md:top-32">
                {supplyManagement.subheading}
              </h2>
            </FadeUp>
          </div>
          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <FadeUp delay={0.08}>
              <Lede tone="dark">{supplyManagement.paragraphs[0]}</Lede>
              <p className="mt-6 max-w-[60ch] text-body text-on-dark-muted">
                {supplyManagement.paragraphs[1]}
              </p>
              <DashList items={supplyManagement.items} tone="dark" columns={2} className="mt-8" />
              <div className="mt-10 max-w-[60ch] space-y-5 text-body text-on-dark-muted">
                {supplyManagement.closing.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <CtaBand
        heading={estimate.heading}
        body={estimate.paragraphs.join(" ")}
        primaryHref="/contact?path=commercial"
        secondaryLabel="Looking for home cleaning instead?"
        secondaryHref="/residential"
        tone="light"
      />
    </>
  );
}
