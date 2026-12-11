import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { phoneDisplay, phoneHref } from "@/data/site";

const homeownerConcerns = [
  {
    label: "Local",
    title: "A Darlington-based team",
    description:
      "CS Septic & Services is based in Darlington. Contact the team to confirm availability in your community.",
  },
  {
    label: "Connected",
    title: "Support across the system",
    description:
      "Services span repairs, new systems, drain fields, aerobic equipment, pumps, lift stations, and access components.",
  },
  {
    label: "Practical",
    title: "A conversation about your property",
    description:
      "Share what you have noticed or what you are planning, then discuss which service may fit your needs.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="border-y border-[#cbd8d4] bg-[#e7efec] py-16 text-foreground md:py-20"
    >
      <Container className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-24">
        <div className="max-w-xl">
          <p className="section-kicker mb-5 text-brand">Why CS Septic</p>
          <h2 id="why-heading" className="display-heading max-w-[13ch] text-4xl sm:text-5xl lg:text-[3.75rem]">
            A system-wide view of septic care.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-7">
            Septic systems rely on connected parts, from the drain field to the access points. Talk with the team about the concern or project at your property.
          </p>
          <a href={phoneHref} className="action-button mt-7 inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-5 text-sm font-bold text-white hover:bg-brand-strong">
            <Phone aria-hidden="true" className="size-4" />
            Talk through your needs
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          <p className="mt-2 text-xs font-semibold tracking-wide text-muted">{phoneDisplay}</p>
        </div>
        <div className="border-y border-[#c2d2ce]">
          {homeownerConcerns.map(({ label, title, description }) => (
            <div key={title} className="grid gap-2 border-b border-[#c2d2ce] py-5 last:border-0 sm:grid-cols-[6rem_1fr] sm:gap-5 md:py-6">
              <span className="pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand">{label}</span>
              <div>
                <h3 className="text-lg font-bold leading-snug tracking-[-0.03em] sm:text-xl">{title}</h3>
                <p className="mt-1.5 max-w-lg text-sm leading-6 text-muted">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
