import type { Metadata } from "next";
import { HeroVideo } from "@/components/home/HeroVideo";
import { PathRail } from "@/components/home/PathRail";
import { ServiceChooser } from "@/components/home/ServiceChooser";
import {
  AboutSection,
  Accent,
  AreaSection,
  CareersStrip,
  EstimateSection,
  HeroCopy,
  PathSection,
  ProcessSection,
  SectionHead,
  StandardSection,
  SupplySection,
} from "@/components/sections";
import { homeIntro } from "@/config/copy";
import { site } from "@/config/site";
import { JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.metro}, ${site.regionName}` },
  description: homeIntro.paragraphs[0],
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Commercial and residential cleaning",
          description: homeIntro.paragraphs[0],
          serviceType: "Cleaning service",
          url: "/",
        })}
      />

      <HeroVideo>
        <HeroCopy
          title={
            <>
              Your Space. <br />
              <span className="text-accent-light">
                Our <span className="serif-accent text-[1.1em] tracking-[-0.02em]">Responsibility.</span>
              </span>
            </>
          }
          lede={homeIntro.paragraphs[0]}
          cta={{ label: "Request a Complimentary Estimate", href: "#estimate" }}
        />
      </HeroVideo>

      <PathRail>
        <PathSection id="services" labelledBy="services-heading">
          <SectionHead
            label="Our services"
            id="services-heading"
            title={
              <>
                Where does your <Accent>path</Accent> begin?
              </>
            }
            aside={homeIntro.paragraphs[1]}
          />
          <ServiceChooser />
        </PathSection>
        <SupplySection />
        <StandardSection />
        <ProcessSection />
        <AboutSection />
        <AreaSection />
        <EstimateSection />
      </PathRail>

      <CareersStrip />
    </>
  );
}
