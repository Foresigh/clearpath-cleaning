import type { Metadata } from "next";
import { CtaBand, PageHero, TrustBar } from "@/components/blocks";
import { FadeUp, Stagger, StaggerItem } from "@/components/Motion";
import { Eyebrow, Grid, Lede, PhotoSlot, Rule, Section } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: `ClearPath has kept homes and workplaces across the ${site.metro} in order since ${site.founded}. W-2 crews, documented scopes, and a standard that does not move.`,
  path: "/about",
  ogDescription: `Founded ${site.founded}. Employees, not subcontractors. A standard that does not move.`,
});

const values = [
  {
    number: "01",
    name: "Discretion",
    body: "We are in your home or your building when you are not. Crews do not photograph properties, do not discuss clients, and do not use your address as a portfolio piece without written permission.",
  },
  {
    number: "02",
    name: "Consistency",
    body: "A good clean once is not a service. The standard has to survive a crew change, a holiday week, and the fourth year of a contract. Everything we document exists to make that possible.",
  },
  {
    number: "03",
    name: "Employment",
    body: "Every person is a W-2 employee with a living wage, paid training, and health coverage. Subcontracting moves risk onto the person holding your keys, and it shows up in the work.",
  },
  {
    number: "04",
    name: "Plain dealing",
    body: "Fixed prices, written scopes, and no auto-renewal traps. If a service stops making sense for you, cancel it with thirty days' notice and we will part on good terms.",
  },
];

const team = [
  {
    name: "Nadia Okonjo",
    role: "Founder",
    body: `Cleaned houses for six years, then spent four managing a commercial contract and watching how much of the outcome came down to whether the same people came back. Started ClearPath in ${site.founded} to run it the other way.`,
    alt: "A portrait of the founder in a bright, spare office, seated, looking directly at the camera.",
  },
  {
    name: "Marcus Delaine",
    role: "Director of Operations",
    body: "Runs scheduling, crew assignment, and the quality log. If your crew is changing next week, Marcus is the person who called you about it first.",
    alt: "A portrait of the operations director standing at a window in an office, holding a printed schedule.",
  },
  {
    name: "Rosa Villanueva",
    role: "Head of Training",
    body: "Every hire spends two weeks with Rosa before working unsupervised. She wrote the room-by-room sequence the whole company works from.",
    alt: "A portrait of the head of training in a supply room, checking equipment on a shelf.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About"
        heading="We built the company we could not hire."
        lede={`ClearPath has kept homes and workplaces across the ${site.metro} in order since ${site.founded}.`}
      />

      {/* ── 01 FOUNDER STORY ───────────────────────────────────────────────── */}
      <Section labelledBy="story-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <PhotoSlot
                ratio="4/5"
                alt="A portrait of the founder in a bright, spare room, seated by a window, looking directly at the camera."
                note="Founder portrait. Natural light, warm grade, no props. 4:5 portrait."
                className="w-full"
              />
            </FadeUp>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-6 md:col-start-7">
            <FadeUp delay={0.1}>
              <Eyebrow number="01">The founder</Eyebrow>
              <h2 id="story-heading" className="mt-6 text-display-l">
                Nadia cleaned houses for six years before she ran anything.
              </h2>
              <div className="mt-8 max-w-[62ch] space-y-5 text-body text-warm-grey">
                <p>
                  She learned the work from the inside, then spent four years managing a commercial
                  contract for a company that treated crews as interchangeable. Clients complained
                  constantly. The work was not worse than anyone else&rsquo;s — it was simply never
                  the same twice.
                </p>
                <p>
                  ClearPath started in {site.founded} with one crew and a rule: the same people go
                  back to the same property, and everything they are supposed to do is written
                  down. {site.yearsInBusiness} years later that is still the entire operating
                  theory. Crews stay an average of five years, which is why clients stay longer.
                </p>
                <p>
                  We are not the cheapest option in the {site.metro} and have never tried to be.
                  Clients who leave over price generally come back within a year.
                </p>
              </div>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <TrustBar tone="dark" />

      {/* ── 02 VALUES ──────────────────────────────────────────────────────── */}
      <Section tone="recessed" labelledBy="values-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-5">
              <Eyebrow number="02">What we hold to</Eyebrow>
              <h2 id="values-heading" className="mt-6 text-display-l">
                Four things we will not trade away.
              </h2>
            </div>
            <div className="col-span-4 flex flex-col justify-end md:col-span-5 md:col-start-8">
              <Lede>
                These are operating constraints, not slogans. Each one costs us money, and each one
                is the reason the work stays consistent.
              </Lede>
            </div>
          </Grid>
        </FadeUp>

        <Stagger as="ul" className="mt-16 grid gap-px bg-warm-rule md:mt-20 md:grid-cols-2">
          {values.map((value) => (
            <StaggerItem as="li" key={value.number} className="bg-ground-deep p-8 md:p-12">
              <Eyebrow number={value.number}>{value.name}</Eyebrow>
              <p className="mt-6 max-w-[52ch] text-body text-warm-grey">{value.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── 03 TEAM ────────────────────────────────────────────────────────── */}
      <Section rule labelledBy="team-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-6">
              <Eyebrow number="03">The people</Eyebrow>
              <h2 id="team-heading" className="mt-6 text-display-l">
                You will speak to one of three people.
              </h2>
            </div>
            <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
              <Lede>
                There is no call centre and no ticket queue. The person who answers already knows
                your property.
              </Lede>
            </div>
          </Grid>
        </FadeUp>

        <Stagger as="ul" className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {team.map((person) => (
            <StaggerItem as="li" key={person.name}>
              <PhotoSlot
                ratio="4/5"
                alt={person.alt}
                note="Team portrait. Natural light, consistent warm grade across all three. 4:5."
                className="w-full"
              />
              <h3 className="mt-6 font-display text-display-s">{person.name}</h3>
              <p className="mt-2 text-eyebrow uppercase text-warm-grey">{person.role}</p>
              <p className="mt-5 text-small text-warm-grey">{person.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── 04 SERVICE AREA ────────────────────────────────────────────────── */}
      <Section tone="dark" labelledBy="area-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="04" tone="dark">
                Service area
              </Eyebrow>
              <h2 id="area-heading" className="mt-6 text-display-l">
                The {site.metro}, and not much beyond it.
              </h2>
              <Lede tone="dark" className="mt-6">
                Crews that travel an hour arrive tired and leave early. We stay inside the radius we
                can serve properly.
              </Lede>

              <Rule tone="dark" className="my-10" />

              <ul className="grid grid-cols-2 gap-x-8 gap-y-4">
                {site.serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-3 text-small text-on-dark">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 bg-brass" />
                    {area}
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-small text-on-dark-muted">
                Just outside the list? Ask. Commercial contracts over 10,000 sq ft are often worth
                the drive.
              </p>
            </FadeUp>
          </div>

          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <FadeUp delay={0.1}>
              <PhotoSlot
                tone="dark"
                ratio="1/1"
                alt={`A minimal map of the ${site.metro} marking the neighborhoods ClearPath serves, drawn in brass hairlines on a dark ground.`}
                note="Custom map illustration. Hairline strokes in brass on the brand green. No pins, no clip-art markers."
                className="w-full"
              />
              <address className="mt-8 not-italic text-small text-on-dark-muted">
                <span className="block text-on-dark">{site.legalName}</span>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </address>
            </FadeUp>
          </div>
        </Grid>
      </Section>

      <CtaBand
        heading="Come see whether we are right for it."
        body="A walkthrough costs nothing and takes forty-five minutes. You keep the written scope either way."
        secondaryLabel="Read the process first"
        secondaryHref="/process"
      />
    </>
  );
}
