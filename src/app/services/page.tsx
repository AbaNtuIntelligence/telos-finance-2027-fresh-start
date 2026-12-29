import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  House,
  BriefcaseBusiness,
  Building2,
  FileCheck,
  Wallet,
  GraduationCap,
  HeartPulse,
  Landmark,
  Zap,
  HousePlus,
  Handshake,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore vehicle finance, home finance, business funding, debt consolidation and settlement support from TELOS Finance and Consolidation.",
};

const serviceIcons = [
  CarFront,
  House,
  BriefcaseBusiness,
  Building2,
  FileCheck,
  Wallet,
  GraduationCap,
  HeartPulse,
  Landmark,
  Zap,
  HousePlus,
  Handshake,
];

export default function ServicesPage() {
  const whatsappNumber = brand.contact.whatsapp
    .replace(/\D/g, "")
    .replace(/^0/, "27");

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Happiness, I would like to enquire about TELOS services."
  )}`;

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative isolate flex min-h-[510px] items-center overflow-hidden bg-[#021F3A] md:min-h-[580px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=2200&q=85)",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#021F3A] via-[#021F3A]/90 to-[#021F3A]/40" />

        <div className="container-telos py-24 md:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#F7941D] md:text-sm">
            The TELOS service portfolio
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.08] text-white sm:text-5xl md:text-7xl">
            Financial solutions.
            <span className="mt-2 block text-[#078C55]">
              Real-life priorities.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            From financing major purchases to addressing outstanding
            financial commitments, we help individuals, families and
            business owners understand their options with respect,
            clarity and purpose.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#service-directory"
              className="inline-flex items-center gap-3 bg-[#078C55] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#056D43]"
            >
              Explore our services
              <ArrowRight size={18} />
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#021F3A]"
            >
              <MessageCircle size={18} />
              Talk to Happiness
            </a>
          </div>
        </div>
      </section>

      {/* BRAND PRINCIPLES */}
      <section className="border-b border-slate-100 bg-white py-14 md:py-16">
        <div className="container-telos grid gap-10 md:grid-cols-3">
          <div className="flex gap-5">
            <ShieldCheck className="shrink-0 text-[#078C55]" size={30} />
            <div>
              <h2 className="text-lg font-bold text-[#064477]">Respect</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                We listen to your circumstances without judgement.
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <FileCheck className="shrink-0 text-[#078C55]" size={30} />
            <div>
              <h2 className="text-lg font-bold text-[#064477]">Clarity</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                We explain the available information, costs and considerations.
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <ArrowRight className="shrink-0 text-[#078C55]" size={30} />
            <div>
              <h2 className="text-lg font-bold text-[#064477]">Purpose</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                We begin with your goals and the realities of your budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DIRECTORY */}
      <section
        id="service-directory"
        className="scroll-mt-8 bg-[#F7F9FC] py-20 md:py-28"
      >
        <div className="container-telos">
          <div className="mb-14 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Find the right starting point
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight text-[#064477] md:text-5xl">
              Explore what TELOS can help you with.
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Every financial situation is different. Choose a service
              to understand its purpose, the information you may need
              and the important considerations before making an enquiry.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {brand.services.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="group flex min-h-[290px] flex-col border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#078C55] hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center bg-[#EAF5EF] text-[#078C55] transition group-hover:bg-[#078C55] group-hover:text-white">
                      <Icon size={27} />
                    </span>

                    <span className="text-sm font-bold tracking-widest text-slate-300">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-[#064477] transition group-hover:text-[#078C55]">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#078C55]">
                    Explore this service
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESPONSIBLE FINANCE */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-telos grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              A responsible approach
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight text-[#064477] md:text-4xl">
              Understand the commitment before making a decision.
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <p>
              Finance and consolidation options are subject to applicable
              eligibility requirements, affordability assessments and
              provider approval where relevant.
            </p>

            <p>
              A lower monthly instalment does not necessarily mean a
              lower overall cost. Repayment periods, interest and fees
              should all be considered.
            </p>

            <p>
              TELOS does not guarantee credit approval, a particular
              settlement amount or the removal of accurate credit information.
            </p>

            <Link
              href="/important-information"
              className="inline-flex items-center gap-2 font-bold text-[#078C55] hover:text-[#056D43]"
            >
              Read important information
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ENQUIRY CTA */}
      <section className="bg-[#078C55] py-16 md:py-20">
        <div className="container-telos flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
              Let's start a conversation
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-black text-white md:text-4xl">
              Your financial goals deserve attention.
            </h2>

            <p className="mt-4 text-white/80">
              Speak to Happiness about your enquiry.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 bg-white px-7 py-4 text-sm font-bold text-[#078C55] transition hover:bg-slate-100"
          >
            <MessageCircle size={19} />
            Talk to Happiness
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}