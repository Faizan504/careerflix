import { LegalDocument } from "@/components/legal/LegalDocument";
import { termsOfService } from "@/lib/content/pages";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const seo = {
  title: "CareerFlix Terms of Service",
  description: "The terms for using CareerFlix hiring software: eligibility, accounts, acceptable use, candidate data responsibilities, liability and termination.",
  path: "/terms-and-conditions/",
};

export const metadata = pageMetadata(seo);

export default function TermsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <LegalDocument doc={termsOfService} />
    </>
  );
}
