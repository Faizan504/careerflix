import { Hero } from "@/components/home/Hero";
import { Results } from "@/components/home/Results";
import { Audiences } from "@/components/home/Audiences";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Platform } from "@/components/home/Platform";
import { RecordSection } from "@/components/home/RecordSection";
import { Messaging } from "@/components/home/Messaging";
import { Studio } from "@/components/home/Studio";
import { HomePricing } from "@/components/home/HomePricing";
import { HomeFaq } from "@/components/home/HomeFaq";
import { RoleCta } from "@/components/home/RoleCta";
import { JsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const seo = {
  title: "CareerFlix | Candidate Screening & Hiring Software",
  description:
    "Video interviews, skills assessments, job forms, resume screening and AI-assisted scoring in one candidate workflow for hiring teams.",
  path: "/",
};

export const metadata = pageMetadata(seo);

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(seo)} />
      <Hero />
      <Results />
      <Audiences />
      <HowItWorks />
      <Platform />
      <RecordSection />
      <Messaging />
      <Studio />
      <HomePricing />
      <HomeFaq />
      <RoleCta />
    </>
  );
}
