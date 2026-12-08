import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import { SiteShell } from "@/components/SiteShell";
import { Button, Eyebrow, Grid, Lede } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="px-(--spacing-gutter) py-(--spacing-section)">
        <Grid>
          <div className="col-span-4 md:col-span-7">
            <Eyebrow>404</Eyebrow>
            <h1 className="mt-7 text-display-xl">This page could not be found.</h1>
          </div>
          <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
            <Lede>
              The link may be out of date. Start again from the home page, or call us directly.
            </Lede>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/">
                Back to the home page
                <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <Button href={site.phoneHref} variant="secondary">
                Call {site.phone}
              </Button>
            </div>
          </div>
        </Grid>
      </section>
    </SiteShell>
  );
}
