import type { Metadata } from "next";
import { CtaBand, PageHero, PriceNote, Testimonials, TrustBar } from "@/components/blocks";
import { Icon, type IconName } from "@/components/Icons";
import { FadeUp, Stagger, StaggerItem } from "@/components/Motion";
import { Button, Eyebrow, Grid, Lede, PhotoSlot, Rule, Section, TextLink } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Commercial Cleaning",
  description: `Janitorial, floor care, and compliance-ready cleaning for Class A offices, medical suites, retail, and property portfolios across the ${site.metro}. Request a walkthrough.`,
  path: "/commercial",
  ogDescription: "Vetted crews, logged completion, and a compliance file that arrives before your inspector does.",
});

const industries: { icon: IconName; name: string; body: string; points: string[] }[] = [
  {
    icon: "building",
    name: "Office",
    body: "Class A and professional suites where the lobby is part of the lease pitch.",
    points: [
      "Nightly or scheduled service around your hours",
      "Conference and executive floors detailed daily",
      "Restroom stocking and consumables management",
      "Day porter available for high-traffic lobbies",
    ],
  },
  {
    icon: "medical",
    name: "Medical",
    body: "Practices, dental, and outpatient suites with real infection-control requirements.",
    points: [
      "OSHA and bloodborne pathogen trained crews",
      "Colour-coded microfiber, no cross-contamination",
      "EPA List N disinfectants with dwell-time logs",
      "Exam room protocol documented and auditable",
    ],
  },
  {
    icon: "retail",
    name: "Retail",
    body: "Boutiques, showrooms, and galleries where the floor is the first thing a customer reads.",
    points: [
      "Pre-open or post-close scheduling",
      "Glass, fixtures, and display surfaces detailed",
      "Hard-floor programs matched to your finish",
      "Discreet crews, no service during trading hours",
    ],
  },
  {
    icon: "keys",
    name: "Property management",
    body: "Portfolios, common areas, and turnovers across multiple addresses on one contract.",
    points: [
      "One point of contact across every property",
      "Common areas, amenity floors, and back of house",
      "Unit turnovers scheduled to your leasing calendar",
      "Consolidated monthly reporting and invoicing",
    ],
  },
];

const compliance = [
  {
    title: "Insurance that clears your requirements",
    body: "$2M general liability, workers' compensation on every employee, and janitorial bonding. We issue certificates naming you as additional insured within one business day of request.",
  },
  {
    title: "A compliance file that arrives first",
    body: "SDS sheets, training records, and disinfectant logs are assembled before we start and kept current. When an inspector asks, the folder already exists.",
  },
  {
    title: "W-2 employees, not subcontractors",
    body: "Every person in your building is employed by us, insured by us, and trained by us. There is no chain of vendors between you and the person holding your keys.",
  },
  {
    title: "Documented access control",
    body: "Keys, fobs, and codes are issued to named individuals and logged. Access is revoked the day someone leaves, not the week after.",
  },
];

const vetting = [
  ["01", "Background check", "County, state, and national criminal search before an offer."],
  ["02", "Verified work history", "Two prior employers contacted. No exceptions, no shortcuts."],
  ["03", "E-Verify and I-9", "Employment eligibility confirmed and documented."],
  ["04", "Two weeks paired training", "New hires shadow a lead before they work unsupervised."],
  ["05", "Annual re-screen", "The check is repeated every year, not just at hire."],
];

const testimonials = [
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
  {
    quote:
      "Eleven properties, one invoice, one phone number. I replaced four vendors with them and my week got shorter.",
    name: "Renata K.",
    role: "Director of Operations",
    context: "Regional property portfolio",
  },
];

export default function CommercialPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Commercial cleaning and janitorial",
            description: `Janitorial, floor care, and compliance-ready cleaning for offices, medical suites, retail, and property portfolios across the ${site.metro}.`,
            serviceType: "Commercial cleaning",
            url: "/commercial",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Commercial", path: "/commercial" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="For your business"
        heading="Handled after hours. Ready before yours."
        lede="Vetted W-2 crews, a scope written to your building, and completion logged every night. Your tenants see the result and never see the work."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button href="/contact?path=commercial" size="lg">
            Request a Walkthrough
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
          <TextLink href={site.phoneHref}>{site.phone}</TextLink>
        </div>
      </PageHero>

      <section className="px-(--spacing-gutter) pb-(--spacing-section)">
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

      <TrustBar />

      {/* ── 01 INDUSTRIES ──────────────────────────────────────────────────── */}
      <Section labelledBy="industries-heading">
        <FadeUp>
          <Grid>
            <div className="col-span-4 md:col-span-5">
              <Eyebrow number="01">Industries served</Eyebrow>
              <h2 id="industries-heading" className="mt-6 text-display-l">
                Four building types. Four different standards.
              </h2>
            </div>
            <div className="col-span-4 flex flex-col justify-end md:col-span-5 md:col-start-8">
              <Lede>
                A medical suite and a showroom have almost nothing in common. We do not run one
                program across both and hope.
              </Lede>
            </div>
          </Grid>
        </FadeUp>

        <Stagger as="ul" className="mt-16 grid gap-px bg-warm-rule md:mt-20 md:grid-cols-2">
          {industries.map((industry) => (
            <StaggerItem as="li" key={industry.name} className="bg-ground p-8 md:p-12">
              <Icon name={industry.icon} className="h-7 w-7 text-brass-deep" />
              <h3 className="mt-6 font-display text-display-s">{industry.name}</h3>
              <p className="mt-4 max-w-[44ch] text-body text-warm-grey">{industry.body}</p>
              <ul className="mt-8 flex flex-col gap-3">
                {industry.points.map((point) => (
                  <li key={point} className="flex gap-3 text-small">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brass" />
                    {point}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp>
          <div className="mt-16 max-w-md">
            <PriceNote
              from={`$${site.pricing.commercialFrom.toFixed(2)}`}
              unit="per sq ft / month"
              note={site.pricing.commercialNote}
            />
          </div>
        </FadeUp>
      </Section>

      {/* ── 02 COMPLIANCE ──────────────────────────────────────────────────── */}
      <Section tone="dark" labelledBy="compliance-heading">
        <Grid>
          <div className="col-span-4 md:col-span-4">
            <FadeUp>
              <Eyebrow number="02" tone="dark">
                Compliance &amp; insurance
              </Eyebrow>
              <h2 id="compliance-heading" className="mt-6 text-display-m md:sticky md:top-32">
                The paperwork is finished before the first shift.
              </h2>
            </FadeUp>
          </div>
          <Stagger as="ul" className="col-span-4 md:col-span-7 md:col-start-6">
            {compliance.map((item, i) => (
              <StaggerItem as="li" key={item.title}>
                {i > 0 && <Rule tone="dark" className="my-8" />}
                <h3 className="font-display text-display-s text-on-dark">{item.title}</h3>
                <p className="mt-4 max-w-[60ch] text-body text-on-dark-muted">{item.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Grid>
      </Section>

      {/* ── 03 STAFFING ────────────────────────────────────────────────────── */}
      <Section rule labelledBy="staffing-heading">
        <Grid>
          <div className="col-span-4 md:col-span-5">
            <FadeUp>
              <Eyebrow number="03">Staffing &amp; vetting</Eyebrow>
              <h2 id="staffing-heading" className="mt-6 text-display-l">
                Five gates before anyone holds your keys.
              </h2>
              <Lede className="mt-6">
                Most incidents in this industry trace back to hiring. We treat the hire as the
                security control, because it is.
              </Lede>
              <div className="mt-10">
                <TextLink href="/process">See the full process</TextLink>
              </div>
            </FadeUp>
          </div>

          <Stagger as="ol" className="col-span-4 md:col-span-6 md:col-start-7">
            {vetting.map(([n, title, body], i) => (
              <StaggerItem as="li" key={n}>
                {i > 0 && <Rule />}
                <div className="flex gap-6 py-6">
                  <span className="text-eyebrow uppercase text-brass-deep">{n}</span>
                  <div>
                    <h3 className="font-sans text-body font-medium">{title}</h3>
                    <p className="mt-2 max-w-[48ch] text-small text-warm-grey">{body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Grid>
      </Section>

      <Testimonials
        number="04"
        eyebrow="Operators"
        heading="The people who sign the invoice."
        items={testimonials}
        tone="dark"
      />

      <CtaBand
        heading="Request a walkthrough."
        body="Forty-five minutes on site, at no charge. You get a written scope, a fixed monthly price, and a certificate of insurance before you decide anything."
        primaryLabel="Request a Walkthrough"
        primaryHref="/contact?path=commercial"
        secondaryLabel="Looking for home service instead?"
        secondaryHref="/residential"
        tone="light"
      />
    </>
  );
}
