import type { Metadata } from "next";
import { Button, Eyebrow, Grid, Lede } from "@/components/ui";
import { Icon } from "@/components/Icons";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="px-(--spacing-gutter) py-(--spacing-section)">
      <Grid>
        <div className="col-span-4 md:col-span-7">
          <Eyebrow>404</Eyebrow>
          <h1 className="mt-7 text-display-xl">This page is not where it was.</h1>
        </div>
        <div className="col-span-4 flex flex-col justify-end md:col-span-4 md:col-start-9">
          <Lede>
            The link may be old, or we may have moved it. Start again from the front, or tell us
            about the property directly.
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
  );
}
