import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/config/site";
import { JsonLd, localBusinessSchema } from "@/lib/schema";
import "./globals.css";

/**
 * next/font downloads and self-hosts both families at build time and applies
 * font-display: swap, so there is no third-party request and no layout shift.
 */
// Weight axis only. Pulling Fraunces' SOFT/WONK/opsz axes as well tripled the
// file (118KB -> ~40KB) to power variation settings this design never uses.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: "variable",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Commercial and Residential Cleaning in ${site.address.city}`,
    template: `%s — ${site.name}`,
  },
  description: `Premium commercial and residential cleaning for the ${site.metro}. Vetted crews, a consistent team every visit, and a documented quality check.`,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: `Premium commercial and residential cleaning for the ${site.metro}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: `Premium commercial and residential cleaning for the ${site.metro}.`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f5f1",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">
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
      </body>
    </html>
  );
}
