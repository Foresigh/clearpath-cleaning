import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { Stagger, StaggerItem } from "@/components/Motion";
import { Section } from "@/components/ui";
import { estimate } from "@/config/copy";
import { serviceAreaList, site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

const lede = `Proudly serving ${serviceAreaList()} and surrounding ${site.metro} communities.`;

export const metadata: Metadata = pageMeta({
  title: "Service Areas",
  description: `Commercial and residential cleaning in the ${site.metro}. ${lede}`,
  path: "/service-areas",
  ogDescription: lede,
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
        ])}
      />

      <PageHero eyebrow="Service areas" heading={`Service Areas`} lede={lede} />

      <Section tone="dark" labelledBy="areas-heading">
        <h2 id="areas-heading" className="text-display-m">
          {site.metro}, {site.regionName}
        </h2>
        <Stagger
          as="ul"
          className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {site.serviceAreas.map((area) => (
            <StaggerItem as="li" key={area} className="rounded-(--radius-card) bg-white/[0.06] p-6 md:p-8">
              <span className="font-display text-display-s text-on-dark">{area}</span>
            </StaggerItem>
          ))}
          <StaggerItem as="li" className="rounded-(--radius-card) bg-white/[0.06] p-6 md:p-8">
            <span className="text-body text-on-dark-muted">
              And surrounding {site.metro} communities
            </span>
          </StaggerItem>
        </Stagger>
      </Section>

      <CtaBand
        heading={estimate.heading}
        body={estimate.paragraphs.join(" ")}
        tone="light"
      />
    </>
  );
}
