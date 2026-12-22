import type { Metadata } from "next";
import { CommercialServices } from "@/components/home/ServicePanels";
import { PathRail } from "@/components/home/PathRail";
import {
  Accent,
  CareersStrip,
  EstimateSection,
  HeroCopy,
  PathSection,
  PhotoHero,
  ProcessSection,
  SectionHead,
  StandardSection,
  SupplySection,
} from "@/components/sections";
import { commercial, estimate, homeIntro, supplyManagement } from "@/config/copy";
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

      <PhotoHero image="/photography/com-hero.jpg" position="50% 60%">
        <HeroCopy
          pill={`Commercial Cleaning · ${site.metro}, ${site.regionName}`}
          title={
            <>
              Our Commercial <Accent light>Cleaning Services</Accent>
            </>
          }
          lede={commercial.intro.replace(/, including:$/, ".") + " " + supplyManagement.subheading}
          cta={{ label: estimate.cta, href: "#estimate" }}
        />
      </PhotoHero>

      <PathRail>
        <PathSection id="services" labelledBy="services-heading">
          <SectionHead
            label="Commercial cleaning"
            id="services-heading"
            title={
              <>
                We go beyond <Accent>routine cleaning</Accent>
              </>
            }
            aside={`…${homeIntro.paragraphs[1].replace(/^We go beyond routine cleaning /, "")}`}
          />
          <div className="mt-11 rounded-(--radius-panel) bg-ground-deep p-5 sm:p-8 lg:p-11">
            <CommercialServices ctas={false} />
          </div>
        </PathSection>
        <SupplySection />
        <StandardSection />
        <ProcessSection image="/photography/process-03.jpg" alt="A stone reception counter, clear except for the veined marble wall behind it." />
        <EstimateSection initialKind="com" />
      </PathRail>

      <CareersStrip />
    </>
  );
}
