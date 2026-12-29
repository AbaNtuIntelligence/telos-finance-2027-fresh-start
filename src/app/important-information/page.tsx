import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ShieldCheck,
  FileCheck,
  Wallet,
  Scale,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Important Information",
  description:
    "Important information about affordability, finance approval, debt consolidation, settlement arrangements and credit-record disputes.",
};

const sections = [
  {
    title: "Finance approval and eligibility",
    icon: FileCheck,
    paragraphs: [
      "Finance applications are subject to the relevant provider's eligibility criteria, affordability assessment, credit assessment and approval processes.",
      "Submitting an enquiry or providing supporting documents does not mean that finance will be approved. Approval decisions and final terms rest with the relevant provider.",
    ],
  },
  {
    title: "Affordability and repayment commitments",
    icon: Wallet,
    paragraphs: [
      "Any proposed repayment should be considered against actual income, existing commitments and essential living expenses.",
      "A monthly instalment that appears manageable in isolation may still place pressure on a household budget when transport, food, education, utilities, insurance and other costs are included.",
    ],
  },
  {
    title: "Debt consolidation and total cost",
    icon: Scale,
    paragraphs: [
      "Consolidating multiple debts may simplify repayments, but it does not automatically reduce the total amount owed.",
      "A longer repayment period, interest charges, initiation fees, service fees and other costs may result in a higher total amount payable. Compare the existing obligations with the proposed arrangement before making a decision.",
    ],
  },
  {
    title: "Debt settlements and creditor decisions",
    icon: ShieldCheck,
    paragraphs: [
      "Settlement amounts and payment arrangements are determined by the relevant creditor or institution. A settlement enquiry does not guarantee that a creditor will accept a reduced amount.",
      "Obtain written confirmation of any accepted settlement, payment arrangement, settlement amount, payment deadline and the effect on the account before making payment.",
    ],
  },
  {
    title: "Credit-record disputes",
    icon: FileCheck,
    paragraphs: [
      "A credit-record dispute should relate to information believed to be inaccurate, incomplete or incorrectly reflected.",
      "The relevant credit bureau or account provider must investigate the dispute in accordance with applicable requirements. Accurate and valid credit information cannot simply be erased on request.",
      "Keep copies of your credit report, dispute reference, supporting documents and all correspondence relating to the matter.",
    ],
  },
  {
    title: "Existing debt review or administration",
    icon: AlertTriangle,
    paragraphs: [
      "If you are under debt review, administration or another formal debt arrangement, disclose this when making an enquiry.",
      "Do not assume that a new credit facility is available or that an existing legal or contractual arrangement can be changed without following the applicable process.",
    ],
  },
];

export default function ImportantInformationPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#021F3A] py-24 md:py-32">
        <div className="container-telos">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F7941D]">
            Transparency and responsible decisions
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-7xl">
            Important information before you proceed.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
            Financial decisions have consequences. Understand the
            requirements, costs, risks and responsibilities associated
            with any proposed finance, consolidation or settlement arrangement.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF8EF] py-10">
        <div className="container-telos flex items-start gap-5">
          <AlertTriangle className="mt-1 shrink-0 text-[#B66A0A]" size={27} />
          <div>
            <h2 className="font-bold text-[#064477]">
              Do not make a financial commitment you do not understand.
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Read the written terms, verify the amounts and ask questions
              about any costs or conditions that are unclear before proceeding.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-telos">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#078C55]">
              Before making a decision
            </p>
            <h2 className="mt-5 text-3xl font-black text-[#064477] md:text-5xl">
              What you should understand.
            </h2>
          </div>

          <div className="mt-12 space-y-5">
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.title}
                  className="grid gap-6 border border-slate-200 p-7 md:grid-cols-[220px_1fr] md:p-9"
                >
                  <div>
                    <Icon size={29} className="text-[#078C55]" />
                    <p className="mt-5 text-xs font-bold uppercase tracking-widest text-slate-400">
                      Information {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-[#064477]">
                      {section.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-8 text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20">
        <div className="container-telos max-w-4xl">
          <h2 className="text-2xl font-black text-[#064477] md:text-3xl">
            A note about TELOS services
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-8 text-slate-600">
            <p>
              The information on this website is provided to explain
              the types of enquiries TELOS can assist clients to organise
              and explore. It is not a guarantee of finance approval,
              creditor acceptance, a particular settlement outcome or
              the removal of credit information.
            </p>
            <p>
              The availability and nature of any service will depend on
              the client's circumstances and the requirements of the
              relevant provider or institution. Any applicable fees,
              charges and service terms should be explained and agreed
              before proceeding.
            </p>
            <p>
              Website information is general in nature and should not
              be treated as individual legal, tax or financial advice.
              Where necessary, seek advice from an appropriately qualified
              professional.
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 font-bold text-[#078C55] hover:text-[#056D43]"
          >
            Ask us a question <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}