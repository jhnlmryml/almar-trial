import Image from "next/image";
import { Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { phoneDisplay, phoneHref } from "@/data/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="story-section scroll-mt-24 overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
      <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <figure className="relative order-2 min-w-0 lg:order-1">
          <div
            className="relative w-full overflow-hidden bg-surface-muted shadow-[0_20px_50px_rgba(20,35,42,0.16)]"
            style={{ aspectRatio: "1000 / 516" }}
          >
            <Image
              src="/images/about-residential-septic-access.webp"
              alt="Septic tank access covers and a vent pipe in a residential yard"
              fill
              sizes="(max-width: 1023px) calc(100vw - 2.5rem), 560px"
              className="object-cover object-[50%_52%]"
            />
          </div>
          <figcaption className="mt-4 max-w-sm border-l-2 border-[#e6a43b] pl-4 text-xs font-bold uppercase leading-5 tracking-[0.12em] text-muted">
            Care for the system your home depends on
          </figcaption>
        </figure>

        <div className="order-1 lg:order-2">
          <p className="section-kicker mb-5 text-brand">About CS Septic &amp; Services</p>
          <h2 id="about-heading" className="display-heading max-w-[13ch] text-4xl sm:text-5xl lg:text-[3.75rem]">
            Care for the whole septic system.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            A septic problem shouldn&apos;t leave you guessing. CS Septic &amp; Services helps South Carolina homeowners with repairs, new systems, drain fields, and the equipment that keeps a system working. Based in Darlington, the licensed and insured team can discuss your property and the next step.
          </p>
          <a
            href={phoneHref}
            className="action-button mt-7 inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-6 text-sm font-bold text-white hover:bg-brand-strong"
          >
            <Phone aria-hidden="true" className="size-4" />
            Call {phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}
