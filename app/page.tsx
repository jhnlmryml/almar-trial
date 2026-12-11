import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { ServiceProcess } from "@/components/sections/service-process";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ServiceAreas } from "@/components/sections/service-areas";
import { Faq } from "@/components/sections/faq";
import { EstimateRequest } from "@/components/sections/estimate-request";
import { FinalCta } from "@/components/sections/final-cta";
import { SiteFooter } from "@/components/layout/site-footer";
import { services } from "@/data/services";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "#business",
      name: "CS Septic & Services",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Darlington",
        addressRegion: "SC",
        postalCode: "29532",
        addressCountry: "US",
      },
    },
    ...services.map((service) => ({
      "@type": "Service",
      "@id": `#${service.id}`,
      name: service.title,
      provider: { "@id": "#business" },
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="main-content" className="w-full min-w-0">
        <Hero />
        <Trust />
        <ServiceProcess />
        <About />
        <Services />
        <WhyChooseUs />
        <ServiceAreas />
        <Faq />
        <EstimateRequest />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
