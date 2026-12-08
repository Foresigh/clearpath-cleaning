import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { FadeUp } from "@/components/Motion";
import { Eyebrow, Grid, Lede, PhotoSlot, Section } from "@/components/ui";
import { estimate, processSteps } from "@/config/copy";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Our Process",
  description:
    "How Clear Path works: request an estimate, property assessment, a customized service proposal, service begins, and ongoing quality assurance.",
  path: "/process",
  ogDescription: "Five steps from your first request to ongoing quality assurance.",
});

const photos = [
  {
    src: "/photography/process-01.jpg",
    alt: "An empty room stripped back before handover, a single wooden shelf unit left against a bare wall.",
  },
  {
    src: "/photography/process-02.jpg",
    alt: "An unoccupied office floor seen from the entrance, a run of windows down one side and nothing on the slab.",
  },
  {
    src: "/photography/process-03.jpg",
    alt: "A stone reception counter, clear except for the veined marble wall behind it.",
  },
  {
    src: "/photography/process-04.jpg",
    alt: "A vacant office floor with square columns and carpet, glazed on two sides.",
  },
  {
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
        heading="Our Process"
        lede="Five steps from your first request to ongoing quality assurance."
      />

      {processSteps.map((step, index) => {
        const dark = index % 2 === 1;
        const photo = photos[index];
        return (
          <Section
            key={step.number}
            tone={dark ? "dark" : "light"}
            rule={!dark && index !== 0}
            labelledBy={`step-${step.number}`}
          >
            <FadeUp>
              <Grid>
                <div
                  className={
                    dark
                      ? "col-span-4 flex flex-col justify-center md:col-span-6 md:col-start-7 md:row-start-1"
                      : "col-span-4 flex flex-col justify-center md:col-span-6"
                  }
                >
                  <Eyebrow number={step.number} tone={dark ? "dark" : "light"}>
                    Step {step.number}
                  </Eyebrow>
                  <h2 id={`step-${step.number}`} className="mt-6 text-display-l">
                    {step.name}
                  </h2>
                  <Lede tone={dark ? "dark" : "light"} className="mt-6">
                    {step.body}
                  </Lede>
                </div>

                <div
                  className={
                    dark
                      ? "col-span-4 md:col-span-5 md:col-start-1 md:row-start-1"
                      : "col-span-4 md:col-span-5 md:col-start-8"
                  }
                >
                  <PhotoSlot
                    tone={dark ? "dark" : "light"}
                    ratio="3/2"
                    src={photo.src}
                    sizes="(max-width: 768px) 100vw, 40vw"
                    alt={photo.alt}
                    note="Documentary, editorial. Natural light, warm grade. 3:2."
                    className="w-full"
                  />
                </div>
              </Grid>
            </FadeUp>
          </Section>
        );
      })}

      <CtaBand
        heading={estimate.heading}
        body={estimate.paragraphs.join(" ")}
        secondaryLabel="Read the Clear Path Standard"
        secondaryHref="/clear-path-standard"
      />
    </>
  );
}
