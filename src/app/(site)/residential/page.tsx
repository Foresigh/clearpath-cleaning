import type { Metadata } from "next";
import Image from "next/image";
import { PathRail } from "@/components/home/PathRail";
import { Icon, type IconName } from "@/components/Icons";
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
} from "@/components/sections";
import { estimate, residential } from "@/config/copy";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Residential Cleaning",
  description: `${residential.subheading} ${residential.paragraphs[0]}`,
  path: "/residential",
  ogDescription: residential.subheading,
});

/** One photograph per residential service, in the order copy.ts lists them. */
const media: { img: string; alt: string; icon: IconName }[] = [
  { img: "/photography/res-bedroom.jpg", alt: "A bright, freshly cleaned living space", icon: "home" },
  { img: "/photography/svc-deep.jpg", alt: "A gleaming, freshly deep-cleaned bathroom", icon: "guarantee" },
  { img: "/photography/svc-recurring.jpg", alt: "A clean, tidy kitchen", icon: "refresh" },
  { img: "/photography/split-residential.jpg", alt: "An empty, sunlit apartment room with a wooden floor", icon: "apartment" },
  { img: "/photography/svc-move.jpg", alt: "A freshly cleaned, empty apartment ready for move-in", icon: "keys" },
];
const services = residential.services.map((name, i) => ({ name, ...media[i] }));

export default function ResidentialPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Residential cleaning",
            description: residential.paragraphs[0],
            serviceType: "Residential cleaning",
            url: "/residential",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Residential", path: "/residential" },
          ]),
        ]}
      />

      <PhotoHero image="/photography/res-hero.jpg" position="50% 55%">
        <HeroCopy
          pill={`Residential Cleaning · ${site.metro}, ${site.regionName}`}
          title={
            <>
              Residential <Accent light>Cleaning</Accent>
            </>
          }
          lede={residential.paragraphs[0]}
          cta={{ label: estimate.cta, href: "#estimate" }}
          checks={["No-obligation service proposal", "One-time or recurring", "Daytime, evening & weekend"]}
        />
      </PhotoHero>

      <PathRail>
        <PathSection id="services" labelledBy="services-heading">
          <SectionHead
            label="Residential cleaning"
            id="services-heading"
            title={
              <>
                Experience the comfort of a <Accent>professionally maintained</Accent> home.
              </>
            }
            aside={residential.paragraphs[1]}
          />
          <ul className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((svc, i) => (
              <li
                key={svc.name}
                className={`media-zoom lift overflow-hidden rounded-[1.375rem] border border-warm-rule bg-white ${
                  i < 2 ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className={`relative overflow-hidden bg-warm-rule ${i < 2 ? "h-64" : "h-48"}`}>
                  <Image
                    src={svc.img}
                    alt={svc.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="photo-grade object-cover"
                  />
                </div>
                <div className="flex items-center gap-3 px-6 py-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint">
                    <Icon name={svc.icon} className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em]">{svc.name}</h3>
                </div>
              </li>
            ))}
          </ul>
        </PathSection>
        <ProcessSection image="/photography/process-05.jpg" alt="A bright white hallway, clean from end to end" />
        <StandardSection />
        <EstimateSection initialKind="res" />
      </PathRail>

      <CareersStrip />
    </>
  );
}
