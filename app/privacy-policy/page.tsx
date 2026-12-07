import { LegalDocument } from "@/components/legal/LegalDocument";
import { privacyPolicy } from "@/lib/content/pages";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const seo = {
  title: "CareerFlix Privacy Policy",
  description: "How CareerFlix collects, uses, shares and protects personal data, including recorded interviews, assessment results, retention and your privacy rights.",
  path: "/privacy-policy/",
};

export const metadata = pageMetadata(seo);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <LegalDocument doc={privacyPolicy} />
    </>
  );
}
