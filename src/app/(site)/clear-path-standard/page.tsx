import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { Icon } from "@/components/Icons";
import { Stagger, StaggerItem } from "@/components/Motion";
import { Section } from "@/components/ui";
import { estimate, standard } from "@/config/copy";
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

      <PageHero eyebrow={standard.heading} heading={standard.subheading} lede={standard.intro} />

      <Section tone="recessed" labelledBy="commitments-heading">
        <h2 id="commitments-heading" className="sr-only">
          Six core commitments
        </h2>
        <Stagger as="ol" className="grid gap-px bg-warm-rule md:grid-cols-2 xl:grid-cols-3">
          {standard.commitments.map((item, i) => (
            <StaggerItem as="li" key={item.title} className="bg-ground-deep p-8 md:p-12">
              <div className="flex items-center gap-4">
                <Icon name={item.icon} className="h-7 w-7 text-accent-deep" />
                <span className="text-eyebrow uppercase text-accent-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-display text-display-s">{item.title}</h3>
              <p className="mt-4 max-w-[44ch] text-body text-warm-grey">{item.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand
        heading={estimate.heading}
        body={estimate.paragraphs.join(" ")}
        secondaryLabel="See our process"
        secondaryHref="/process"
      />
    </>
  );
}
