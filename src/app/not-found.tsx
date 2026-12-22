import type { Metadata } from "next";
import { Accent, HeroCopy, PhotoHero } from "@/components/sections";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell>
      <PhotoHero image="/photography/process-05.jpg" position="50% 50%">
        <HeroCopy
          pill="404"
          title={
            <>
              This page could not be <Accent light>found.</Accent>
            </>
          }
          lede="The link may be out of date. Start again from the home page, or call us directly."
          cta={{ label: "Back to the home page", href: "/" }}
          checks={null}
          size="md"
        />
      </PhotoHero>
    </SiteShell>
  );
}
