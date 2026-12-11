import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { phoneDisplay, phoneHref } from "@/data/site";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="final-cta-section bg-brand-soft py-12 text-foreground md:py-14">
      <Container className="relative z-10 grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <p className="section-kicker mb-4 text-brand">Ready for a next step?</p>
          <h2 id="final-cta-heading" className="display-heading max-w-[13ch] text-3xl sm:text-4xl">
            Septic problems? Let&apos;s get them taken care of.
          </h2>
        </div>
        <div className="lg:justify-self-end">
          <p className="max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7">
            Tell us what&apos;s happening with your system. We&apos;ll help you take the next step for your South Carolina property.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="#contact" className="action-button inline-flex min-h-12 items-center justify-center gap-2 bg-brand px-5 text-sm font-bold text-white hover:bg-brand-strong">
              Get a Free Estimate
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <a href={phoneHref} className="action-button inline-flex min-h-12 items-center justify-center gap-2 border border-brand/35 px-5 text-sm font-bold text-foreground hover:border-brand hover:text-brand">
              <Phone aria-hidden="true" className="size-4 text-brand" />
              Call {phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
