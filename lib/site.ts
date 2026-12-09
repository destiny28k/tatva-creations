import type { Metadata } from "next";

/** The live address of the site. Canonical links, the sitemap, robots.txt and share previews all build on this. */
export const SITE_URL = "https://www.tatvacreative.com";

/** Date the site's content last changed in a meaningful way, shown to search engines in the sitemap. Update it when pages change. */
export const SITE_UPDATED = "2026-12-07";

export const SITE_DESCRIPTION =
  "Tatva Creatives is a creative agency in Navi Mumbai for concept development, packaging design, print promotion, paper engineering and digital solutions: ERP, websites, e-commerce and digital marketing.";

export const SITE_KEYWORDS = [
  "packaging design Navi Mumbai",
  "packaging design company Mumbai",
  "paper engineering",
  "pop-up print promotion",
  "print promotion agency",
  "custom calendars and standees",
  "concept development",
  "creative agency Navi Mumbai",
  "website development Navi Mumbai",
  "ERP and digital marketing",
];

/**
 * Title, description, canonical link and share preview for one page.
 * Next.js replaces (not merges) openGraph per page, so every page sets the full set here.
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: "Tatva Creatives", url: path, title: `${title} | Tatva Creatives`, description },
    twitter: { card: "summary_large_image", title: `${title} | Tatva Creatives`, description },
  };
}
