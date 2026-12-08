import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { TERMS } from "@/lib/legal";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Terms of use",
  description: "The terms that apply to using the Tatva Creatives website, including copyright in the work shown on it.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage doc={TERMS} other={{ href: "/privacy", label: "privacy policy" }} />;
}
