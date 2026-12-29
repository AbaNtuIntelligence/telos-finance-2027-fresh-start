import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ArrowUpRight,
  Clock,
  Building2,
} from "lucide-react";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact TELOS",
  description:
    "Contact TELOS Finance and Consolidation in Village Deep, Johannesburg, to discuss your finance, consolidation or settlement enquiry.",
};

export default function ContactPage() {
  const whatsappNumber = brand.contact.whatsapp
    .replace(/\D/g, "")
    .replace(/^0/, "27");

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello ${brand.contact.contactPerson}, I would like to make an enquiry with TELOS Finance and Consolidation.`
  )}`;

  const emailLink = `mailto:${brand.contact.email}?subject=${encodeURIComponent(
    "Enquiry - TELOS Finance and Consolidation"
  )}`;

  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate flex min-h-[480px] items-center overflow-hidden bg-[#021F3A]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2200&q=85)",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#021F3A] via-[#021F3A]/90 to-[#021F3A]/40" />

        <div className="container-telos py-24 md:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F7941D]">
            We are ready to listen
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-7xl">
            Let's talk about your financial priorities.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
            Whether you are exploring finance, addressing outstanding
            commitments or working towards home ownership, start by
            telling us what you need help understanding.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-telos">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Get in touch
            </p>
            <h2 className="mt-5 text-3xl font-black text-[#064477] md:text-5xl">
              Speak to Happiness.
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              Choose the contact method that is most convenient.
              When making an enquiry, briefly explain the service
              you are interested in so that we can direct the discussion.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <a
              href={`tel:${brand.contact.telephone.replace(/\s/g, "")}`}
              className="group border border-slate-200 p-7 transition hover:border-[#078C55] hover:shadow-lg"
            >
              <Phone size={29} className="text-[#078C55]" />
              <h3 className="mt-7 text-lg font-bold text-[#064477]">
                Telephone
              </h3>
              <p className="mt-3 text-sm text-slate-500">
                {brand.contact.telephone}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078C55]">
                Call TELOS <ArrowUpRight size={16} />
              </span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-slate-200 p-7 transition hover:border-[#078C55] hover:shadow-lg"
            >
              <MessageCircle size={29} className="text-[#078C55]" />
              <h3 className="mt-7 text-lg font-bold text-[#064477]">
                WhatsApp
              </h3>
              <p className="mt-3 text-sm text-slate-500">
                {brand.contact.whatsapp}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078C55]">
                Send a message <ArrowUpRight size={16} />
              </span>
            </a>

            <a
              href={emailLink}
              className="group border border-slate-200 p-7 transition hover:border-[#078C55] hover:shadow-lg"
            >
              <Mail size={29} className="text-[#078C55]" />
              <h3 className="mt-7 text-lg font-bold text-[#064477]">
                Email
              </h3>
              <p className="mt-3 break-words text-sm text-slate-500">
                {brand.contact.email}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078C55]">
                Send an email <ArrowUpRight size={16} />
              </span>
            </a>

            <div className="border border-slate-200 p-7">
              <MapPin size={29} className="text-[#078C55]" />
              <h3 className="mt-7 text-lg font-bold text-[#064477]">
                Our location
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {brand.contact.address}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
                Johannesburg, South Africa
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 md:py-24">
        <div className="container-telos grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Before contacting us
            </p>
            <h2 className="mt-5 text-3xl font-black text-[#064477] md:text-4xl">
              Help us understand your enquiry.
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              A brief explanation of your financial requirement will
              help us understand where to begin.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-5 border-b border-slate-200 pb-6">
              <Building2 className="shrink-0 text-[#078C55]" size={25} />
              <div>
                <h3 className="font-bold text-[#064477]">
                  Identify the service
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Let us know whether your enquiry concerns finance,
                  consolidation, a settlement or a credit-record query.
                </p>
              </div>
            </div>

            <div className="flex gap-5 border-b border-slate-200 pb-6">
              <Clock className="shrink-0 text-[#078C55]" size={25} />
              <div>
                <h3 className="font-bold text-[#064477]">
                  Prepare relevant information
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Have relevant account statements, quotations or
                  supporting documents available where applicable.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <MessageCircle className="shrink-0 text-[#078C55]" size={25} />
              <div>
                <h3 className="font-bold text-[#064477]">
                  Ask questions
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Ask about the information required, possible next steps
                  and any applicable costs before making a commitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#021F3A] py-20">
        <div className="container-telos flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F7941D]">
              {brand.slogan}
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-black text-white md:text-4xl">
              Your next conversation could start here.
            </h2>
            <p className="mt-4 text-white/65">
              {brand.company}
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 bg-[#078C55] px-7 py-5 font-bold text-white transition hover:bg-[#056D43]"
          >
            <MessageCircle size={20} />
            Talk to Happiness
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}