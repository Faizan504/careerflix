import { LegalDocument } from "@/components/legal/LegalDocument";
import { privacyPolicy } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CareerFlix Privacy Policy",
  description: "Read the current CareerFlix privacy policy and how personal information is handled.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  return <LegalDocument doc={privacyPolicy} />;
}
