"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import { brand } from "@/lib/brand";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About TELOS", href: "/about" },
  { label: "Our Services", href: "/services", dropdown: true },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Important Information", href: "/important-information" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const whatsappNumber = brand.contact.whatsapp
    .replace(/\D/g, "")
    .replace(/^0/, "27");

  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <header className="relative z-50 w-full bg-white">
      {/* CONTACT STRIP */}
      <div className="bg-[#021F3A] text-white">
        <div className="mx-auto flex min-h-10 max-w-[1440px] items-center justify-between px-5 text-xs sm:px-8 lg:px-10">
          <p className="hidden tracking-wide sm:block">
            {brand.tagline}
          </p>

          <div className="ml-auto flex items-center gap-4 sm:gap-7">
            <a
              href={`tel:${brand.contact.telephone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 transition hover:text-[#F7941D]"
            >
              <Phone size={13} />
              <span>{brand.contact.telephone}</span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#F7941D]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            onClick={closeMobile}
            aria-label="TELOS Finance and Consolidation home"
            className="flex shrink-0 flex-col"
          >
            <span className="text-[30px] font-extrabold leading-none tracking-[0.12em] text-[#064477]">
              TELOS<span className="text-[#078C55]">.</span>
            </span>

            <span className="mt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Finance &amp; Consolidation
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-5"
          >
            {navigation.map((item) => (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 whitespace-nowrap py-8 text-[11px] font-semibold text-[#18344D] transition hover:text-[#078C55] xl:text-xs"
                >
                  {item.label}

                  {item.dropdown && (
                    <ChevronDown size={13} />
                  )}
                </Link>

                {item.dropdown && (
                  <div className="invisible absolute left-0 top-full z-50 max-h-[70vh] w-[310px] translate-y-2 overflow-y-auto border border-slate-100 bg-white p-3 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <Link
                      href="/services"
                      className="mb-2 flex items-center justify-between border-b border-slate-100 px-3 py-4 text-xs font-bold uppercase tracking-wider text-[#064477] hover:text-[#078C55]"
                    >
                      Explore all services
                      <ArrowUpRight size={15} />
                    </Link>

                    {brand.services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="block px-3 py-3 text-sm text-slate-600 transition hover:bg-[#F7F9FC] hover:text-[#078C55]"
                      >
                        <span className="mr-3 text-xs font-bold text-slate-300">
                          {service.number}
                        </span>
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-2 bg-[#078C55] px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#056D43] xl:inline-flex"
          >
            Talk to Happiness
            <ArrowUpRight size={14} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-slate-200 text-[#064477] lg:hidden"
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute left-0 top-full z-50 max-h-[calc(100vh-120px)] w-full overflow-y-auto border-t border-slate-100 bg-white px-6 py-5 shadow-2xl lg:hidden"
        >
          <div className="flex flex-col">
            {navigation.map((item) => (
              <div key={item.href} className="border-b border-slate-100">
                {item.dropdown ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((open) => !open)}
                      aria-expanded={servicesOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-[#18344D]"
                    >
                      {item.label}

                      <ChevronDown
                        size={17}
                        className={`transition-transform ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div className="pb-3 pl-4">
                        <Link
                          href="/services"
                          onClick={closeMobile}
                          className="block py-3 text-sm font-bold text-[#078C55]"
                        >
                          Explore all services
                        </Link>

                        {brand.services.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={closeMobile}
                            className="block py-2.5 text-sm text-slate-500 transition hover:text-[#078C55]"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    className="block py-4 text-sm font-semibold text-[#18344D]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 bg-[#078C55] px-5 py-4 text-sm font-bold text-white"
          >
            <MessageCircle size={17} />
            Talk to Happiness on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}