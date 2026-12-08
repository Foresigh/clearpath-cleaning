import type { ReactNode } from "react";
import { JsonLd, localBusinessSchema } from "@/lib/schema";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileCallBar } from "./MobileCallBar";
import { MotionProvider } from "./MotionProvider";

/**
 * The marketing shell: skip link, header, footer, mobile call bar and the
 * business schema. Used by the (site) route group and the root 404 page; the
 * /admin dashboard deliberately does not use it.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MotionProvider>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
      </MotionProvider>
      <JsonLd data={localBusinessSchema()} />
    </>
  );
}
