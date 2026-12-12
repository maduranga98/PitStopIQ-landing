import { CtaBanner } from "@/components/cta-banner";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { Pricing } from "@/components/pricing";
import { Problem } from "@/components/problem";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { LanguageProvider } from "@/lib/language-context";
import { FAQ_DATA } from "@/lib/translations";

const siteUrl = "https://pitstopiq.com";

// Prices mirror src/components/pricing.tsx (Basic and Pro, per month, LKR).
const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${siteUrl}/#software`,
  name: "PitstopIQ",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Garage management software",
  operatingSystem: "Web",
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  description:
    "Garage management software for Sri Lankan vehicle service centers: digital job cards, vehicle service history and automatic SMS service reminders.",
  publisher: { "@id": `${siteUrl}/#organization` },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "LKR",
    lowPrice: "4999",
    highPrice: "7999",
    offerCount: 2,
    availability: "https://schema.org/InStock",
  },
};

// The visible FAQ renders English by default, so the schema uses the English set.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.en.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Home() {
  return (
    <LanguageProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([softwareJsonLd, faqJsonLd]) }}
      />
      <RevealObserver />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <CtaBanner />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </LanguageProvider>
  );
}
