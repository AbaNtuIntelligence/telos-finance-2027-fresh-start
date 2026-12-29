"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  RotateCw,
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
} from "lucide-react";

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

interface Service {
  id?: string;
  href?: string;
  number: string;
  title: string;
  description: string;
}

interface Props {
  service: Service;
  index: number;
}

export default function ServiceFlipCard({ service, index }: Props) {
  const [flipped, setFlipped] = useState(false);
  const Icon = serviceIcons[index % serviceIcons.length];
  const serviceHref = service.href ?? (service.id ? `/services/${service.id}` : "/services");

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia("(hover: none)").matches &&
      !(event.target as HTMLElement).closest("a, button")
    ) {
      setFlipped((current) => !current);
    }
  };

  return (
    <article
      className={`service-flip-card ${flipped ? "is-flipped" : ""}`}
      onClick={handleCardClick}
    >
      <div className="service-flip-inner">

        {/* FRONT FACE */}
        <div className="service-flip-face service-flip-front flex flex-col border border-slate-200 bg-white p-7">
          <div className="flex items-start justify-between">
            <span className="flex h-14 w-14 items-center justify-center bg-[#EAF5EF] text-[#078C55]">
              <Icon size={27} />
            </span>

            <span className="text-sm font-bold tracking-widest text-slate-300">
              {service.number}
            </span>
          </div>

          <h3 className="mt-8 text-xl font-bold text-[#064477]">
            {service.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
            {service.description}
          </p>

          <button
            type="button"
            onClick={() => setFlipped(true)}
            className="mt-6 flex items-center justify-between text-sm font-bold text-[#078C55]"
            aria-label={`Discover more about ${service.title}`}
          >
            Discover more
            <RotateCw size={19} className="text-[#F47A20]" />
          </button>
        </div>

        {/* BACK FACE */}
        <div className="service-flip-face service-flip-back flex flex-col justify-between bg-[#064477] p-7 text-white">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F47A20]">
              TELOS Finance & Consolidation
            </span>

            <div className="mt-6 flex h-12 w-12 items-center justify-center bg-[#078C55] text-white">
              <Icon size={25} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              {service.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/80">
              {service.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <Link
              href={serviceHref}
              className="inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#F47A20]"
            >
              Explore service
              <ArrowUpRight size={18} />
            </Link>

            <button
              type="button"
              onClick={() => setFlipped(false)}
              aria-label="Return to front of card"
              className="rounded-full border border-white/30 p-2 transition hover:bg-white/10"
            >
              <RotateCw size={17} />
            </button>
          </div>
        </div>

      </div>
    </article>
  );
}



