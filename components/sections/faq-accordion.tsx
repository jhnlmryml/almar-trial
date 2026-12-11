"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: readonly FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="border-t-2 border-foreground/80">
      {items.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const itemId = `faq-item-${index + 1}`;

        return (
          <div key={question} className="border-b border-border">
            <h3>
              <button
                id={`${itemId}-trigger`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${itemId}-answer`}
                onClick={() => setOpenIndex((current) => current === index ? null : index)}
                className="flex min-h-[4.25rem] w-full items-center justify-between gap-5 py-4 text-left text-sm font-bold leading-6 text-foreground transition-colors hover:text-brand sm:text-base"
              >
                <span>{question}</span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center bg-brand-soft text-brand">
                  {isOpen ? (
                    <Minus aria-hidden="true" className="size-4" />
                  ) : (
                    <Plus aria-hidden="true" className="size-4" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={`${itemId}-answer`}
              role="region"
              aria-labelledby={`${itemId}-trigger`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-5 pr-12 text-sm leading-6 text-muted">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
