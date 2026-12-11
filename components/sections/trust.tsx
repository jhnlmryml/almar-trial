import { MapPin, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/layout/container";

const trustPoints = [
  {
    title: "Licensed & Insured",
    description: "A licensed and insured team for septic work at your property.",
    Icon: ShieldCheck,
  },
  {
    title: "Based in Darlington",
    description: "A local South Carolina company with a Darlington base.",
    Icon: MapPin,
  },
  {
    title: "Support for the whole system",
    description: "From new systems and drain fields to pumps and access parts.",
    Icon: Wrench,
  },
] as const;

export function Trust() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-b border-border bg-surface py-9 md:py-11"
    >
      <Container className="grid gap-7 lg:grid-cols-[0.82fr_2.18fr] lg:items-center lg:gap-14">
        <div className="max-w-sm">
          <p className="section-kicker mb-3 text-brand">The CS difference</p>
          <h2
            id="trust-heading"
            className="display-heading max-w-[14ch] text-3xl sm:text-4xl"
          >
            Local service, system-wide support.
          </h2>
        </div>
        <div className="grid border-y border-border md:grid-cols-3">
          {trustPoints.map(({ title, description, Icon }, index) => (
            <div
              key={title}
              className={`border-b border-border py-5 last:border-0 md:border-b-0 md:py-6 ${index > 0 ? "md:border-l md:pl-5 lg:pl-7" : "md:pr-5 lg:pr-7"}`}
            >
              <div className="mb-3 grid size-9 place-items-center border border-brand/20 bg-brand-soft text-brand">
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold leading-5 tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-1.5 max-w-[18rem] text-xs leading-5 text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
