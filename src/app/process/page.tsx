import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { FadeUp } from "@/components/Motion";
import { Eyebrow, Grid, Lede, PhotoSlot, Rule, Section } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Our Process",
  description: "How ClearPath works: vetting, walkthrough, a custom written scope, a consistent crew, and a documented quality check on every visit.",
  path: "/process",
  ogDescription: "Five steps between your first call and a property you no longer have to inspect.",
});

const steps = [
  {
    number: "01",
    name: "Vetting",
    lede: "Before you ever meet us, we have already turned people down.",
    body: "Every hire clears a county, state, and national criminal search, two verified prior employers, and E-Verify — before an offer, not after. Then two weeks paired with a lead before they work in a property unsupervised. The check is repeated annually. Most of what goes wrong in this industry goes wrong at the hire, so that is where we spend the effort.",
    aside: [
      ["Screened", "Criminal, employment, and eligibility"],
      ["Trained", "Two weeks paired before solo work"],
      ["Re-screened", "Every year, not just at hire"],
    ],
    src: "/photography/process-01.jpg",
    alt: "An empty room stripped back before handover, a single wooden shelf unit left against a bare wall.",
  },
  {
    number: "02",
    name: "Walkthrough",
    lede: "Forty-five minutes on site, at no charge, before a number is discussed.",
    body: "We walk the property with you and write down what actually matters: the rug that cannot be wet-mopped, the door that is never locked, the conference room that has to be ready by seven. Quotes given over the phone are guesses, and guesses become disputes in month three.",
    aside: [
      ["On site", "Never over the phone"],
      ["No charge", "And no obligation"],
      ["Recorded", "Notes and measurements, in writing"],
    ],
    src: "/photography/process-02.jpg",
    alt: "An unoccupied office floor seen from the entrance, a run of windows down one side and nothing on the slab.",
  },
  {
    number: "03",
    name: "Custom scope",
    lede: "A checklist for your property. Not a package with your name typed at the top.",
    body: "You receive a written scope — room by room, task by task, with frequency and a fixed price. You approve it before anyone starts. It becomes the document the crew works from and the document quality is measured against, so there is never a question about what was agreed.",
    aside: [
      ["Room by room", "Every task named and scheduled"],
      ["Fixed price", "Agreed before the first visit"],
      ["Yours to change", "Amended in writing, any time"],
    ],
    src: "/photography/process-03.jpg",
    alt: "A stone reception counter, clear except for the veined marble wall behind it.",
  },
  {
    number: "04",
    name: "Consistent crew",
    lede: "A team you will recognize, every visit.",
    body: "Your crew is assigned, not dispatched from a pool. They learn the property — which floors mark, which entrance to use, which room gets missed if you are not paying attention. When someone is out, a trained backup who has worked your property before covers, and you are told in advance rather than after.",
    aside: [
      ["Assigned", "Named crew, not a rotating pool"],
      ["Backed up", "Trained cover who knows the property"],
      ["Announced", "Changes told in advance"],
    ],
    src: "/photography/process-04.jpg",
    alt: "A vacant office floor with square columns and carpet, glazed on two sides.",
  },
  {
    number: "05",
    name: "Quality check",
    lede: "The visit is not finished when the work is finished.",
    body: "The crew lead walks the property against your scope before leaving and logs the result. You can see the log. If something is missed, we return within 24 hours and re-clean it — there is no conversation about whether it counts, and no charge. That is the guarantee, and it is the reason clients stay for years.",
    aside: [
      ["Walked", "Against your scope, every visit"],
      ["Logged", "Recorded and visible to you"],
      ["Corrected", "Within 24 hours, at no charge"],
    ],
    src: "/photography/process-05.jpg",
    alt: "A white gallery corridor lit from a concealed cove, empty, with a doorway at the far end.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Process", path: "/process" },
        ])}
      />

      <PageHero
        eyebrow="Our process"
        heading="Trust is a process, not a promise."
        lede="Five steps between your first call and a property you no longer have to inspect. Nothing about it is improvised."
      />

      {steps.map((step, index) => (
        <Section
          key={step.number}
          tone={index % 2 === 1 ? "dark" : "light"}
          rule={index % 2 === 0 && index !== 0}
          labelledBy={`step-${step.number}`}
        >
          <FadeUp>
            <Grid>
              {/* Alternating side so the eye has to move down the page. */}
              <div
                className={
                  index % 2 === 1
                    ? "col-span-4 md:col-span-6 md:col-start-7 md:row-start-1"
                    : "col-span-4 md:col-span-6"
                }
              >
                <Eyebrow number={step.number} tone={index % 2 === 1 ? "dark" : "light"}>
                  Step {step.number}
                </Eyebrow>
                <h2 id={`step-${step.number}`} className="mt-6 text-display-l">
                  {step.name}
                </h2>
                <Lede tone={index % 2 === 1 ? "dark" : "light"} className="mt-6">
                  {step.lede}
                </Lede>
                <p
                  className={`mt-8 max-w-[62ch] text-body ${
                    index % 2 === 1 ? "text-on-dark-muted" : "text-warm-grey"
                  }`}
                >
                  {step.body}
                </p>

                <Rule tone={index % 2 === 1 ? "dark" : "light"} className="my-10" />

                <dl className="grid gap-8 sm:grid-cols-3">
                  {step.aside.map(([term, detail]) => (
                    <div key={term}>
                      <dt
                        className={`text-eyebrow uppercase ${
                          index % 2 === 1 ? "text-brass-light" : "text-brass-deep"
                        }`}
                      >
                        {term}
                      </dt>
                      <dd
                        className={`mt-3 text-small ${
                          index % 2 === 1 ? "text-on-dark-muted" : "text-warm-grey"
                        }`}
                      >
                        {detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div
                className={
                  index % 2 === 1
                    ? "col-span-4 md:col-span-5 md:col-start-1 md:row-start-1"
                    : "col-span-4 md:col-span-5 md:col-start-8"
                }
              >
                <PhotoSlot
                  tone={index % 2 === 1 ? "dark" : "light"}
                  ratio="4/5"
                  src={step.src}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  alt={step.alt}
                  note="Documentary, editorial. Natural light, warm grade. 4:5 portrait."
                  className="w-full"
                />
              </div>
            </Grid>
          </FadeUp>
        </Section>
      ))}

      {/* The guarantee, stated once, plainly. */}
      <Section tone="recessed" rule labelledBy="guarantee-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-3">
              <Eyebrow number="06">The guarantee</Eyebrow>
            </div>
            <div className="col-span-4 md:col-span-8 md:col-start-5">
              <h2 id="guarantee-heading" className="text-display-l">
                If it is not right, we come back within 24 hours and it costs you nothing.
              </h2>
              <p className="mt-8 max-w-[62ch] text-body text-warm-grey">
                No claim form, no photographs required, no debate about whether it was in scope.
                Tell us and we return. In {site.yearsInBusiness} years the guarantee has been
                invoked rarely, which is the argument for offering it.
              </p>
            </div>
          </Grid>
        </FadeUp>
      </Section>

      <CtaBand
        heading="Start with the walkthrough."
        body="Forty-five minutes, at no charge, and a written scope you own whether or not you hire us."
        secondaryLabel="See what we handle"
        secondaryHref="/services"
      />
    </>
  );
}
