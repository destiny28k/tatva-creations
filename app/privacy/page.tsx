import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { PRIVACY } from "@/lib/legal";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "How Tatva Creatives collects, uses and protects the personal information you share through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} other={{ href: "/terms", label: "terms of use" }} />;
}
