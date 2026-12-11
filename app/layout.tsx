import type { Metadata, Viewport } from "next";
import CopyGuard from "@/components/ui/CopyGuard";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import MobileMenu from "@/components/layout/MobileMenu";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tatva Creatives | Creative agency in Navi Mumbai: packaging, print, branding and digital",
    template: "%s | Tatva Creatives",
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: "Tatva Creatives",
  authors: [{ name: "Tatva Creatives", url: SITE_URL }],
  creator: "Tatva Creatives",
  publisher: "Tatva Creatives",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Tatva Creatives",
    url: "/",
    title: "Tatva Creatives | Creative agency in Navi Mumbai: packaging, print, branding and digital",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tatva Creatives | Creative agency in Navi Mumbai: packaging, print, branding and digital",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@400;500;600&family=Archivo:wdth,wght@76,900&family=Merriweather+Sans:wght@800&display=swap"
          precedence="default"
        />
        {children}
        {modal}
        <MobileMenu />
        <WhatsAppButton />
        <CopyGuard />
      </body>
    </html>
  );
}
