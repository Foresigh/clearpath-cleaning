import type { Metadata } from "next";
import { PathRail } from "@/components/home/PathRail";
import {
  Accent,
  AreaSection,
  EstimateSection,
  HeroCopy,
  PhotoHero,
  ProcessSection,
} from "@/components/sections";
import { contact, estimate } from "@/config/copy";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: estimate.heading,
  description: `${estimate.paragraphs.join(" ")} Serving the ${site.metro}.`,
  path: "/contact",
  ogDescription: estimate.paragraphs[2],
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // ?path=commercial or ?path=residential (from the service pages) starts the
  // estimate form on that property type.
  const { path } = await searchParams;
  const initialKind = path === "commercial" ? "com" : path === "residential" ? "res" : undefined;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: estimate.heading, path: "/contact" },
        ])}
      />

      <PhotoHero image="/photography/split-commercial.jpg" position="50% 55%">
        <HeroCopy
          pill={`${contact.heading} · ${site.phone}`}
          title={
            <>
              Request a Complimentary <Accent light>Estimate</Accent>
            </>
          }
          lede={contact.lede}
          cta={{ label: "Start your request", href: "#estimate" }}
          size="md"
        />
      </PhotoHero>

      <PathRail>
        <EstimateSection initialKind={initialKind} />
        <ProcessSection ctaHref="#estimate" />
        <AreaSection tone="white" />
      </PathRail>
    </>
  );
}
