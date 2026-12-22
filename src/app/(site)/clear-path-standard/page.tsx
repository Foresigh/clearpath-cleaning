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
import { standard } from "@/config/copy";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: standard.heading,
  description: `${standard.subheading} ${standard.intro} ${standard.commitments.map((c) => c.title).join(", ")}.`,
  path: "/clear-path-standard",
  ogDescription: standard.subheading,
});

export default function StandardPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: standard.heading, path: "/clear-path-standard" },
        ])}
      />

      <PhotoHero image="/photography/svc-janitorial.jpg" position="50% 60%">
        <HeroCopy
          pill={standard.heading}
          title={
            <>
              The Clear Path <Accent light>Standard</Accent>
            </>
          }
          lede={`${standard.subheading} ${standard.intro}`}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <StandardSection />
        <ProcessSection image="/photography/process-03.jpg" alt="A spotless stone reception counter" />
        <SupplySection tone="white" />
        <EstimateSection />
      </PathRail>

      <CareersStrip />
    </>
  );
}
