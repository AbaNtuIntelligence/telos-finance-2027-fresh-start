import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Target,
  Eye,
  Compass,
  House,
  Wallet,
} from "lucide-react";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About TELOS",
  description:
    "Discover the purpose, mission and vision of TELOS Finance and Consolidation.",
};

const values = [
  {
    title: "Respect",
    description:
      "Every person's financial circumstances deserve to be heard and considered without judgement. We begin by listening.",
    icon: HeartHandshake,
  },
  {
    title: "Clarity",
    description:
      "Financial decisions require understandable information. We aim to explain the options, costs, requirements and unanswered questions.",
    icon: Compass,
  },
  {
    title: "Purpose",
    description:
      "We begin with what matters to the client: family responsibilities, financial stability and the possibility of home ownership.",
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#021F3A]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=85)",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#021F3A] via-[#021F3A]/90 to-[#021F3A]/35" />

        <div className="container-telos py-24 md:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F7941D]">
            Who we are
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-7xl">
            Financial support with purpose.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
            {brand.company} is built around a simple conviction: people
            deserve to understand their financial choices and have a
            clearer path towards the future they want to build.
          </p>
          <p className="mt-6 text-sm font-semibold tracking-wide text-[#F7941D]">
            {brand.tagline}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-telos grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Our identity
            </p>
            <h2 className="mt-5 text-3xl font-black leading-tight text-[#064477] md:text-5xl">
              We finance and settle for you.
            </h2>
            <div className="mt-7 h-1 w-16 bg-[#F7941D]" />
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              TELOS Finance and Consolidation focuses on helping
              individuals, families and business owners organise their
              financial requirements and explore suitable finance,
              consolidation and settlement options.
            </p>
            <p>
              Financial pressure can affect more than an account balance.
              It can affect household priorities, education, access to
              essential services and plans for owning a home.
            </p>
            <p>
              Our approach is to understand the client's circumstances,
              identify the information needed and help them consider
              possible next steps responsibly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 md:py-24">
        <div className="container-telos grid gap-6 md:grid-cols-2">
          <article className="bg-white p-8 md:p-12">
            <Target size={32} className="text-[#078C55]" />
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#078C55]">
              Our mission
            </p>
            <h2 className="mt-4 text-2xl font-black text-[#064477] md:text-3xl">
              Help people address financial obligations and move forward.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We aim to help South Africans understand and address
              outstanding debts and financial commitments while exploring
              appropriate pathways towards greater financial stability
              and home ownership.
            </p>
          </article>

          <article className="bg-[#021F3A] p-8 md:p-12">
            <Eye size={32} className="text-[#F7941D]" />
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#F7941D]">
              Our vision
            </p>
            <h2 className="mt-4 text-2xl font-black text-white md:text-3xl">
              A future with less financial pressure and more possibility.
            </h2>
            <p className="mt-5 leading-8 text-white/70">
              We aspire to see every South African free from debt,
              able to own a home of their choice and have money left
              to save. This is our vision, not a guaranteed outcome
              of any particular financial service.
            </p>
          </article>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-telos">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              What guides us
            </p>
            <h2 className="mt-5 text-3xl font-black text-[#064477] md:text-5xl">
              The principles behind our work.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="border-t-2 border-[#078C55] bg-[#F7F9FC] p-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={30} className="text-[#078C55]" />
                    <span className="text-sm font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold text-[#064477]">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20">
        <div className="container-telos grid gap-10 md:grid-cols-2">
          <div className="flex gap-5">
            <House size={30} className="shrink-0 text-[#078C55]" />
            <div>
              <h2 className="text-xl font-bold text-[#064477]">
                Home ownership matters
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                We recognise the importance of a stable home and the
                financial planning required to pursue ownership.
              </p>
            </div>
          </div>
          <div className="flex gap-5">
            <Wallet size={30} className="shrink-0 text-[#078C55]" />
            <div>
              <h2 className="text-xl font-bold text-[#064477]">
                Everyday affordability matters
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                A financial arrangement should be considered alongside
                food, transport, education, utilities and savings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#078C55] py-16">
        <div className="container-telos flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-black text-white">
              Let's understand your financial priorities.
            </h2>
            <p className="mt-3 text-white/80">
              Start a conversation with {brand.contact.contactPerson}.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-white px-7 py-4 font-bold text-[#078C55]"
          >
            Contact TELOS <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}