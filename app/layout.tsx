import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/lib/seo";
import { MotionProvider, motionBootScript } from "@/components/motion/MotionProvider";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "CareerFlix | Candidate Screening & Hiring Software", template: "%s | CareerFlix" },
  description: "Video interviews, skills assessments, job forms, resume screening and AI-assisted scoring in one candidate workflow for hiring teams.",
  applicationName: site.name,
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#fbfaf8" };

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: site.name, url: SITE_URL, logo: `${SITE_URL}/icon.svg`, email: site.supportEmail },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: "0", highPrice: "199" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={orgLd} />
      </head>
      <body className="min-h-dvh font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main" className="-mt-[76px]">{children}</main>
        <Footer />
        <MotionProvider />
      </body>
    </html>
  );
}
