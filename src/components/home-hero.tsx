
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { brand } from "@/lib/brand";

const slides = [
  {
    eyebrow: "A fresh perspective. A renewed purpose.",
    title: "Your future deserves",
    accent: "a fresh start.",
    description:
      "Explore financial options that take your circumstances, priorities and future goals into consideration.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90",
    position: "center",
  },
  {
    eyebrow: "Your place. Your future.",
    title: "Make your dream home",
    accent: "possible.",
    description:
      "Take a considered approach to home finance, property ownership and the financial commitments that come with it.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90",
    position: "center",
  },
  {
    eyebrow: "Ambition deserves opportunity.",
    title: "Take your business",
    accent: "further.",
    description:
      "Explore funding options with a clear understanding of your business objectives, cash flow and financial requirements.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2400&q=90",
    position: "center",
  },
  {
    eyebrow: "Every step forward matters.",
    title: "One step closer to",
    accent: "financial freedom.",
    description:
      "Understand your financial commitments and explore practical ways to move towards your personal goals.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90",
    position: "center",
  },
];

const whatsappLink = `https://wa.me/27849603775?text=${encodeURIComponent(
  "Hello Happiness, I would like to enquire about TELOS financial services."
)}`;

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const next = () => setActive((current) => (current + 1) % slides.length);

  const previous = () =>
    setActive((current) => (current - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const slide = slides[active];

  return (
    <section
      aria-label="TELOS financial solutions"
      className="relative isolate flex min-h-[700px] items-center overflow-hidden bg-[#021f3a] text-white lg:min-h-[790px]"
    >
      {/* PHOTOGRAPHIC SLIDES */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.3 }}
        >
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${slide.image}")`,
              backgroundPosition: slide.position,
            }}
            initial={{ scale: 1.02 }}
            animate={{ scale: prefersReducedMotion ? 1 : 1.12 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 8,
              ease: "linear",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* CINEMATIC OVERLAYS */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#021f3a]/95 via-[#03335c]/75 to-[#021f3a]/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#021f3a]/75 via-transparent to-[#021f3a]/20" />

      {/* SUBTLE BRAND ACCENT */}
      <div className="pointer-events-none absolute right-[-150px] top-[-150px] -z-10 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute right-[-75px] top-[-75px] -z-10 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="container-telos relative z-10 w-full py-24 lg:py-28">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : 28,
              }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : -15,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8 }}
            >
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-telos-orange" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                  {slide.eyebrow}
                </span>
              </div>

              <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">
                {brand.tagline}
              </p>

              <h1 className="max-w-4xl text-5xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl xl:text-[88px]">
                {slide.title}
                <span className="mt-2 block text-telos-orange">
                  {slide.accent}
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
                {slide.description}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/services" className="btn btn-primary">
                  Explore Our Services
                  <ArrowRight size={18} />
                </Link>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  <MessageCircle size={18} />
                  Talk to Happiness
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* BRAND COMMITMENT */}
          <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/20 pt-7">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                Our commitment
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                Respect. Clarity. Purpose.
              </p>
            </div>

            <div className="hidden h-10 w-px bg-white/20 sm:block" />

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                Our approach
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                A client-first conversation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDER CONTROLS */}
      <div className="absolute bottom-8 right-5 z-20 flex items-center gap-3 sm:right-10 lg:bottom-12 lg:right-16">
        <span className="mr-3 text-xs font-bold tracking-widest text-white/70">
          0{active + 1}
          <span className="mx-2 text-white/30">/</span>
          0{slides.length}
        </span>

        <button
          type="button"
          onClick={previous}
          aria-label="Previous slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-telos-navy"
        >
          <ArrowLeft size={19} />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-telos-navy"
        >
          <ArrowRight size={19} />
        </button>
      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-10 left-5 z-20 flex gap-2 sm:left-10 lg:bottom-14 lg:left-16">
        {slides.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-current={active === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              active === index
                ? "w-10 bg-telos-orange"
                : "w-5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
