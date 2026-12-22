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

      <PhotoHero image="/photography/split-residential.jpg" position="50% 50%">
        <HeroCopy
          pill={`Service areas · ${site.metro}, ${site.regionName}`}
          title={
            <>
              Proudly serving the Treasure <Accent light>Valley</Accent>
            </>
          }
          lede={lede}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <AreaSection tone="white" />
        <ProcessSection />
        <EstimateSection />
      </PathRail>

      <CareersStrip />
    </>
  );
}
