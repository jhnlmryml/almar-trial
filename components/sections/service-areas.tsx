import Link from "next/link";
import { ArrowUpRight, ExternalLink, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  phoneDisplay,
  phoneHref,
  serviceAreaGroups,
  serviceAreaMap,
} from "@/data/site";
import { ServiceAreaMap } from "./service-area-map";

export function ServiceAreas() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="scroll-mt-24 bg-background py-16 md:py-20"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div>
          <p className="section-kicker mb-5 text-brand">Where we work</p>
          <h2
            id="service-areas-heading"
            className="display-heading max-w-[14ch] text-4xl sm:text-5xl lg:text-[3.55rem]"
          >
            Your Local Septic Experts in Darlington, SC
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
            Based in Darlington, South Carolina. Contact our team to confirm
            septic service availability in your community.
          </p>

          <div className="mt-6 flex items-center gap-3 border-y border-[#c7d2d1] py-4">
            <MapPin aria-hidden="true" className="size-5 shrink-0 text-brand" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                Company base
              </p>
              <p className="mt-1 text-sm font-bold text-foreground">
                Darlington, SC 29532 · Darlington County
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-bold text-foreground">
              Nearby Communities
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4">
              {serviceAreaGroups.map(({ county, locations }, index) => (
                <div
                  key={county}
                  className={index === 0 ? "col-span-2" : ""}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    {county}
                  </p>
                  <ul
                    className={`mt-2 ${
                      index === 0
                        ? "grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-3"
                        : "space-y-2"
                    }`}
                  >
                    {locations.map((location) => (
                      <li
                        key={location.id}
                        className="flex min-w-0 items-center gap-1.5 text-xs font-medium leading-5 text-foreground"
                      >
                        <MapPin
                          aria-hidden="true"
                          className="size-3.5 shrink-0 text-brand"
                          strokeWidth={2}
                        />
                        <span className="min-w-0">{location.name}</span>
                        {location.isBase && (
                          <span className="text-[9px] font-bold uppercase tracking-wide text-brand">
                            Base
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-muted">
              Nearby communities only; service availability is subject to
              confirmation.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={phoneHref}
              className="action-button inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap bg-brand px-5 text-sm font-bold text-white hover:bg-brand-strong"
            >
              <Phone aria-hidden="true" className="size-4" />
              Call {phoneDisplay}
            </a>
            <Link
              href="#contact"
              className="action-button inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap border border-brand/35 px-5 text-sm font-bold text-foreground hover:border-brand hover:text-brand"
            >
              Get a Free Estimate
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="min-w-0 border border-[#cbd3d0] bg-white p-2 shadow-[0_20px_50px_rgba(20,35,42,0.12)] sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-3 pt-2 sm:px-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                Area reference map
              </p>
              <p className="mt-1 text-sm font-bold text-foreground">
                Darlington and nearby communities
              </p>
            </div>
            <a
              href={serviceAreaMap.openMapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-brand transition-colors hover:text-brand-strong"
            >
              Open in OpenStreetMap
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </div>
          <ServiceAreaMap openMapUrl={serviceAreaMap.openMapUrl} />
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border px-3 py-3 text-[10px] leading-4 text-muted sm:px-4">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="map-legend-dot map-legend-dot--base"
              />
              Darlington · company base
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="map-legend-dot" />
              Nearby community
            </span>
          </div>
          <div className="px-3 pb-3 text-[10px] leading-4 text-muted sm:px-4">
            Markers show approximate community locations, not confirmed service
            coverage or project sites.
          </div>
        </div>
      </Container>
    </section>
  );
}
