"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./brand-logo";
import { Container } from "./container";
import { services } from "@/data/services";
import {
  navigation,
  phoneDisplay,
  phoneHref,
  serviceAreaGroups,
  serviceAreaSelectionEvent,
} from "@/data/site";

type DropdownKey = "services" | "areas";
type DropdownItem = {
  label: string;
  href: string;
  locationId?: string;
};
type DropdownGroup = {
  heading?: string;
  items: readonly DropdownItem[];
};

const dropdownGroups: Record<DropdownKey, readonly DropdownGroup[]> = {
  services: [
    {
      items: services.map(({ id, title }) => ({
        label: title,
        href: `#${id}`,
      })),
    },
  ],
  areas: serviceAreaGroups.map(({ county, locations }) => ({
    heading: county,
    items: locations.map(({ id, name }) => ({
      label: name,
      href: "#service-areas",
      locationId: id,
    })),
  })),
};

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<DropdownKey | null>(null);
  const [hoveredMenu, setHoveredMenu] = useState<DropdownKey | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileNavigationRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopServicesRef = useRef<HTMLButtonElement>(null);
  const desktopAreasRef = useRef<HTMLButtonElement>(null);
  const openMenu = activeMenu ?? hoveredMenu;

  useEffect(() => {
    if (!isMenuOpen) return;

    const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

    const root = document.documentElement;
    const body = document.body;
    const header = headerRef.current;
    if (!header) return;

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const previousRootOverflow = root.style.overflow;
    const previousRootScrollBehavior = root.style.scrollBehavior;
    const previousHeaderHeight = root.style.getPropertyValue(
      "--mobile-header-height",
    );
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const previousScrollbarWidth = body.style.getPropertyValue(
      "--mobile-menu-scrollbar-width",
    );
    let scrollRestoreFrame = 0;
    const scrollbarWidth = Math.max(
      0,
      window.innerWidth - document.documentElement.clientWidth,
    );
    const currentPaddingRight =
      Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;

    root.style.scrollBehavior = "auto";
    window.scrollTo(scrollX, scrollY);
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }
    body.style.setProperty("--mobile-menu-scrollbar-width", `${scrollbarWidth}px`);

    function restoreScrollAfterReflow() {
      window.cancelAnimationFrame(scrollRestoreFrame);
      scrollRestoreFrame = window.requestAnimationFrame(() => {
        window.scrollTo(scrollX, scrollY);
      });
    }

    function updateHeaderHeight() {
      const currentHeader = headerRef.current;
      if (!currentHeader) return;

      root.style.setProperty(
        "--mobile-header-height",
        `${currentHeader.getBoundingClientRect().height}px`,
      );
      restoreScrollAfterReflow();
    }

    updateHeaderHeight();
    const headerResizeObserver = new ResizeObserver(updateHeaderHeight);
    headerResizeObserver.observe(header);

    function closeAtDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false);
    }

    desktopBreakpoint.addEventListener("change", closeAtDesktop);

    return () => {
      desktopBreakpoint.removeEventListener("change", closeAtDesktop);
      headerResizeObserver.disconnect();
      window.cancelAnimationFrame(scrollRestoreFrame);
      root.style.overflow = previousRootOverflow;
      root.style.scrollBehavior = "auto";
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      if (previousScrollbarWidth) {
        body.style.setProperty(
          "--mobile-menu-scrollbar-width",
          previousScrollbarWidth,
        );
      } else {
        body.style.removeProperty("--mobile-menu-scrollbar-width");
      }
      if (previousHeaderHeight) {
        root.style.setProperty("--mobile-header-height", previousHeaderHeight);
      } else {
        root.style.removeProperty("--mobile-header-height");
      }
      window.scrollTo(scrollX, scrollY);
      root.style.scrollBehavior = previousRootScrollBehavior;
    };
  }, [isMenuOpen]);

  function handleDropdownItemClick(item: DropdownItem) {
    setActiveMenu(null);
    setHoveredMenu(null);
    setIsMenuOpen(false);

    if (item.locationId) {
      window.dispatchEvent(
        new CustomEvent(serviceAreaSelectionEvent, {
          detail: item.locationId,
        }),
      );
    }
  }

  useEffect(() => {
    if (!isMenuOpen && !activeMenu && !hoveredMenu) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setActiveMenu(null);
        setHoveredMenu(null);
        if (isMenuOpen) {
          menuButtonRef.current?.focus({ preventScroll: true });
        } else if (activeMenu === "services") {
          desktopServicesRef.current?.focus();
        } else if (activeMenu === "areas") {
          desktopAreasRef.current?.focus();
        }
      }
    }

    function closeOnOutsideClick(event: PointerEvent) {
      const target = event.target as Node;
      if (
        isMenuOpen &&
        !mobileNavigationRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setIsMenuOpen(false);
        setActiveMenu(null);
        setHoveredMenu(null);
        return;
      }

      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
        setActiveMenu(null);
        setHoveredMenu(null);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [activeMenu, hoveredMenu, isMenuOpen]);

  return (
    <>
    {isMenuOpen && (
      <div
        aria-hidden="true"
        className="lg:hidden"
        style={{ height: "var(--mobile-header-height)" }}
      />
    )}
    <header
      ref={headerRef}
      style={
        isMenuOpen
          ? {
              left: "0px",
              right: "var(--mobile-menu-scrollbar-width, 0px)",
            }
          : undefined
      }
      className={`site-header ${isMenuOpen ? "fixed" : "sticky w-full"} top-0 z-50 border-b border-border bg-background pt-[env(safe-area-inset-top)] shadow-[0_1px_0_rgba(25,35,38,0.06)]`}
    >
      <Container className="flex min-h-[72px] items-center justify-between gap-2 py-2 sm:min-h-[78px]">
        <Link
          href="#home"
          aria-label="CS Septic & Services home"
          className="block w-[88px] shrink-0 min-[360px]:w-[112px] sm:w-[126px] lg:w-[132px] xl:w-[142px]"
          onClick={() => {
            setIsMenuOpen(false);
            setActiveMenu(null);
            setHoveredMenu(null);
          }}
        >
          <BrandLogo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0 lg:flex xl:gap-2">
          {navigation.map(({ label, href, menu }) => {
            if (!menu) {
              return (
                <Link
                  key={label}
                  href={href}
                  className="inline-flex min-h-11 items-center px-1 text-[13px] font-semibold text-foreground/80 transition-colors duration-200 hover:text-brand xl:px-2.5"
                >
                  {label}
                </Link>
              );
            }

            const isOpen = openMenu === menu;
            const triggerRef = menu === "services" ? desktopServicesRef : desktopAreasRef;

            return (
              <div
                key={label}
                className="relative"
                onMouseEnter={() => setHoveredMenu(menu)}
                onMouseLeave={() => setHoveredMenu((current) => current === menu ? null : current)}
              >
                <button
                  ref={triggerRef}
                  id={`desktop-${menu}-trigger`}
                  data-dropdown-trigger={menu}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`desktop-${menu}-menu`}
                  onClick={() => {
                    setActiveMenu((current) => current === menu ? null : menu);
                    setHoveredMenu(null);
                  }}
                  className={`inline-flex min-h-11 items-center gap-1 px-1 text-[13px] font-semibold transition-colors duration-200 hover:text-brand xl:px-2.5 ${isOpen ? "text-brand" : "text-foreground/80"}`}
                >
                  {label}
                  <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div
                  id={`desktop-${menu}-menu`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`absolute left-1/2 top-full z-50 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${isOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-2 opacity-0"}`}
                >
                  <div className="border border-border bg-white p-3 shadow-[0_18px_42px_rgba(21,27,30,0.14)]">
                    <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      {menu === "services" ? "Septic services" : "Where we work"}
                    </p>
                    <div className={menu === "services" ? "" : "space-y-2"}>
                      {dropdownGroups[menu].map((group, index) => (
                        <section key={group.heading ?? `group-${index}`}>
                          {group.heading && (
                            <h3 className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                              {group.heading}
                            </h3>
                          )}
                          <ul className="grid grid-cols-2 gap-1">
                            {group.items.map((item) => (
                              <li key={item.locationId ?? item.label}>
                                <Link
                                  href={item.href}
                                  onClick={() => handleDropdownItemClick(item)}
                                  className="group flex min-h-10 items-center justify-between gap-2 px-3 text-xs font-semibold text-foreground transition-colors duration-150 hover:bg-brand-soft hover:text-brand"
                                >
                                  <span>{item.label}</span>
                                  <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-brand/55 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:gap-5 lg:flex">
          <a
            href={phoneHref}
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[13px] font-bold text-foreground transition-colors duration-200 hover:text-brand xl:text-sm"
          >
            <Phone aria-hidden="true" className="size-4 text-brand" />
            {phoneDisplay}
          </a>
          <Link
            href="#contact"
            className="action-button inline-flex min-h-11 items-center justify-center whitespace-nowrap bg-brand px-4 text-xs font-bold text-white hover:bg-brand-strong xl:px-5 xl:text-sm"
          >
            Get a Free Estimate
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={phoneHref}
            aria-label={`Call ${phoneDisplay}`}
            onClick={() => {
              setIsMenuOpen(false);
              setActiveMenu(null);
              setHoveredMenu(null);
            }}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 whitespace-nowrap text-[10px] font-bold text-brand transition-colors duration-200 hover:text-brand-strong min-[360px]:gap-1.5 min-[360px]:text-xs"
          >
            <Phone aria-hidden="true" className="size-4 shrink-0 min-[360px]:size-5" />
            <span>{phoneDisplay}</span>
          </a>
          <button
            type="button"
            ref={menuButtonRef}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setIsMenuOpen((open) => !open);
              setActiveMenu(null);
              setHoveredMenu(null);
            }}
            className="inline-flex size-11 items-center justify-center border border-border text-foreground transition-colors duration-200 hover:border-brand hover:text-brand"
          >
            <span aria-hidden="true" className="relative block size-5">
              <span className={`absolute left-0 top-[4px] h-0.5 w-5 bg-current transition-[top,transform] duration-300 ease-out motion-reduce:transition-none ${isMenuOpen ? "top-[9px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[9px] h-0.5 w-5 bg-current transition-opacity duration-150 ease-out motion-reduce:transition-none ${isMenuOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition-[top,transform] duration-300 ease-out motion-reduce:transition-none ${isMenuOpen ? "top-[9px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </Container>

      <nav
        ref={mobileNavigationRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        style={{
          height: isMenuOpen ? "var(--mobile-navigation-height)" : "0px",
        }}
        className={`mobile-navigation-panel fixed inset-x-0 top-[var(--mobile-header-height)] z-50 flex w-full flex-col overflow-hidden bg-surface shadow-[0_18px_35px_rgba(21,27,30,0.13)] transition-[height,opacity,transform] duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${isMenuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
      >
        <div className="mobile-navigation-scroll mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col overflow-y-auto overscroll-contain pt-3 sm:pt-4">
          {navigation.map(({ label, href, menu }, index) => {
            if (!menu) {
              return (
                <Link
                  key={label}
                  href={href}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 18}ms` : "0ms",
                  }}
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveMenu(null);
                    setHoveredMenu(null);
                  }}
                  className={`mobile-navigation-item flex min-h-14 w-full items-center border-b border-border text-base font-semibold text-foreground transition-[color,opacity,transform] duration-300 ease-out motion-reduce:transition-none hover:text-brand ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                >
                  {label}
                </Link>
              );
            }

            const isOpen = openMenu === menu;

            return (
              <div
                key={label}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 18}ms` : "0ms",
                }}
                className={`mobile-navigation-item w-full border-b border-border transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
              >
                <button
                  id={`mobile-${menu}-trigger`}
                  data-dropdown-trigger={menu}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-${menu}-menu`}
                  onClick={() => setActiveMenu((current) => current === menu ? null : menu)}
                  className="flex min-h-14 w-full items-center justify-between text-left text-base font-semibold text-foreground transition-colors duration-200 hover:text-brand"
                >
                  {label}
                  <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180 text-brand" : "text-muted"}`} />
                </button>
                <div
                  id={`mobile-${menu}-menu`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] pb-2 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="min-h-0 w-full overflow-hidden">
                    {dropdownGroups[menu].map((group, index) => (
                      <section key={group.heading ?? `group-${index}`}>
                        {group.heading && (
                          <h3 className="pl-4 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                            {group.heading}
                          </h3>
                        )}
                        <ul>
                          {group.items.map((item) => (
                            <li key={item.locationId ?? item.label}>
                              <Link
                                href={item.href}
                                onClick={() => handleDropdownItemClick(item)}
                                className="flex min-h-11 w-full items-center gap-3 pl-4 text-sm text-muted transition-colors duration-150 hover:text-brand"
                              >
                                <ChevronRight aria-hidden="true" className="size-3.5 text-brand" />
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div
          style={{
            transitionDelay: isMenuOpen
              ? `${(navigation.length - 1) * 18 + 10}ms`
              : "0ms",
          }}
          className={`mobile-navigation-actions mx-auto w-full max-w-content shrink-0 border-t border-border pt-4 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
        >
          <a
            href={phoneHref}
            className="mobile-menu-press flex min-h-14 w-full items-center justify-center gap-2 border border-border text-sm font-bold text-foreground transition-colors duration-200 hover:border-brand hover:text-brand"
          >
            <Phone aria-hidden="true" className="size-4 text-brand" />
            {phoneDisplay}
          </a>
          <Link
            href="#contact"
            onClick={() => {
              setIsMenuOpen(false);
              setActiveMenu(null);
            }}
            className="action-button mobile-menu-press mt-3 inline-flex min-h-14 w-full items-center justify-center bg-brand px-5 text-sm font-bold text-white hover:bg-brand-strong"
          >
            Get a Free Estimate
          </Link>
        </div>
      </nav>
    </header>
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-40 bg-foreground/20 transition-opacity duration-300 ease-out motion-reduce:transition-none lg:hidden ${isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
    />
    </>
  );
}
