import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { phoneHref } from "@/data/site";

type ServiceItemProps = {
  service: Service;
};

export function ServiceItem({ service }: ServiceItemProps) {
  return (
    <article
      id={service.id}
      className="group flex min-w-0 flex-col border border-border bg-surface text-foreground transition-[border-color,box-shadow] duration-200 hover:border-brand/40 hover:shadow-[0_14px_32px_rgba(25,35,38,0.10)]"
    >
      <figure
        className="relative w-full overflow-hidden bg-surface-muted"
        style={{ aspectRatio: service.image.aspectRatio }}
      >
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1023px) calc(50vw - 2rem), (max-width: 1279px) 30vw, 400px"
          className="object-cover transition-[filter] duration-300 group-hover:brightness-105 motion-reduce:transition-none"
          style={{ objectPosition: service.image.position }}
        />
      </figure>

      <div className="flex flex-1 flex-col border-t-2 border-brand p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-tight tracking-[-0.04em] sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          {service.description}
        </p>
        <a
          href={phoneHref}
          aria-label={`Call CS Septic & Services about ${service.title}`}
          className="mt-auto inline-flex min-h-11 items-center gap-2 border-t border-border pt-4 text-sm font-bold text-brand transition-colors hover:text-brand-strong"
        >
          Call about this service
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </a>
      </div>
    </article>
  );
}
