import type { Metadata } from "next";
import { site } from "@/config/site";

/**
 * Builds a complete per-page Metadata object.
 *
 * Next does NOT deep-merge `openGraph` from the root layout into a page — a
 * page that declares its own `openGraph` replaces the parent's outright and
 * silently loses og:image, og:type, og:site_name, and og:locale. This helper
 * exists so no page can make that mistake: pass the three things that differ
 * and everything else stays consistent across the site.
 */
export function pageMeta({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
}: {
  title: string;
  description: string;
  /** Route path, e.g. "/residential". Use "/" for the home page. */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const image = `${site.url}/opengraph-image`;
  const socialTitle = ogTitle ?? `${title} — ${site.name}`;
  const socialDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url,
      title: socialTitle,
      description: socialDescription,
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [image],
    },
  };
}
