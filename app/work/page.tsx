import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import { pageMeta } from "@/lib/site";
import AllProducts from "@/components/work/AllProducts";

export const metadata: Metadata = pageMeta({
  title: "All concepts",
  description: "Packaging, print promotion, calendars, standees and paper-engineered pop-ups designed and produced by Tatva Creatives for brands across India.",
  path: "/work",
});

/** Direct visit to /work. Opening it from inside the site shows the overlay version instead. */
export default async function WorkPage() {
  const projects = await getProjects();
  return <AllProducts projects={projects} variant="page" />;
}
