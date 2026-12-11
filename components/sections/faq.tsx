import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { phoneDisplay, phoneHref } from "@/data/site";
import { FaqAccordion, type FaqItem } from "./faq-accordion";

const faqItems = [
  {
    question: "What are the signs that my septic system needs repair?",
    answer:
      "Persistent slow drains, gurgling plumbing, sewage odors, or unusually wet areas near the system can indicate a problem. These symptoms can have different causes, so a professional assessment can help identify what needs attention.",
  },
  {
    question: "How do I know if I need a new septic system?",
    answer:
      "A qualified assessment can help determine whether a repair is practical or whether replacement should be considered. System condition, the source of the problem, and site conditions all matter.",
  },
  {
    question: "What causes a septic drain field to fail?",
    answer:
      "Excess water, solids reaching the field, soil compaction, root intrusion, or other system problems can contribute to drain field trouble. An inspection can help identify the cause and the appropriate next step.",
  },
  {
    question: "What is an aerobic septic system?",
    answer:
      "An aerobic system uses oxygen in a treatment process that supports bacteria breaking down wastewater. It has additional mechanical components, so its service needs can differ from other septic systems.",
  },
  {
    question: "Can you repair septic pumps and lift stations?",
    answer:
      "Pumps and lift stations are among the services offered by CS Septic & Services. Call or request an estimate to discuss the equipment and the issue you are experiencing.",
  },
  {
    question: "What are septic risers and lids?",
    answer:
      "Risers extend a septic tank's access opening closer to ground level, and lids provide a cover for that opening. Properly fitted access components can make the tank easier to locate and service.",
  },
  {
    question: "How much does septic repair cost?",
    answer:
      "The cost depends on the problem, the work and parts required, and conditions at the property. Contact the team to discuss your situation and request an estimate.",
  },
  {
    question: "How can I request an estimate?",
    answer:
      "Call CS Septic & Services or use the estimate form below. Share what you have noticed and which service you are asking about so the team can discuss your request.",
  },
] as const satisfies readonly FaqItem[];

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 bg-white py-16 md:py-20"
    >
      <Container className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="max-w-md">
          <p className="section-kicker mb-5 text-brand">Good to know</p>
          <h2
            id="faq-heading"
            className="display-heading max-w-[13ch] text-4xl sm:text-5xl lg:text-[3.55rem]"
          >
            Septic Questions, Answered.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted sm:text-base">
            Clear information can make the next step easier. Find answers about
            septic repairs, systems, and estimates.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="#contact"
              className="action-button inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap bg-brand px-5 text-sm font-bold text-white hover:bg-brand-strong"
            >
              Request an Estimate
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <a
              href={phoneHref}
              className="action-button inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap border border-brand/35 px-5 text-sm font-bold text-foreground hover:border-brand hover:text-brand"
            >
              <Phone aria-hidden="true" className="size-4 text-brand" />
              Call {phoneDisplay}
            </a>
          </div>
        </div>
        <FaqAccordion items={faqItems} />
      </Container>
    </section>
  );
}
