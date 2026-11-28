import { LegalDocument } from "@/components/legal/LegalDocument";
import { termsOfService } from "@/lib/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CareerFlix Terms of Service",
  description: "Read the current terms that apply when using CareerFlix.",
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return <LegalDocument doc={termsOfService} />;
}
