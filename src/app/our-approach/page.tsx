import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  ClipboardList,
  SearchCheck,
  Scale,
  FileCheck,
  Handshake,
} from "lucide-react";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Understand the TELOS client journey, from initial enquiry and financial information gathering to considering possible next steps.",
};

const steps = [
  {
    number: "01",
    title: "Listen and understand",
    description:
      "We begin by understanding your circumstances, the financial obligation or funding requirement involved and what you hope to achieve.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Organise the information",
    description:
      "We identify the relevant account statements, quotations, balances, income information and supporting documents needed to understand the enquiry.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Review the situation",
    description:
      "We consider the information available, identify questions that need clarification and examine relevant affordability and eligibility considerations.",
    icon: SearchCheck,
  },
  {
    number: "04",
    title: "Understand possible options",
    description:
      "Where appropriate, available finance, consolidation or settlement options can be explored, including their costs, terms and implications.",
    icon: Scale,
  },
  {
    number: "05",
    title: "Consider the written terms",
    description:
      "Before proceeding, the relevant provider's requirements, fees, interest, repayment period and total amount payable should be understood.",
    icon: FileCheck,
  },
  {
    number: "06",
    title: "Make an informed decision",
    description:
      "You should have an opportunity to consider the available information and decide whether a proposed arrangement is suitable for your circumstances.",
    icon: Handshake,
  },
];

export default function OurApproachPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate flex min-h-[510px] items-center overflow-hidden bg-[#021F3A]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=85)",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#021F3A] via-[#021F3A]/90 to-[#021F3A]/35" />

        <div className="container-telos py-24 md:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F7941D]">
            How we work
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-7xl">
            A considered approach to financial decisions.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
            Every enquiry starts with understanding. We believe that
            clarity, responsible consideration and realistic expectations
            are essential when dealing with financial commitments.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-telos grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              The TELOS principle
            </p>
            <h2 className="mt-5 text-3xl font-black leading-tight text-[#064477] md:text-5xl">
              Understand first. Consider carefully. Proceed responsibly.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Financial decisions should not be made under pressure or
              on the strength of an attractive monthly instalment alone.
              The full financial commitment matters.
            </p>
            <p>
              We encourage clients to understand the figures, verify
              account information and consider how a proposed arrangement
              affects their household or business budget.
            </p>
            <p>
              The process and outcome will depend on the type of enquiry,
              the information available and the requirements of the
              relevant finance provider, creditor or institution.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 md:py-28">
        <div className="container-telos">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              The client journey
            </p>
            <h2 className="mt-5 text-3xl font-black text-[#064477] md:text-5xl">
              Six steps towards a clearer picture.
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              The following is a general guide. The steps may vary
              depending on the service and the requirements of the
              relevant provider.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="border border-slate-200 bg-white p-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={30} className="text-[#078C55]" />
                    <span className="text-sm font-bold tracking-widest text-slate-300">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-bold text-[#064477]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-telos grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              What matters in the assessment
            </p>
            <h2 className="mt-5 text-3xl font-black text-[#064477] md:text-4xl">
              A monthly payment is only part of the picture.
            </h2>
          </div>

          <div className="space-y-5">
            {[
              "Your income and regular household or business expenses.",
              "Existing financial commitments and outstanding balances.",
              "Interest rates, fees and the full repayment period.",
              "The total amount payable under a proposed arrangement.",
              "The effect of the arrangement on essential expenses and savings.",
            ].map((item) => (
              <div key={item} className="flex gap-4 border-b border-slate-200 pb-5">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F7941D]" />
                <p className="leading-7 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#021F3A] py-20">
        <div className="container-telos flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F7941D]">
              Your circumstances come first
            </p>
            <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
              Let's understand what you need.
            </h2>
            <p className="mt-4 leading-7 text-white/70">
              Tell us about your enquiry and the financial priority
              you would like to address.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-[#078C55] px-7 py-4 font-bold text-white hover:bg-[#056D43]"
          >
            Start an enquiry <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}