import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { Eyebrow, Grid, Lede, Rule } from "@/components/ui";
import { contact, estimate, processSteps } from "@/config/copy";
import { serviceAreaList, site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: estimate.heading,
  description: `${estimate.paragraphs.join(" ")} Serving the ${site.metro}.`,
  path: "/contact",
  ogDescription: estimate.paragraphs[2],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: estimate.heading, path: "/contact" },
        ])}
      />

      <section className="px-(--spacing-gutter) pb-16 pt-16 md:pb-20 md:pt-24">
        <Grid>
          <div className="col-span-4 md:col-span-7">
            <Eyebrow>{contact.heading}</Eyebrow>
            <h1 className="mt-7 text-display-xl">{estimate.heading}</h1>
          </div>
          <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
            <Lede>{estimate.paragraphs.join(" ")}</Lede>
          </div>
        </Grid>
      </section>

      <section className="border-t border-warm-rule px-(--spacing-gutter) py-(--spacing-section)">
        <Grid>
          {/* The form leads. Everything else is support. */}
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <Suspense fallback={<FormSkeleton />}>
              <QuoteForm />
            </Suspense>
          </div>

          <aside className="col-span-4 md:col-span-12 lg:col-span-4 lg:col-start-9">
            <h2 className="text-eyebrow uppercase text-warm-grey">{contact.heading}</h2>
            <p className="mt-6 text-body text-warm-grey">{contact.lede}</p>
            <dl className="mt-6 flex flex-col gap-4">
              <div>
                <dt className="text-small text-warm-grey">Phone</dt>
                <dd>
                  <a
                    href={site.phoneHref}
                    className="link-underline w-fit font-display text-display-s"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-small text-warm-grey">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline w-fit break-words text-body"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>

            <Rule className="my-10" />

            <h2 className="text-eyebrow uppercase text-warm-grey">What happens next</h2>
            <ol className="mt-6 flex flex-col gap-5">
              {processSteps.slice(1).map((step) => (
                <li key={step.number} className="flex gap-4">
                  <span className="mt-1 text-eyebrow uppercase text-accent-deep">{step.number}</span>
                  <span>
                    <span className="block text-body">{step.name}</span>
                    <span className="mt-1 block text-small text-warm-grey">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <Rule className="my-10" />

            <h2 className="text-eyebrow uppercase text-warm-grey">Service areas</h2>
            <p className="mt-6 text-body text-warm-grey">
              Proudly serving {serviceAreaList()} and surrounding {site.metro} communities.
            </p>
          </aside>
        </Grid>
      </section>
    </>
  );
}

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-px w-full bg-warm-rule" />
      <div className="mt-14 h-10 w-2/3 bg-ground-deep" />
      <div className="mt-6 h-5 w-1/2 bg-ground-deep" />
      <div className="mt-10 grid gap-2.5 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-20 rounded-[0.875rem] bg-ground-deep" />
        ))}
      </div>
    </div>
  );
}
