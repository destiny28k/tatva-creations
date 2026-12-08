import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { DIGITAL_SERVICES, DIGITAL_STEPS } from "@/lib/content";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollReveal from "@/components/home/ScrollReveal";
import DigitalHero from "@/components/digital/DigitalHero";
import DigitalServices from "@/components/digital/DigitalServices";
import DigitalProcess from "@/components/digital/DigitalProcess";
import DigitalClose from "@/components/digital/DigitalClose";

export const metadata: Metadata = pageMeta({
  title: "Tatva Digital: ERP, websites, e-commerce and digital marketing",
  description: "Tatva Digital builds ERP systems, websites, online stores, digital marketing, social media and content, from the same studio that designs your packaging and print.",
  path: "/digital",
});

/** Tatva Digital: the studio's digital services, in the same look as the rest of the site. */
export default function DigitalPage() {
  return (
    <>
      <main>
        <DigitalHero header={<SiteHeader home={false} />} />
        <DigitalServices services={DIGITAL_SERVICES} />
        <DigitalProcess steps={DIGITAL_STEPS} />
        <DigitalClose />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
