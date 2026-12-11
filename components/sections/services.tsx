import { Container } from "@/components/layout/container";
import { services } from "@/data/services";
import { ServiceItem } from "./service-item";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-surface py-16 md:py-20">
      <Container>
        <div className="mb-9 grid gap-6 border-b border-border pb-7 sm:mb-10 sm:pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <p className="section-kicker mb-4 text-brand">Services</p>
            <h2 id="services-heading" className="display-heading max-w-[15ch] text-4xl sm:text-5xl lg:text-6xl">
              Service for every part of your system.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7 lg:justify-self-end">
            From a system repair to a new installation, explore practical septic services for South Carolina homes and properties.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceItem key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
