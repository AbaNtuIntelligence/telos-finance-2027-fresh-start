
"use client";

import { useEffect, useState } from "react";
import ServiceFlipCard from "@/components/service-flip-card";
import { ArrowUpRight } from "lucide-react";


const slides = [
  {
    eyebrow: "HOME FINANCE",
    title: "A place to call home. A future to build.",
    description:
      "Explore home finance options and take informed steps towards the home you and your family aspire to own.",
    image: "/images/hero/home-finance.webp",
    primary: "Explore home finance",
    href: "/services/home-finance",
  },
  {
    eyebrow: "VEHICLE FINANCE",
    title: "Move forward with confidence.",
    description:
      "Explore vehicle finance possibilities while considering the deposit, instalments and long-term affordability.",
    image: "/images/hero/vehicle-finance.webp",
    primary: "Explore vehicle finance",
    href: "/services/vehicle-finance",
  },
  {
    eyebrow: "DEBT CONSOLIDATION",
    title: "Bring your financial commitments into focus.",
    description:
      "Explore whether consolidating eligible debts could help organise repayments and make your financial position easier to manage.",
    image: "/images/hero/debt-consolidation.webp",
    primary: "Explore debt consolidation",
    href: "/services/debt-consolidation",
  },
  {
    eyebrow: "WATER & ELECTRICITY",
    title: "Take a considered approach to outstanding accounts.",
    description:
      "Explore possible solutions for outstanding water, electricity and municipal account commitments.",
    image: "/images/hero/water-electricity.webp",
    primary: "Explore account assistance",
    href: "/services/municipal-accounts",
  },
];


const services = [
  {
    number: "01",
    title: "Vehicle Finance",
    description:
      "Explore finance options for purchasing a vehicle, with attention to affordability and repayment commitments.",
    href: "/services/vehicle-finance",
  },
  {
    number: "02",
    title: "Home Finance",
    description:
      "Take informed steps towards buying a home and understanding the requirements involved.",
    href: "/services/home-finance",
  },
  {
    number: "03",
    title: "Business Funding",
    description:
      "Explore funding possibilities for business needs, development and growth opportunities.",
    href: "/services/business-funding",
  },
  {
    number: "04",
    title: "Debt Consolidation",
    description:
      "Consider whether combining eligible debts into one repayment arrangement may suit your circumstances.",
    href: "/services/debt-consolidation",
  },
  {
    number: "05",
    title: "Credit Record Queries",
    description:
      "Get guidance on understanding credit record queries and the appropriate channels for resolving them.",
    href: "/services/credit-record-queries",
  },
  {
    number: "06",
    title: "Home Loan Settlements",
    description:
      "Explore options relating to outstanding home loan obligations and settlement requirements.",
    href: "/services/home-loan-settlements",
  },
];

const values = [
  {
    number: "01",
    title: "Respect",
    description:
      "Every conversation starts with listening. We treat your circumstances with dignity and without judgement.",
  },
  {
    number: "02",
    title: "Clarity",
    description:
      "We help you understand the options, costs, requirements and important questions before you decide.",
  },
  {
    number: "03",
    title: "Purpose",
    description:
      "Your goals matter. We keep your priorities and everyday financial responsibilities at the centre of the conversation.",
  },
];

const journey = [
  {
    number: "01",
    title: "Start a conversation",
    description:
      "Tell us about your circumstances, your priorities and what you would like to achieve.",
  },
  {
    number: "02",
    title: "Understand your position",
    description:
      "We discuss the information and documents relevant to your enquiry and identify questions that need answers.",
  },
  {
    number: "03",
    title: "Explore your options",
    description:
      "We help you consider available possibilities, requirements, costs and affordability.",
  },
  {
    number: "04",
    title: "Make an informed decision",
    description:
      "You decide how to proceed after reviewing the relevant terms and understanding your commitments.",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <div className="home-page">
      {/* CINEMATIC HERO */}
      <section className="home-hero" aria-label="Welcome to TELOS">
        {slides.map((item, index) => (
          <div
            key={item.title}
            className={`home-hero-image ${index === activeSlide ? "is-active" : ""}`}
            style={{ backgroundImage: `url("${item.image}")` }}
            aria-hidden="true"
          />
        ))}

        <div className="home-hero-overlay" />

        <div className="home-container home-hero-content">
          <div className="home-hero-copy" key={slide.title}>
            <span className="home-eyebrow home-eyebrow-light">
              {slide.eyebrow}
            </span>

            <h1>{slide.title}</h1>

            <p>{slide.description}</p>

            <div className="home-hero-actions">
              <a className="home-button home-button-orange" href={slide.href}>
                {slide.primary}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a
                className="home-button home-button-outline"
                href="/contact"
              >
                Talk to Happiness
              </a>
            </div>
          </div>

          <div className="home-hero-bottom">
            <span>Restoring your God-given purpose.</span>

            <div className="home-slider-controls" aria-label="Hero slides">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`home-slider-dot ${index === activeSlide ? "is-active" : ""}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                />
              ))}
              <span className="home-slide-count">
                0{activeSlide + 1} / 0{slides.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="home-section home-intro">
        <div className="home-container home-intro-grid">
          <div>
            <span className="home-eyebrow">WELCOME TO TELOS</span>
            <h2>
              Financial solutions with
              <span> purpose and perspective.</span>
            </h2>
          </div>

          <div className="home-intro-copy">
            <p>
              TELOS Finance and Consolidation works with individuals,
              families and business owners who want to understand their
              financial options and take considered steps towards their goals.
            </p>
            <p>
              Whether you are planning a major purchase, managing existing
              commitments or exploring debt consolidation, we believe the
              conversation should begin with respect, clarity and purpose.
            </p>
            <a className="home-text-link" href="/about">
              Discover TELOS <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="home-vision">
        <div className="home-container home-vision-grid">
          <div>
            <span className="home-eyebrow home-eyebrow-light">
              OUR VISION
            </span>
            <h2>A future with more room to live, build and save.</h2>
          </div>

          <div>
            <p>
              We envision a South Africa where people can work towards
              financial stability, own a home of their choice and have
              something left to save.
            </p>
            <a className="home-button home-button-outline" href="/our-approach">
              Our approach <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="home-section home-services">
        <div className="home-container">
          <div className="home-section-heading">
            <div>
              <span className="home-eyebrow">WHAT WE DO</span>
              <h2>Explore our services.</h2>
              <p>
                A range of financial services to help you consider your next
                step with greater clarity.
              </p>
            </div>

            <a className="home-text-link" href="/services">
              View all services <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="home-service-grid home-flip-service-grid">
            {services.map((service, index) => (
              <ServiceFlipCard
                key={service.number}
                index={index}
                service={{
                  number: service.number,
                  title: service.title,
                  description: service.description,
                  href: service.href,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="home-section home-values">
        <div className="home-container">
          <div className="home-section-heading home-section-heading-centered">
            <div>
              <span className="home-eyebrow">WHAT GUIDES US</span>
              <h2>Our values are our foundation.</h2>
              <p>
                The way we work matters as much as the financial conversation
                itself.
              </p>
            </div>
          </div>

          <div className="home-values-grid">
            {values.map((value) => (
              <article className="home-value" key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT JOURNEY */}
      <section className="home-section home-journey">
        <div className="home-container">
          <div className="home-journey-intro">
            <span className="home-eyebrow">THE TELOS EXPERIENCE</span>
            <h2>A considered journey, one step at a time.</h2>
            <p>
              We believe people should understand what they are considering
              before making important financial decisions.
            </p>
          </div>

          <div className="home-journey-grid">
            {journey.map((step) => (
              <article className="home-journey-step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESPONSIBLE FINANCE */}
      <section className="home-disclosure">
        <div className="home-container home-disclosure-inner">
          <div>
            <span className="home-eyebrow home-eyebrow-light">
              INFORMED DECISIONS MATTER
            </span>
            <h2>Understand the commitment before you make it.</h2>
          </div>

          <div>
            <p>
              Financial solutions depend on eligibility, affordability,
              applicable terms and the circumstances of each individual.
              Consolidating debt or extending a repayment period may increase
              the total amount repayable. No credit approval or particular
              outcome is guaranteed.
            </p>
            <a className="home-button home-button-outline" href="/important-information">
              Read important information <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-final-cta">
        <div className="home-container">
          <span className="home-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Let's talk about your financial goals.</h2>
          <p>
            Start a conversation with TELOS. We are ready to listen and help
            you explore your options.
          </p>

          <div className="home-hero-actions">
            <a className="home-button home-button-orange" href="/contact">
              Contact TELOS <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="home-button home-button-green"
              href="https://wa.me/27849603775"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Happiness
            </a>
          </div>

          <div className="home-contact-line">
            <a href="tel:0739535702">073 953 5702</a>
            { "\u00B7" }
            <a href="mailto:info@telosfinanceconsolidation.co.za">
              info@telosfinanceconsolidation.co.za
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}


