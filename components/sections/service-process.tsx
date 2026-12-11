import { ClipboardList, Phone, Wrench } from "lucide-react";
import { Container } from "@/components/layout/container";
import { phoneHref } from "@/data/site";

const steps = [
  {
    label: "Start the conversation",
    title: "Tell us what is happening",
    description: "Call us and tell us what is happening with your septic system.",
    Icon: Phone,
  },
  {
    label: "Discuss the work",
    title: "Share the project details",
    description: "Share the basics of your property and the service you need.",
    Icon: ClipboardList,
  },
  {
    label: "Choose your next step",
    title: "Move forward with service",
    description: "Move forward with the repair, installation, or service discussed.",
    Icon: Wrench,
  },
] as const;

export function ServiceProcess() {
  return (
    <section
      aria-labelledby="process-heading"
      className="process-section bg-[#e7efec] py-16 md:py-20"
    >
      <Container className="grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:gap-16">
        <div className="max-w-md">
          <p className="section-kicker mb-5 text-brand">A simple route forward</p>
          <h2
            id="process-heading"
            className="display-heading max-w-[11ch] text-4xl sm:text-5xl"
          >
            Start with a conversation.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted sm:text-base">
            Tell us what you have noticed, then discuss possible next steps for
            your property.
          </p>
          <a href={phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-2 border-b-2 border-brand pb-1 text-sm font-bold text-foreground transition-colors hover:text-brand">
            <Phone aria-hidden="true" className="size-4 text-brand" />
            Start with a call
          </a>
        </div>
        <ol className="process-route relative grid border-y border-[#c2d2ce] md:grid-cols-3">
          {steps.map(({ label, title, description, Icon }) => (
            <li
              key={title}
              className="border-b border-[#c2d2ce] py-5 last:border-0 md:border-b-0 md:border-l md:px-5 md:py-7 md:first:border-l-0 md:first:pl-0"
            >
              <div className="flex items-center gap-3">
                <span className="relative z-10 grid size-10 shrink-0 place-items-center border border-brand/25 bg-surface text-brand">
                  <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
                </span>
                <span className="relative z-10 bg-[#e7efec] px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
                  {label}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug tracking-[-0.03em] md:text-xl">
                {title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
