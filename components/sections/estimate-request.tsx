import { Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { EstimateForm } from "./estimate-form";
import { phoneDisplay, phoneHref } from "@/data/site";

export function EstimateRequest() {
  return (
    <section aria-labelledby="estimate-heading" className="contact-section overflow-hidden bg-[#192326] py-16 text-white md:py-20">
      <Container className="relative z-10 grid items-start gap-10 lg:items-center lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div>
          <p className="section-kicker mb-5 text-[#9ccbd5]">Let&apos;s talk septic</p>
          <h2 id="estimate-heading" className="display-heading max-w-[13ch] text-4xl sm:text-5xl lg:text-[3.75rem]">
            Tell us what&apos;s going on.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/70 sm:text-base">
            Share a few details about your septic repair, installation, or service question. This demo form shows how an estimate request would work.
          </p>
          <div className="mt-7 border-t border-white/20 pt-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9ccbd5]">Prefer to call?</p>
            <a href={phoneHref} className="mt-2 inline-flex min-h-11 items-center gap-3 text-lg font-bold tracking-[-0.03em] text-white hover:text-[#9ccbd5] sm:text-xl">
              <Phone aria-hidden="true" className="size-5 text-[#9ccbd5]" />
              {phoneDisplay}
            </a>
          </div>
        </div>
        <div id="contact" className="scroll-mt-24 border-t-4 border-brand bg-white p-5 text-foreground shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-8 lg:p-9">
          <p className="section-kicker text-brand">Estimate request</p>
          <h3 className="mt-3 text-2xl font-bold tracking-[-0.05em] sm:text-3xl">Request a free estimate</h3>
          <p className="mb-6 mt-2 text-sm leading-6 text-muted">Tell us how to reach you and what kind of help you need.</p>
          <EstimateForm />
        </div>
      </Container>
    </section>
  );
}
