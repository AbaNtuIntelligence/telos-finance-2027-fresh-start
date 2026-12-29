import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  FileText,
  Wallet,
  CarFront,
  House,
  BriefcaseBusiness,
  Building2,
  FileCheck,
  GraduationCap,
  HeartPulse,
  Landmark,
  Zap,
  HousePlus,
  Handshake,
  type LucideIcon,
} from "lucide-react";

import { brand } from "@/lib/brand";

/*
  Each service has its own visual subject.
  These images are editorial backgrounds, not an automatic slideshow.
*/

const serviceVisuals: Record<
  string,
  { image: string; eyebrow: string; headline: string }
> = {
  "vehicle-finance": {
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Mobility and affordability",
    headline: "Make your next vehicle decision with clarity.",
  },
  "home-finance": {
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "A place to call home",
    headline: "Take a considered step towards home ownership.",
  },
  "business-funding": {
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Business and enterprise",
    headline: "Give your business funding requirements a clearer structure.",
  },
  "building-materials": {
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Building and construction",
    headline: "Plan your building-material requirements with purpose.",
  },
  "credit-record-queries": {
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Credit information",
    headline: "Understand the information reflected on your credit record.",
  },
  "debt-consolidation": {
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Financial organisation",
    headline: "Bring your financial commitments into clearer view.",
  },
  "school-fee-settlements": {
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Education and family priorities",
    headline: "Give education-related financial commitments attention.",
  },
  "medical-bills": {
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Healthcare obligations",
    headline: "Bring clarity to outstanding medical accounts.",
  },
  "municipal-accounts": {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Property and municipal obligations",
    headline: "Understand the municipal account that needs attention.",
  },
  "utilities-arrears": {
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Essential household services",
    headline: "Address water and electricity arrears with a clear plan.",
  },
  "home-loan-settlements": {
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Home-loan obligations",
    headline: "Understand your outstanding home-loan commitment.",
  },
  "informal-debt-support": {
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2200&q=85",
    eyebrow: "Personal financial obligations",
    headline: "Bring a clearer understanding to informal borrowing.",
  },
};

const serviceIcons: Record<string, LucideIcon> = {
  car: CarFront,
  house: House,
  briefcase: BriefcaseBusiness,
  building: Building2,
  "file-check": FileCheck,
  wallet: Wallet,
  graduation: GraduationCap,
  heart: HeartPulse,
  landmark: Landmark,
  zap: Zap,
  "house-plus": HousePlus,
  handshake: Handshake,
};

type Service = (typeof brand.services)[number];

function getService(slug: string): Service | undefined {
  return brand.services.find((service) => service.id === slug);
}

function getWhatsAppLink(serviceTitle: string) {
  const number = brand.contact.whatsapp
    .replace(/\D/g, "")
    .replace(/^0/, "27");

  const message = `Hello ${brand.contact.contactPerson}, I would like to enquire about ${serviceTitle}. Please assist me with the next steps.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function generateStaticParams() {
  return brand.services.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `${service.title} | TELOS Finance and Consolidation`,
      description: service.description,
      type: "website",
    },
  };
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default function IndividualServicePage(props: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F9FC] px-6 py-24">
          <div className="mx-auto max-w-7xl animate-pulse">
            <div className="mb-6 h-4 w-32 rounded bg-slate-200" />
            <div className="mb-6 h-12 max-w-xl rounded bg-slate-200" />
            <div className="h-5 max-w-2xl rounded bg-slate-200" />
          </div>
        </main>
      }
    >
      <IndividualServiceContent {...props} />
    </Suspense>
  );
}

async function IndividualServiceContent({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const visual = serviceVisuals[service.id];
  const Icon = serviceIcons[service.icon] ?? FileCheck;
  const whatsappLink = getWhatsAppLink(service.title);

  return (
    <main className="min-h-screen bg-white">
      {/* SERVICE HERO */}
      <section className="relative isolate flex min-h-[570px] items-center overflow-hidden bg-[#021F3A] md:min-h-[650px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url("${visual.image}")` }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#021F3A] via-[#021F3A]/90 to-[#021F3A]/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#021F3A]/70 via-transparent to-[#021F3A]/10" />

        <div className="container-telos w-full py-24 md:py-32">
          <Link
            href="/services"
            className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            All TELOS services
          </Link>

          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#F7941D] md:text-sm">
              {visual.eyebrow}
            </p>

            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center border border-white/25 bg-white/10 text-white">
                <Icon size={25} />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
                TELOS Service {service.number}
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl md:text-7xl">
              {visual.headline}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              {service.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#078C55] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#056D43]"
              >
                <MessageCircle size={19} />
                Enquire about this service
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#service-details"
                className="inline-flex items-center gap-2 border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#021F3A]"
              >
                Explore service details
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="service-details" className="scroll-mt-8 bg-white py-20 md:py-28">
        <div className="container-telos grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Understanding your needs
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight text-[#064477] md:text-5xl">
              Every financial situation deserves a considered approach.
            </h2>

            <div className="mt-8 h-1 w-16 bg-[#F7941D]" />
          </div>

          <div>
            <p className="text-lg leading-9 text-slate-600">
              {service.detail}
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <div className="border-l-2 border-[#078C55] pl-5">
                <ShieldCheck className="mb-3 text-[#078C55]" size={25} />
                <h3 className="font-bold text-[#064477]">Respect</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Your circumstances are approached without judgement.
                </p>
              </div>

              <div className="border-l-2 border-[#F7941D] pl-5">
                <FileText className="mb-3 text-[#F7941D]" size={25} />
                <h3 className="font-bold text-[#064477]">Clarity</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Understand the information, costs and considerations involved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TELOS CAN ASSIST */}
      <section className="bg-[#F7F9FC] py-20 md:py-24">
        <div className="container-telos">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Our role
            </p>
            <h2 className="mt-4 text-3xl font-black text-[#064477] md:text-4xl">
              How TELOS can assist
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              We help organise the relevant information and explore the
              considerations that may apply to your enquiry.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {service.assistance.map((item, index) => (
              <div key={item} className="flex gap-5 border-b border-slate-200 pb-7">
                <span className="text-sm font-bold tabular-nums text-[#078C55]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="leading-7 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREPARATION CHECKLIST */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-telos grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Before making an enquiry
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-[#064477] md:text-5xl">
              Information to prepare.
            </h2>
            <p className="mt-6 leading-8 text-slate-500">
              Having the relevant documents available can help make your
              initial discussion more productive. You do not need to assume
              that every item will apply to your circumstances.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#078C55] hover:text-[#056D43]"
            >
              Ask Happiness about your documents
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="border border-slate-200 bg-[#F7F9FC] p-7 md:p-10">
            <h3 className="mb-7 flex items-center gap-3 text-xl font-bold text-[#064477]">
              <FileText className="text-[#078C55]" size={23} />
              Your preparation checklist
            </h3>

            <ul className="grid gap-4 sm:grid-cols-2">
              {service.prepare.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#078C55]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* IMPORTANT CONSIDERATIONS */}
      <section className="bg-[#FFF8EF] py-20 md:py-24">
        <div className="container-telos">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B66A0A]">
              Please consider
            </p>
            <h2 className="mt-4 text-3xl font-black text-[#064477] md:text-4xl">
              Important considerations
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Before entering into any financial arrangement, understand the
              terms, costs, eligibility requirements and effect on your budget.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {service.considerations.map((item) => (
              <div
                key={item}
                className="flex gap-4 border border-orange-100 bg-white p-6"
              >
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F7941D]" />
                <p className="text-sm leading-7 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL ENQUIRY */}
      <section className="bg-[#021F3A] py-20 md:py-24">
        <div className="container-telos flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F7941D]">
              Start a conversation
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-white md:text-5xl">
              Let's discuss your {service.title.toLowerCase()} enquiry.
            </h2>
            <p className="mt-5 leading-7 text-white/65">
              Speak to Happiness about your circumstances and the information
              you may need to prepare.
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

      {/* RETURN TO DIRECTORY */}
      <div className="border-t border-slate-100 bg-white py-8">
        <div className="container-telos">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#064477] hover:text-[#078C55]"
          >
            <ArrowLeft size={16} />
            Return to all TELOS services
          </Link>
        </div>
      </div>
    </main>
  );
}