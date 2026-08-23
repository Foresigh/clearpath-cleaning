import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { FadeUp } from "@/components/Motion";
import { Eyebrow, Grid, PhotoSlot, Rule, Section, TextLink } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description: `Recurring housekeeping, deep cleaning, move-in and move-out, post-construction, janitorial, and floor care across the ${site.metro}.`,
  path: "/services",
  ogDescription: "Six services, one standard. Recurring housekeeping through post-construction detail.",
});

const services = [
  {
    id: "recurring",
    number: "01",
    name: "Recurring housekeeping",
    audience: "Residential",
    lede: "The maintenance rhythm that makes every other service unnecessary.",
    body: "Weekly, biweekly, or monthly service against a checklist written for your home. The same crew, the same sequence, the same result. Most clients stop noticing us within a month, which is the point.",
    includes: [
      "Kitchens: counters, cabinet exteriors, sink, cooktop, backsplash",
      "Baths: full sanitation, glass, chrome, mirrors, floors",
      "All floors vacuumed; hard floors damp-mopped to finish",
      "Dusting to reachable height, including sills and ledges",
      "Beds made, surfaces reset, trash and recycling removed",
    ],
    cadence: "Weekly · Biweekly · Monthly",
    src: "/photography/svc-recurring.jpg",
    alt: "A minimal kitchen with pale handleless cabinetry, a clear worktop and light from a shuttered window.",
  },
  {
    id: "deep",
    number: "02",
    name: "Deep clean",
    audience: "Residential & commercial",
    lede: "The reset before a season, a sale, or a new service agreement.",
    body: "Everything a recurring visit does not reach. Inside cabinets and appliances, behind and beneath furniture, baseboards, vents, door frames, grout, and window tracks. Usually a one-time engagement, though some clients book it twice a year.",
    includes: [
      "Inside cabinets, drawers, and pantry shelving",
      "Appliance interiors: oven, refrigerator, microwave, dishwasher",
      "Baseboards, crown, vents, switch plates, and door frames",
      "Grout detail and hard-water treatment in baths",
      "Interior glass, sills, and window tracks",
      "Under and behind moveable furniture",
    ],
    cadence: "One time · Semiannual",
    src: "/photography/svc-deep.jpg",
    alt: "A modern bathroom: a stone basin on a floating vanity, a glazed shower, and a recessed shelf holding a few bottles.",
  },
  {
    id: "move",
    number: "03",
    name: "Move-in / move-out",
    audience: "Residential & property management",
    lede: "Empty-property detail, timed to the walkthrough and not to us.",
    body: "A vacant property has nowhere to hide. We clean to the closing inspection standard, work to your calendar, and photograph the finished property so there is a record if a deposit is ever questioned.",
    includes: [
      "Full deep clean of an empty property, top to bottom",
      "Inside every cabinet, closet, drawer, and appliance",
      "Wall spot-cleaning and scuff removal",
      "Garage, patio, and balcony sweep-out",
      "Photographic record on completion",
    ],
    cadence: "One time · Scheduled to closing",
    src: "/photography/svc-move.jpg",
    alt: "An empty room ready for handover: bare white walls, new oak flooring, an open door to a hallway.",
  },
  {
    id: "post-construction",
    number: "04",
    name: "Post-construction",
    audience: "Residential & commercial",
    lede: "Drywall dust does not respond to ordinary cleaning. It responds to sequence.",
    body: "Three phases: rough clean once trades are out, detail clean after final finishes, and a final touch before handover. Skipping the sequence is why a new build still reads dusty a month after move-in.",
    includes: [
      "Phase one: debris removal and rough sweep",
      "Phase two: full dust extraction, ceilings down to floors",
      "Adhesive, paint, and grout haze removal from glass and fixtures",
      "HVAC vent and register cleaning",
      "Phase three: final detail before client walkthrough",
    ],
    cadence: "Three-phase · Scheduled to the build",
    src: "/photography/svc-post-construction.jpg",
    alt: "A newly plastered wall with exposed pipe stubs, lit by a yellow work light on a tripod.",
  },
  {
    id: "janitorial",
    number: "05",
    name: "Janitorial",
    audience: "Commercial",
    lede: "Nightly service, logged, so nobody has to ask whether it happened.",
    body: "Scheduled around your building rather than ours. Every visit closes with a completion log against the agreed scope, and you have access to it. Day porters are available where lobbies and amenity floors need attention during trading hours.",
    includes: [
      "Nightly or scheduled service, five to seven days",
      "Restrooms sanitized, stocked, and logged",
      "Break rooms, kitchens, and amenity floors",
      "Trash, recycling, and compost streams handled separately",
      "Entry glass, lobbies, and elevator cabs",
      "Day porter coverage available",
    ],
    cadence: "Nightly · Five to seven days",
    src: "/photography/svc-janitorial.jpg",
    alt: "An office reception under a slatted timber ceiling, the desk clear and the lighting low and even.",
  },
  {
    id: "floor-care",
    number: "06",
    name: "Floor care",
    audience: "Commercial & residential",
    lede: "Finishes fail on a schedule. So does the maintenance that prevents it.",
    body: "Stone, hardwood, LVT, terrazzo, and carpet, each on the cycle its manufacturer specifies rather than the one that is convenient. We document the cycle so a warranty claim is never in question.",
    includes: [
      "Strip, seal, and refinish on resilient flooring",
      "Stone honing, polishing, and sealing",
      "Hardwood screen and recoat",
      "Hot-water extraction and low-moisture carpet care",
      "Entry matting programs to slow soil ingress",
      "Documented maintenance cycle per finish",
    ],
    cadence: "Quarterly · Semiannual · Annual",
    src: "/photography/svc-floor-care.jpg",
    alt: "Bands of daylight and shadow falling across a pale hall from a run of tall columns.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          ...services.map((s) =>
            serviceSchema({
              name: s.name,
              description: s.body,
              serviceType: s.name,
              url: `/services#${s.id}`,
            }),
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Services"
        heading="Six services, one standard."
        lede="Most clients start with one and add the others as they stop thinking about them. Every one is scoped in writing before it begins."
      />

      {/* Index — a quiet contents list, not a nav bar. */}
      <section className="border-y border-warm-rule px-(--spacing-gutter) py-8">
        <h2 className="sr-only">Contents</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {services.map((service) => (
            <li key={service.id}>
              <a
                href={`#${service.id}`}
                className="link-underline flex items-baseline gap-2 text-small text-warm-grey"
              >
                <span className="text-eyebrow uppercase text-brass-deep">{service.number}</span>
                <span className="text-ink">{service.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {services.map((service, index) => (
        <Section
          key={service.id}
          id={service.id}
          tone={index % 2 === 1 ? "recessed" : "light"}
          rule={index % 2 === 0 && index !== 0}
          labelledBy={`${service.id}-heading`}
          className="scroll-mt-24"
        >
          <FadeUp>
            <Grid>
              <div className="col-span-4 md:col-span-6">
                <Eyebrow number={service.number}>{service.audience}</Eyebrow>
                <h2 id={`${service.id}-heading`} className="mt-6 text-display-l">
                  {service.name}
                </h2>
                <p className="mt-6 max-w-[38ch] font-display text-display-s text-warm-grey">
                  {service.lede}
                </p>
                <p className="mt-8 max-w-[60ch] text-body text-warm-grey">{service.body}</p>

                <Rule className="my-10" />

                <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-16">
                  <div>
                    <p className="text-eyebrow uppercase text-warm-grey">Cadence</p>
                    <p className="mt-3 text-small">{service.cadence}</p>
                  </div>
                  <div>
                    <p className="text-eyebrow uppercase text-warm-grey">Next step</p>
                    <p className="mt-3">
                      <TextLink href="/contact">Request a quote for this</TextLink>
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-4 md:col-span-5 md:col-start-8">
                <PhotoSlot
                  ratio="4/5"
                  src={service.src}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  alt={service.alt}
                  note="Editorial interior. Natural light, no people, warm grade. 4:5 portrait."
                  className="w-full"
                />
                <p className="mt-8 text-eyebrow uppercase text-warm-grey">What is included</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-small text-warm-grey">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brass" />
                      <span className="text-ink">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Grid>
          </FadeUp>
        </Section>
      ))}

      <CtaBand
        heading="Not sure which one you need?"
        body="Say so on the form. A scheduler will read the property, not the checkbox, and recommend the shortest route to the result you want."
        secondaryLabel="Read how we work"
        secondaryHref="/process"
      />
    </>
  );
}
