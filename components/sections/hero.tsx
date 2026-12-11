import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, Star } from "lucide-react";
import { phoneDisplay, phoneHref } from "@/data/site";

function ReviewProof() {
  return (
    <div className="inline-flex max-w-full items-center gap-2 border-l-2 border-focus bg-white px-3 py-2.5 shadow-[0_8px_24px_rgba(25,35,38,0.08)]">
      <Image
        src="/brand/google-g-48dp.png"
        alt=""
        aria-hidden="true"
        width={18}
        height={18}
        unoptimized
      />
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center gap-0.5 text-[#f4b400]"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} className="size-3 fill-current" strokeWidth={1.5} />
        ))}
      </span>
      <span className="text-[11px] font-bold leading-4 text-foreground sm:text-xs">
        5.0 · 120+ Google reviews
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-section relative isolate w-full overflow-hidden bg-background text-foreground"
    >
      <div className="relative z-10 mx-auto grid min-h-[600px] w-full max-w-content grid-cols-1 items-center gap-8 px-5 pb-12 pt-9 sm:px-8 sm:pb-14 sm:pt-12 lg:min-h-[650px] lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:px-10 lg:py-12">
        <div className="hero-copy-enter relative z-10 order-1 min-w-0 max-w-[42rem] lg:order-none lg:py-7">
          <p className="section-kicker mb-6 text-brand">
            CS Septic &amp; Services · Darlington, South Carolina
          </p>

          <h1
            id="hero-heading"
            className="display-heading text-[clamp(3rem,5.2vw,4.9rem)]"
          >
            <span className="block">Reliable Septic Care.</span>
            <span className="block text-brand">The CS Way.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Repairs, new systems, drain fields, and septic equipment for South
            Carolina homes. Tell us what needs attention.
          </p>

          <div className="mt-4 sm:mt-5">
            <ReviewProof />
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <Link
              href="#contact"
              className="action-button inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap bg-brand px-6 text-sm font-bold text-white hover:bg-brand-strong sm:min-h-14"
            >
              Get a Free Estimate
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <a
              href={phoneHref}
              className="action-button inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap border border-foreground/25 px-5 text-sm font-bold text-foreground hover:border-brand hover:bg-white/70 sm:min-h-14"
            >
              <Phone aria-hidden="true" className="size-4 text-brand" />
              Call {phoneDisplay}
            </a>
          </div>
        </div>

        <div className="hero-photo-enter relative order-2 min-w-0 lg:order-none">
          <figure>
            <div className="relative aspect-[1564/1006] w-full overflow-hidden border border-[#cdd5d0] bg-[#e6ebe7] shadow-[0_18px_48px_rgba(26,34,36,0.12)]">
              <Image
                src="/images/CS-Septic-Truck.png"
                alt="CS Septic & Services branded septic truck, shown in full"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), (max-width: 1279px) 52vw, 680px"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#cbd3d0] pt-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                Professional septic care
              </p>
              <p className="text-sm font-semibold text-foreground sm:text-base">
                Repair · Installation · Service
              </p>
            </figcaption>
          </figure>
        </div>

      </div>
    </section>
  );
}
