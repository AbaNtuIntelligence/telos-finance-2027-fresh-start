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
    <header className="sticky top-0 z-[100] w-full bg-white shadow-sm">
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
          className="absolute left-0 top-full z-[110] max-h-[calc(100dvh-128px)] w-full overscroll-contain overflow-y-auto border-t border-slate-100 bg-white px-5 py-6 shadow-2xl lg:hidden sm:px-8"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2">

            {navigation.map((item) => (
              <div key={item.href}>
                {item.dropdown ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setServicesOpen((open) => !open)}
                      aria-expanded={servicesOpen}
                      className={`group flex w-full items-center justify-between rounded-xl px-4 py-4 text-left text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078C55] ${
                        servicesOpen
                          ? "bg-[#078C55]/10 text-[#056D43]"
                          : "text-[#18344D] hover:bg-[#078C55]/10 hover:text-[#056D43] active:scale-[0.99]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-[#F7941D] transition-transform duration-200 group-hover:scale-125" />
                        {item.label}
                      </span>

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          servicesOpen ? "rotate-180 text-[#078C55]" : ""
                        }`}
                      />
                    </button>

                    {servicesOpen && (
                      <div className="ml-4 mt-2 space-y-1 border-l-2 border-[#078C55]/20 pb-3 pl-4">
                        <Link
                          href="/services"
                          onClick={closeMobile}
                          className="flex items-center justify-between rounded-lg bg-[#064477]/5 px-4 py-3 text-sm font-bold text-[#064477] transition-all duration-200 hover:bg-[#064477]/10 hover:pl-5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078C55]"
                        >
                          Explore all services
                          <ArrowUpRight size={16} />
                        </Link>

                        {brand.services.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={closeMobile}
                            className="group flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-600 transition-all duration-200 hover:bg-[#078C55]/10 hover:pl-5 hover:text-[#056D43] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078C55]"
                          >
                            <span className="text-[10px] font-bold tracking-wider text-[#F7941D]">
                              {service.number}
                            </span>

                            <span className="flex-1">
                              {service.title}
                            </span>

                            <ArrowUpRight
                              size={14}
                              className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                            />
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    className="group flex items-center justify-between rounded-xl px-4 py-4 text-sm font-bold text-[#18344D] transition-all duration-200 hover:bg-[#078C55]/10 hover:text-[#056D43] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078C55]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-slate-200 transition-colors duration-200 group-hover:bg-[#F7941D]" />
                      {item.label}
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#078C55]"
                    />
                  </Link>
                )}
              </div>
            ))}

          </div>

          {/* MOBILE CONTACT ACTION */}
          <div className="mx-auto mt-6 max-w-[1440px] border-t border-slate-100 pt-5">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between rounded-xl bg-[#078C55] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#056D43] hover:shadow-xl active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D] focus-visible:ring-offset-2"
            >
              <span className="flex items-center gap-3">
                <MessageCircle size={19} />
                Talk to Happiness on WhatsApp
              </span>

              <ArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
              TELOS Finance &amp; Consolidation
            </p>
          </div>
        </nav>
      )}

    </header>
  );
}