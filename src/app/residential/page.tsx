import type { Metadata } from "next";
import { CtaBand, PageHero, PriceNote, Testimonials, TrustBar } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { FadeUp, Stagger, StaggerItem } from "@/components/Motion";
import {
  Button,
  Card,
  Eyebrow,
  Grid,
  Lede,
  PhotoSlot,
  Rule,
  Section,
  TextLink,
} from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Residential Cleaning",
  description: `Recurring housekeeping, deep cleans, and turnovers for well-appointed homes across the ${site.metro}. The same vetted crew every visit, from $${site.pricing.residentialFrom}.`,
  path: "/residential",
  ogDescription: `The same vetted crew every visit. Recurring housekeeping, deep cleans, and turnovers across the ${site.metro}.`,
});

const tiers = [
  {
    name: "Essential",
    cadence: "Weekly or biweekly",
    body: "The maintenance rhythm. Kitchens, baths, floors, glass, and surfaces held to the same line every visit.",
    includes: [
      "Kitchens: counters, exteriors, sink, cooktop",
      "Baths: full sanitation, glass, fixtures, mirrors",
      "All floors vacuumed and hard floors damp-mopped",
      "Dusting to reachable height, including sills",
      "Beds made, linens straightened",
      "Trash and recycling out",
    ],
  },
  {
    name: "Signature",
    cadence: "Weekly, with rotating detail",
    body: "Essential, plus a rotating detail zone each visit so the whole house is deep-cleaned across a month without a disruptive reset.",
    includes: [
      "Everything in Essential",
      "One rotating deep zone per visit",
      "Interior glass and window tracks",
      "Baseboards, vents, and door frames",
      "Appliance interiors on a set rotation",
      "Linen change and bed making",
    ],
    featured: true,
  },
  {
    name: "Estate",
    cadence: "Multiple visits weekly",
    body: "For larger properties and households that run on a schedule. A dedicated lead, a standing team, and a keyholder protocol.",
    includes: [
      "Everything in Signature",
      "Dedicated crew lead as your point of contact",
      "Keyholder and alarm-code protocol",
      "Guest-ready turnarounds on request",
      "Coordination with your other household staff",
      "Seasonal deep clean included twice yearly",
    ],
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
      "We travel constantly. I hand them the code and stop thinking about the house. There is no version of that I would give up.",
    name: "Thomas & Reed B.",
    role: "Homeowners",
    context: "Warm Springs",
  },
  {
    quote:
      "The same two people, every Thursday, for three years. My children know their names. That is not a small thing.",
    name: "Priya N.",
    role: "Homeowner",
    context: "East End",
  },
];

export default function ResidentialPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Residential cleaning",
            description: `Recurring housekeeping, deep cleaning, and move-out service for homes across the ${site.metro}.`,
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
        eyebrow="For your home"
        heading="Come home to order."
        lede={`A crew you recognize, a scope in writing, and a house that is the same every time you walk into it. Recurring housekeeping across the ${site.metro}.`}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="/contact?path=residential" size="lg">
            Request a Quote
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
          <TextLink href={site.phoneHref}>{site.phone}</TextLink>
        </div>
      </PageHero>

      <section className="px-(--spacing-gutter) pb-(--spacing-section)">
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

      <TrustBar />

      {/* ── 01 TIERS ───────────────────────────────────────────────────────── */}
      <Section labelledBy="tiers-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-5">
              <Eyebrow number="01">Service tiers</Eyebrow>
              <h2 id="tiers-heading" className="mt-6 text-display-l">
                Three rhythms. Pick the one your house already runs on.
              </h2>
            </div>
            <div className="col-span-4 flex flex-col justify-end md:col-span-5 md:col-start-8">
              <Lede>
                Every tier is written into a checklist for your specific home before the first
                visit. Nothing is assumed and nothing is generic.
              </Lede>
            </div>
          </Grid>
        </FadeUp>

        <Stagger className="mt-16 grid gap-px bg-warm-rule md:mt-20 md:grid-cols-3">
          {tiers.map((tier) => (
            <StaggerItem key={tier.name}>
              <Card className={tier.featured ? "h-full border-0 bg-ground-deep" : "h-full border-0"}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-display-s">{tier.name}</h3>
                  {tier.featured && (
                    <span className="text-eyebrow uppercase text-brass-deep">Most chosen</span>
                  )}
                </div>
                <p className="mt-2 text-eyebrow uppercase text-warm-grey">{tier.cadence}</p>
                <p className="mt-6 text-body text-warm-grey">{tier.body}</p>

                <Rule className="my-8" />

                <p className="text-eyebrow uppercase text-warm-grey">Included</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-small">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-10">
                  <TextLink href="/contact?path=residential">Request this tier</TextLink>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp>
          <div className="mt-16 max-w-md">
            <PriceNote
              from={`$${site.pricing.residentialFrom}`}
              unit="per visit"
              note={site.pricing.residentialNote}
            />
          </div>
        </FadeUp>
      </Section>

      {/* ── 02 THE DIFFERENCE ──────────────────────────────────────────────── */}
      <Section tone="dark" labelledBy="difference-heading">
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
                The difference
              </Eyebrow>
              <h2 id="difference-heading" className="mt-6 text-display-l">
                The work is the same. The consistency is not.
              </h2>
              <div className="mt-8 flex flex-col">
                {[
                  [
                    "A team you'll recognize, every visit",
                    "Your crew is assigned, not dispatched. Changes are rare and you are told in advance.",
                  ],
                  [
                    "A checklist written for your home",
                    "The pantry door that sticks. The rug that cannot be wet-mopped. It is all written down.",
                  ],
                  [
                    "A quality check before they leave",
                    "The lead walks the property against the checklist. It is logged, and you can see it.",
                  ],
                  [
                    "Corrected within 24 hours",
                    "If something is missed, we return. There is no conversation about whether it counts.",
                  ],
                ].map(([title, body], i) => (
                  <div key={title}>
                    {i > 0 && <Rule tone="dark" />}
                    <div className="py-6">
                      <h3 className="font-sans text-body font-medium text-on-dark">{title}</h3>
                      <p className="mt-2 max-w-[48ch] text-small text-on-dark-muted">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      {/* ── 03 BEFORE / AFTER ──────────────────────────────────────────────── */}
      <Section rule labelledBy="ba-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-5">
              <Eyebrow number="03">Before and after</Eyebrow>
              <h2 id="ba-heading" className="mt-6 text-display-l">
                A deep clean, in two frames.
              </h2>
            </div>
            <div className="col-span-4 flex flex-col justify-end md:col-span-5 md:col-start-8">
              <Lede>
                Same room, same light, same lens. We photograph the first deep clean of every new
                home so the standard is on record from day one.
              </Lede>
            </div>
          </Grid>
        </FadeUp>

        <Stagger className="mt-16 grid gap-8 md:mt-20 md:grid-cols-2">
          {[
            // Deliberately left as placeholders. The copy beside these frames
            // promises "same room, same light, same lens" — a claim only a real
            // client shoot can honour. Stock photography here would make the
            // page assert something untrue. See README.
            {
              label: "Before",
              alt: "Placeholder for a client kitchen photographed before its first deep clean.",
              note: "Real client property, shot before first deep clean. Same tripod position as the after frame.",
            },
            {
              label: "After",
              alt: "Placeholder for the same kitchen photographed after service, from the same position.",
              note: "Same room, same lens, same hour. Never re-styled or re-staged.",
            },
          ].map((frame) => (
            <StaggerItem key={frame.label}>
              <PhotoSlot ratio="3/2" alt={frame.alt} note={frame.note} className="w-full" />
              <p className="mt-4 flex items-center gap-3 text-eyebrow uppercase text-warm-grey">
                <span aria-hidden="true" className="h-px w-8 bg-brass" />
                {frame.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Testimonials
        number="04"
        eyebrow="Homeowners"
        heading="Neighbors, mostly."
        items={testimonials}
      />

      <CtaBand
        heading="Come home to order."
        body="Tell us about the house. We will walk it, write the scope, and quote a fixed price before anyone touches anything."
        primaryLabel="Request a Quote"
        primaryHref="/contact?path=residential"
        secondaryLabel="Managing a building instead?"
        secondaryHref="/commercial"
      />
    </>
  );
}
