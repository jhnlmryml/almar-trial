"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { phoneDisplay } from "@/data/site";

const labelClass = "mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-foreground";
const fieldClass =
  "min-h-12 w-full border border-[#cbd3d0] bg-white px-3 text-sm text-foreground placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 motion-reduce:transition-none";

export function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) confirmationRef.current?.focus();
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className="border-l-4 border-brand bg-white px-6 py-8 sm:px-8">
        <CheckCircle2 aria-hidden="true" className="size-9 text-brand" />
        <h4 ref={confirmationRef} tabIndex={-1} className="mt-5 text-2xl font-bold tracking-[-0.035em]">Demo request complete</h4>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          This is a demonstration form. Your details were not sent or saved. To reach CS Septic &amp; Services, call {phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 min-h-11 border-b-2 border-brand text-sm font-bold text-foreground hover:text-brand"
        >
          Start another demo request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="estimate-name" className={labelClass}>Full Name</label>
        <input id="estimate-name" name="fullName" type="text" autoComplete="name" required maxLength={100} placeholder="Your full name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="estimate-phone" className={labelClass}>Phone Number</label>
        <input id="estimate-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={30} placeholder={phoneDisplay} className={fieldClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="estimate-service" className={labelClass}>Service Needed</label>
        <select id="estimate-service" name="service" required defaultValue="" className={fieldClass}>
          <option value="" disabled>Select a service</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>{service.title}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="estimate-message" className={labelClass}>Brief Message</label>
        <textarea id="estimate-message" name="message" rows={4} required maxLength={500} placeholder="Tell us a little about your septic needs" className={`${fieldClass} min-h-32 resize-y py-3`} />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="action-button inline-flex min-h-12 w-full items-center justify-center bg-brand px-7 text-sm font-bold text-white hover:bg-brand-strong">
          Request My Estimate
        </button>
        <p className="mt-3 text-xs leading-5 text-muted">Demo only — this form does not send or save your information.</p>
      </div>
    </form>
  );
}
