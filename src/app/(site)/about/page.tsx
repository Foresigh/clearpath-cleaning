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
import { about } from "@/config/copy";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: `${about.paragraphs[0]} ${about.paragraphs[1]}`,
  path: "/about",
  ogDescription: about.paragraphs[1],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PhotoHero image="/photography/svc-janitorial.jpg" position="50% 40%">
        <HeroCopy
          pill={`About us · ${site.metro}, ${site.regionName}`}
          title={
            <>
              About <Accent light>Clear Path</Accent>
            </>
          }
          lede={about.paragraphs[0]}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <AboutSection more={false} />
        <StandardSection tone="pale" />
        <SupplySection tone="white" />
        <AreaSection />
        <EstimateSection />
      </PathRail>

      <CareersStrip />
    </>
  );
}
