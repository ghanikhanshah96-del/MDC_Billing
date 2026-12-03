"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { primaryCta, primaryNav } from "@/content/navigation";
import { site, telHref } from "@/content/site";
import { Icon, type IconName } from "@/lib/icons";
import { cn } from "@/lib/cn";

export type HeaderService = {
  slug: string;
  shortTitle: string;
  summary: string;
  icon: IconName;
};

export function Header({ services }: { services: HeaderService[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  // Close menus on navigation (state adjusted during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes menus; click outside closes the services panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const { phone, email } = site.contact;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white transition-[border-color,box-shadow] duration-200",
        scrolled
          ? "border-line shadow-[0_6px_20px_-16px_rgb(16_40_63/0.35)]"
          : "border-transparent",
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-3 lg:gap-6">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} ref={servicesRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.9375rem] font-medium transition-colors hover:bg-mist hover:text-deep",
                      isActive("/services") ? "text-deep" : "text-slate",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        servicesOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="services-menu"
                    inert={!servicesOpen}
                    data-open={servicesOpen}
                    className="menu-panel absolute -left-4 top-full mt-3 w-[40rem] rounded-2xl border border-line bg-white p-3 shadow-soft"
                  >
                    <ul className="grid grid-cols-2 gap-1">
                      {services.map((s) => {
                        return (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-mist"
                            >
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-aqua text-teal-700">
                                <Icon
                                  name={s.icon}
                                  className="h-[1.125rem] w-[1.125rem]"
                                  aria-hidden="true"
                                />
                              </span>
                              <span>
                                <span className="block font-semibold text-deep">
                                  {s.shortTitle}
                                </span>
                                <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-slate">
                                  {s.summary}
                                </span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-2 border-t border-line px-3 pt-3 pb-1">
                      <Link
                        href="/services"
                        className="text-sm font-semibold text-brand-600 hover:text-deep"
                      >
                        View all services overview →
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "whitespace-nowrap rounded-full px-3 py-2 text-[0.9375rem] font-medium transition-colors hover:bg-mist hover:text-deep",
                      isActive(item.href) ? "text-deep" : "text-slate",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {phone && (
            <a
              href={telHref(phone)}
              aria-label={`Call us at ${phone}`}
              className="group/ph flex items-center gap-2.5 whitespace-nowrap rounded-full text-deep transition-colors hover:text-brand-600"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-aqua text-teal-700 transition-colors group-hover/ph:bg-brand-600 group-hover/ph:text-white">
                <Phone className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
              </span>
              <span className="hidden flex-col leading-tight xl:flex">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-slate">
                  Call us
                </span>
                <span className="font-display text-[0.9375rem] font-bold">
                  {phone}
                </span>
              </span>
            </a>
          )}
          <ButtonLink href={primaryCta.href} className="whitespace-nowrap">
            {primaryCta.label}
          </ButtonLink>
        </div>

        {/* Mobile: tap-to-call next to the menu button */}
        {phone && (
          <a
            href={telHref(phone)}
            aria-label={`Call us at ${phone}`}
            className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-aqua text-teal-700 lg:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        )}

        {/* Mobile toggle */}
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-deep hover:bg-mist lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        data-open={mobileOpen}
        className="menu-panel fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <Container className="py-6">
          <nav aria-label="Mobile">
            <ul className="menu-stagger space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-3 py-3 font-display text-lg font-semibold",
                      isActive(item.href)
                        ? "bg-aqua text-deep"
                        : "text-deep hover:bg-mist",
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.href === "/services" && (
                    <ul className="mb-2 ml-3 border-l border-line pl-3">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="block rounded-lg px-3 py-2 text-[0.9375rem] text-slate hover:bg-mist hover:text-deep"
                          >
                            {s.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href={primaryCta.href} size="lg" className="mt-6 w-full">
            {primaryCta.label}
          </ButtonLink>
          {(phone || email) && (
            <ul className="mt-6 space-y-2 rounded-2xl bg-mist p-4">
              {phone && (
                <li>
                  <a
                    href={telHref(phone)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2 font-semibold text-deep"
                  >
                    <Phone
                      className="h-5 w-5 text-teal-700"
                      aria-hidden="true"
                    />
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 rounded-xl px-2 py-2 font-semibold text-deep"
                  >
                    <Mail
                      className="h-5 w-5 text-teal-700"
                      aria-hidden="true"
                    />
                    {email}
                  </a>
                </li>
              )}
            </ul>
          )}
        </Container>
      </div>
    </header>
  );
}
