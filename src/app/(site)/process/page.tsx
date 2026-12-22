import type { Metadata } from "next";
import { PathRail } from "@/components/home/PathRail";
import {
  AboutSection,
  Accent,
  AreaSection,
  CareersStrip,
  EstimateSection,
  HeroCopy,
  PhotoHero,
  ProcessSection,
  StandardSection,
  SupplySection,
} from "@/components/sections";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Our Process",
  description:
    "How Clear Path works: request an estimate, property assessment, a customized service proposal, service begins, and ongoing quality assurance.",
  path: "/process",
  ogDescription: "Five steps from your first request to ongoing quality assurance.",
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Process", path: "/process" },
        ])}
      />

      <PhotoHero image="/photography/process-02.jpg" position="50% 55%">
        <HeroCopy
          pill={`How it works · ${site.metro}, ${site.regionName}`}
          title={
            <>
              Our <Accent light>Process</Accent>
            </>
          }
          lede="Five steps from your first request to ongoing quality assurance."
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <ProcessSection tone="white" image="/photography/process-01.jpg" alt="A cleared office, ready for assessment" />
        <StandardSection tone="pale" />
        <AreaSection tone="white" />
        <EstimateSection />
      </PathRail>

      <CareersStrip />
    </>
  );
}
