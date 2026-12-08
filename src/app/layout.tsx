import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Condensed } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

/**
 * next/font downloads and self-hosts the IBM Plex family at build time and
 * applies font-display: swap, so there is no third-party request and no
 * layout shift. Condensed sets the headings, Sans the reading text, Mono the
 * drawing-style labels. Only the weights the design uses are pulled.
 */
const plexCondensed = IBM_Plex_Sans_Condensed({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-condensed",
  weight: ["500", "600"],
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-sans",
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

const defaultDescription = `Professional commercial and residential cleaning and facility care for businesses, property managers and homeowners throughout the ${site.metro}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.metro}, ${site.regionName}`,
    template: `%s — ${site.name}`,
  },
  description: defaultDescription,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: defaultDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#edf0f3",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plexCondensed.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body className="min-h-screen antialiased">
        {/* Scroll reveals start at opacity 0 in the server HTML. Without
            JavaScript they would never run, so show everything instead. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
