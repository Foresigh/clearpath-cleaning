import type { Metadata } from "next";
import { Suspense } from "react";
import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { Eyebrow, Grid, Lede, Rule } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/metadata";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Request a Quote",
  description: `Request a cleaning quote for your home or business in the ${site.metro}. Six questions, about two minutes. We reply within one business day with a walkthrough time.`,
  path: "/contact",
  ogDescription: "Six questions, about two minutes. A written scope within one business day.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/contact" },
        ])}
      />

      <section className="px-(--spacing-gutter) pb-16 pt-16 md:pb-20 md:pt-24">
        <Grid>
          <div className="col-span-4 md:col-span-7">
            <Eyebrow>Request a quote</Eyebrow>
            <h1 className="mt-7 text-display-xl">Tell us about the property.</h1>
          </div>
          <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
            <Lede>
              Six questions, about two minutes. No obligation, no follow-up campaign, and a real
              person on the reply.
            </Lede>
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
            <h2 className="text-eyebrow uppercase text-warm-grey">Rather talk to someone</h2>
            <div className="mt-6 flex flex-col gap-1.5">
              <a href={site.phoneHref} className="link-underline w-fit font-display text-display-s">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="link-underline w-fit break-words text-body">
                {site.email}
              </a>
            </div>

            <Rule className="my-10" />

            <h2 className="text-eyebrow uppercase text-warm-grey">Office hours</h2>
            <ul className="mt-6 flex flex-col gap-3 text-body text-warm-grey">
              {site.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-6">
                  <span className="text-ink">{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-small text-warm-grey">
              Commercial service runs outside these hours. Nightly crews are scheduled around your
              building, not ours.
            </p>

            <Rule className="my-10" />

            <h2 className="text-eyebrow uppercase text-warm-grey">What happens next</h2>
            <ol className="mt-6 flex flex-col gap-5">
              {[
                ["A reply within one business day", "From a scheduler, not an auto-responder."],
                ["A walkthrough at the property", "Thirty to forty-five minutes, at no charge."],
                ["A written scope and a fixed price", "You approve it before anyone starts."],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-1 text-eyebrow uppercase text-brass-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-body">{title}</span>
                    <span className="mt-1 block text-small text-warm-grey">{body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <Rule className="my-10" />

            <h2 className="text-eyebrow uppercase text-warm-grey">Service area</h2>
            <address className="mt-6 not-italic text-body text-warm-grey">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
            <p className="mt-4 text-small text-warm-grey">
              Serving {site.serviceAreas.slice(0, -1).join(", ")}, and {site.serviceAreas.at(-1)}.
            </p>
            <p className="mt-6 flex items-center gap-2 text-small text-warm-grey">
              <Icon name="license" className="h-4 w-4 text-brass-deep" />
              {site.credentials.join(" · ")}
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
      <div className="mt-10 grid gap-px bg-warm-rule sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-20 bg-ground" />
        ))}
      </div>
    </div>
  );
}
