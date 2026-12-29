
import Link from "next/link";
import Image from "next/image";

const services = [
  { label: "Vehicle Finance", href: "/services/vehicle-finance" },
  { label: "Home Finance", href: "/services/home-finance" },
  { label: "Business Funding", href: "/services/business-funding" },
  { label: "Debt Consolidation", href: "/services/debt-consolidation" },
  { label: "Credit Record Queries", href: "/services/credit-record-queries" },
  { label: "Home Loan Settlements", href: "/services/home-loan-settlements" },
];

const explore = [
  { label: "About TELOS", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Contact Us", href: "/contact" },
  { label: "Important Information", href: "/important-information" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
<Link
  href="/"
  aria-label="TELOS Finance and Consolidation home"
  className="inline-flex shrink-0 items-center rounded-lg bg-white p-3 transition-opacity duration-300 hover:opacity-90"
>
  <Image
    src="/images/telos-logo.png"
    alt="TELOS Finance & Consolidation"
    width={200}
    height={140}
    className="h-[90px] w-auto object-contain"
  />
</Link>
            <p className="site-footer__tagline">
              Restoring your God-given purpose.
            </p>

            <p className="site-footer__description">
              We finance and settle for you. Helping South Africans work
              towards financial stability, debt relief and home ownership
              through informed financial solutions.
            </p>

            <a
              href="https://wa.me/27849603775"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__whatsapp"
            >
              Chat to Happiness <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="site-footer__column">
            <h3>Explore</h3>
            <ul>
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__column">
            <h3>Our Services</h3>
            <ul>
              {services.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__column site-footer__contact">
            <h3>Get in Touch</h3>
            <p>
              <span>Telephone</span>
              <a href="tel:0739535702">073 953 5702</a>
            </p>
            <p>
              <span>WhatsApp</span>
              <a href="https://wa.me/27849603775">
                084 960 3775
              </a>
            </p>
            <p>
              <span>Email</span>
              <a href="mailto:info@telosfinanceconsolidation.co.za">
                info@telosfinanceconsolidation.co.za
              </a>
            </p>
            <p>
              <span>Address</span>
              2 Wright-Boag Road, Village Deep, Johannesburg
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
         
  <p>
    © 2026 Telos Finance and Consolidation
    (Pty) Ltd. All rights reserved.
  </p>
          <Link href="/important-information">
            Important Information &amp; Disclosures
          </Link>
        </div>
      </div>
    </footer>
  );
}
