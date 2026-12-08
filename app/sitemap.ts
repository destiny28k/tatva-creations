import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { SITE_UPDATED, SITE_URL } from "@/lib/site";

/** Every public page, so search engines find them all. Project pages are added automatically. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const lastModified = SITE_UPDATED;
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/digital`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: p.images.slice(0, 1).map((src) => `${SITE_URL}${src}`),
    })),
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
