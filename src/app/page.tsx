import type { Metadata } from "next";
import { CtaBand, PriceNote, Testimonials, TrustBar } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { FadeUp, Stagger, StaggerItem } from "@/components/Motion";
import { SplitPath } from "@/components/SplitPath";
import { Button, Eyebrow, Grid, Lede, PhotoSlot, Rule, Section, TextLink } from "@/components/ui";
import { site } from "@/config/site";
import { JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${site.name} — Commercial and Residential Cleaning in ${site.address.city}`,
  description: `Premium commercial and residential cleaning for the ${site.metro}. Vetted crews, the same team every visit, and a documented quality check. Request a quote.`,
  alternates: { canonical: "/" },
};

const services = [
  {
    href: "/services#recurring",
    title: "Recurring housekeeping",
    body: "Weekly, biweekly, or monthly. A scope written for your home, followed the same way each visit.",
  },
  {
    href: "/services#deep",
    title: "Deep clean",
    body: "Inside cabinets, behind appliances, baseboards, vents, grout. The reset before a season or a sale.",
  },
  {
    href: "/services#janitorial",
    title: "Janitorial",
    body: "Nightly or scheduled service for offices, medical suites, and retail, with logged completion.",
  },
  {
    href: "/services#floor-care",
    title: "Floor care",
    body: "Stone, hardwood, LVT, and carpet — stripped, refinished, and maintained on a documented cycle.",
  },
  {
    href: "/services#move",
    title: "Move-in / move-out",
    body: "Empty-property detail for closings, leases, and turnovers, timed to the walkthrough.",
  },
  {
    href: "/services#post-construction",
    title: "Post-construction",
    body: "Three-phase debris and dust removal so a finished build shows the way the drawings promised.",
  },
];

const testimonials = [
  {
    quote:
      "Four years and I have never once had to send a note about something missed. That is the entire value.",
    name: "Marguerite L.",
    role: "Homeowner",
    context: "North End",
  },
  {
    quote:
      "Our tenants notice the building before they notice the lease. ClearPath is why the building shows well.",
    name: "David O.",
    role: "Property Manager",
    context: "Class A office, Downtown Boise",
  },
  {
    quote:
      "They arrived with their own compliance file. Our inspector had no questions. Nobody has ever done that for us.",
    name: "Dr. Anne P.",
    role: "Practice Administrator",
    context: "Multi-suite medical practice",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Commercial and residential cleaning",
          description: `Recurring housekeeping, deep cleaning, janitorial, and floor care across the ${site.metro}.`,
          serviceType: "Cleaning service",
          url: "/",
        })}
      />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="px-(--spacing-gutter) pb-16 pt-14 md:pb-20 md:pt-24">
        <Grid>
          <div className="col-span-4 md:col-span-8">
            <FadeUp>
              <Eyebrow>
                Commercial &amp; residential · {site.address.city}, {site.address.region}
              </Eyebrow>
              <h1 className="mt-8 text-display-xl">
                A standard you
                <br />
                stop having to check.
              </h1>
            </FadeUp>
          </div>

          <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
            <FadeUp delay={0.12}>
              <Lede>
                ClearPath keeps homes and workplaces across the {site.metro} in order. The same
                crew, a written scope, and a quality check before anyone leaves.
              </Lede>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button href="/contact" size="lg">
                  Request a Quote
                  <Icon name="arrow" className="h-4 w-4" />
                </Button>
                <TextLink href={site.phoneHref}>{site.phone}</TextLink>
              </div>
            </FadeUp>
          </div>
        </Grid>

        {/* The split. Two audiences, two doors, first screen. */}
        <Stagger className="mt-16 md:mt-24">
          <Grid>
            <SplitPath />
          </Grid>
        </Stagger>
      </section>

      <TrustBar />

      {/* ── 01 POSITIONING ─────────────────────────────────────────────────── */}
      <Section labelledBy="positioning-heading">
        <Grid>
          <div className="col-span-4 md:col-span-3">
            <FadeUp>
              <Eyebrow number="01">Why ClearPath</Eyebrow>
            </FadeUp>
          </div>
          <div className="col-span-4 md:col-span-8 md:col-start-5">
            <FadeUp delay={0.08}>
              <h2 id="positioning-heading" className="text-display-l">
                You are not buying a cleaning. You are buying the end of a recurring problem.
              </h2>
              <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
                <p className="text-body text-warm-grey">
                  Most services rotate strangers through your property and hope you do not notice.
                  We assign a crew and keep them. They learn the building — which floors mark, which
                  rooms get missed, which door is never locked. After a month they know it better
                  than the last company knew it in a year.
                </p>
                <p className="text-body text-warm-grey">
                  Every scope is written down before the first visit and checked at the end of every
                  one. If something is wrong, it is corrected within 24 hours, without a
                  conversation about whose fault it was. That is the whole arrangement, and it is
                  why clients stay for {site.yearsInBusiness} years.
                </p>
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 02 SERVICES ────────────────────────────────────────────────────── */}
      <Section tone="recessed" labelledBy="services-heading">
        <Grid>
          <div className="col-span-4 md:col-span-4">
            <FadeUp>
              <Eyebrow number="02">What we do</Eyebrow>
              <h2 id="services-heading" className="mt-6 text-display-m">
                Six services, one standard.
              </h2>
              <p className="mt-6 max-w-[36ch] text-body text-warm-grey">
                Most clients start with one and add the others as they stop thinking about them.
              </p>
              <div className="mt-8">
                <TextLink href="/services">All services</TextLink>
              </div>
            </FadeUp>
          </div>

          <Stagger as="ul" className="col-span-4 md:col-span-7 md:col-start-6">
            {services.map((service, i) => (
              <StaggerItem as="li" key={service.href}>
                {i > 0 && <Rule />}
                <a href={service.href} className="group block py-7 md:py-8">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="font-display text-display-s">{service.title}</h3>
                    <Icon
                      name="arrow"
                      className="h-4 w-4 shrink-0 translate-y-[-0.15em] text-brass-deep opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </div>
                  <p className="mt-3 max-w-[52ch] text-body text-warm-grey">{service.body}</p>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </Grid>
      </Section>

      {/* ── 03 PROCESS TEASER ──────────────────────────────────────────────── */}
      <Section tone="dark" labelledBy="process-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="03" tone="dark">
                Our process
              </Eyebrow>
              <h2 id="process-heading" className="mt-6 text-display-l">
                Trust is a process, not a promise.
              </h2>
              <Lede tone="dark" className="mt-6">
                Five steps between your first call and a property you no longer have to inspect.
                Nothing about it is improvised.
              </Lede>
              <div className="mt-10">
                <Button href="/process" variant="on-dark">
                  See the process
                  <Icon name="arrow" className="h-4 w-4" />
                </Button>
              </div>
            </FadeUp>
          </div>

          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <FadeUp delay={0.1}>
              <PhotoSlot
                tone="dark"
                ratio="3/2"
                src="/photography/entry-hall.jpg"
                alt="A quiet concrete corridor, empty, lit by a long angled window running the length of one wall."
                note="Editorial architecture, no people, warm grade. 3:2 landscape."
                sizes="(max-width: 768px) 100vw, 48vw"
              />
              <ol className="mt-10 flex flex-col">
                {[
                  ["01", "Vetting", "Every hire is background-checked and trained before a first visit."],
                  ["02", "Walkthrough", "We visit the property and write down what matters to you."],
                  ["03", "Custom scope", "A documented checklist, priced and agreed before we begin."],
                ].map(([n, title, body], i) => (
                  <li key={n}>
                    {i > 0 && <Rule tone="dark" />}
                    <div className="flex gap-6 py-5">
                      <span className="text-eyebrow uppercase text-brass-light">{n}</span>
                      <div>
                        <h3 className="font-sans text-body font-medium text-on-dark">{title}</h3>
                        <p className="mt-1 text-small text-on-dark-muted">{body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 04 PROOF ───────────────────────────────────────────────────────── */}
      <Testimonials
        number="04"
        eyebrow="Clients"
        heading="What clients actually say when you ask them."
        items={testimonials}
      />

      {/* ── 05 PRICING ─────────────────────────────────────────────────────── */}
      <Section tone="recessed" rule labelledBy="pricing-heading">
        <Grid>
          <div className="col-span-4 md:col-span-4">
            <FadeUp>
              <Eyebrow number="05">Investment</Eyebrow>
              <h2 id="pricing-heading" className="mt-6 text-display-m">
                Published, so there is nothing to negotiate.
              </h2>
              <p className="mt-6 max-w-[38ch] text-body text-warm-grey">
                Final pricing follows the walkthrough. These are the floors, and they hold.
              </p>
            </FadeUp>
          </div>
          <div className="col-span-4 grid gap-10 md:col-span-7 md:col-start-6 md:grid-cols-2 md:gap-12">
            <FadeUp delay={0.08}>
              <PriceNote
                from={`$${site.pricing.residentialFrom}`}
                unit="per visit"
                note={`Residential. ${site.pricing.residentialNote}`}
              />
            </FadeUp>
            <FadeUp delay={0.16}>
              <PriceNote
                from={`$${site.pricing.commercialFrom.toFixed(2)}`}
                unit="per sq ft / month"
                note={`Commercial. ${site.pricing.commercialNote}`}
              />
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <CtaBand
        heading="Tell us about the property."
        body="Six questions, about two minutes. We reply within one business day with a walkthrough time and a written scope."
        secondaryLabel="Or read how we work first"
        secondaryHref="/process"
      />
    </>
  );
}
