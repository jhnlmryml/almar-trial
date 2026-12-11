import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { services } from "@/data/services";
import { navigation, phoneDisplay, phoneHref } from "@/data/site";
import { BrandLogo } from "./brand-logo";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="bg-[#172326] text-white">
      <Container>
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 py-9 sm:gap-x-8 sm:gap-y-7 sm:py-10 lg:grid-cols-[1.2fr_0.8fr_1.1fr_0.9fr] lg:gap-8 lg:py-14">
          <div className="col-span-2 lg:col-span-1">
            <Link href="#home" aria-label="CS Septic & Services home" className="block w-44">
              <BrandLogo tone="white" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
              Septic repair, installation, and professional septic service for South Carolina homeowners.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#9ccbd5]">Explore</h2>
            <ul className="space-y-2">
              {navigation.map(({ label, href }) => (
                <li key={label}><Link href={href} className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-white/75 transition-colors duration-200 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer services">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#9ccbd5]">Services</h2>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.id}><Link href={`#${service.id}`} className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-white/75 transition-colors duration-200 hover:text-white">{service.title}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#9ccbd5]">Contact</h2>
            <p className="flex items-start gap-2.5 text-sm text-white/75">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#9ccbd5]" />
              South Carolina, USA
            </p>
            <a href={phoneHref} className="mt-2 flex min-h-11 w-fit items-center gap-2.5 text-sm font-bold text-white hover:text-[#9ccbd5]">
              <Phone aria-hidden="true" className="size-4 text-[#9ccbd5]" />
              {phoneDisplay}
            </a>
            <Link href="#contact" className="mt-3 inline-flex min-h-11 w-fit items-center border-b border-[#9ccbd5] pb-1 text-sm font-bold text-white hover:text-[#9ccbd5]">
              Get a Free Estimate
            </Link>
          </div>
        </div>
        <div className="border-t border-white/15 py-4 text-xs text-white/50">
          <p className="w-full text-center">© 2026 CS Septic &amp; Services. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
