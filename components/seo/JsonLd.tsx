import { ABOUT, CONTACT, SERVICES } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Structured data for Google: who Tatva is, where, how to reach them, and what they offer. */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: "Tatva Creatives",
        alternateName: "Tatva",
        description: ABOUT,
        url: SITE_URL,
        logo: `${SITE_URL}/tatva/tatva-logo.png`,
        image: `${SITE_URL}/tatva/tatva-logo.png`,
        telephone: CONTACT.phoneHref.replace("tel:", ""),
        email: CONTACT.email,
        address: { "@type": "PostalAddress", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
        areaServed: { "@type": "Country", name: "India" },
        sameAs: [CONTACT.instagram, CONTACT.linkedin],
        knowsAbout: SERVICES.map((s) => s.title),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Tatva Creatives",
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#business` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the JSON from closing the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
