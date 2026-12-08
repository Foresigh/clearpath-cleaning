import { site } from "@/config/site";

/**
 * Structured data. Google reads these to build the local pack entry and the
 * service rich results. Only facts the client has supplied are published here:
 * no address, opening hours, founding date or review rating until they are
 * confirmed. Never add an `aggregateRating` that does not reflect real reviews.
 */

const BUSINESS_ID = `${site.url}/#business`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    "@id": BUSINESS_ID,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    description: `Professional commercial and residential cleaning and facility care for businesses, property managers and homeowners throughout the ${site.metro}.`,
    slogan: site.tagline,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/opengraph-image`,
    areaServed: [
      ...site.serviceAreas.map((area) => ({
        "@type": "City",
        name: `${area}, ${site.region}`,
      })),
      { "@type": "Place", name: `${site.metro}, ${site.regionName}` },
    ],
  };
}

export function serviceSchema({
  name,
  description,
  serviceType,
  url,
}: {
  name: string;
  description: string;
  serviceType: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${site.url}${url}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "Place", name: `${site.metro}, ${site.regionName}` },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

/** Renders one or more schema objects into a single script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is authored here, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
