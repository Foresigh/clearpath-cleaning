import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { listOpenJobs } from "@/lib/data/jobs";
import { isDatabaseConfigured } from "@/lib/db";

// Includes open job postings, so it is generated per request rather than at build.
export const dynamic = "force-dynamic";

const routes = [
  "",
  "/commercial",
  "/residential",
  "/clear-path-standard",
  "/process",
  "/about",
  "/service-areas",
  "/careers",
  "/careers/apply",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/careers" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" ? 0.9 : 0.8,
  }));

  if (!isDatabaseConfigured()) return pages;
  try {
    const jobs = await listOpenJobs();
    return [
      ...pages,
      ...jobs.map((job) => ({
        url: `${site.url}/careers/${job.slug}`,
        lastModified: job.updated_at,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
    ];
  } catch {
    return pages;
  }
}
