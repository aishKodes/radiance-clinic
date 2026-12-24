import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const sources = [
  [
    "American Academy of Dermatology · Results",
    "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-overview",
  ],
  [
    "Side effects",
    "https://www.aad.org/public/cosmetic/wrinkles/botulinum-toxin-faqs",
  ],
  [
    "Mayo Clinic · Preparation and risks",
    "https://www.mayoclinic.org/tests-procedures/botox/about/pac-20384658",
  ],
];

export function BotoxVisitGuide() {
  return (
    <section
      aria-labelledby="botox-cost"
      className="border-b border-[var(--ink)]/10 bg-white px-5 py-12 sm:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--bronze)]">
            Before you decide
          </p>
          <h2
            id="botox-cost"
            className="mt-4 scroll-mt-32 font-serif text-4xl leading-tight sm:text-5xl"
          >
            What affects the cost of Botox in Bhubaneswar?
          </h2>
          <p className="mt-5 leading-8 text-[var(--ink)]/80">
            A price per unit tells you only part of the cost. A plan for frown
            lines alone can differ from one that also covers the forehead or the
            outer corners of the eyes. The doctor needs to see how your face
            moves before recommending an amount.
          </p>
          <h3 className="mt-7 font-bold">Ask for an itemised estimate</h3>
          <ul className="mt-2 divide-y divide-[var(--ink)]/10 text-sm leading-6">
            {[
              "What is the consultation fee if I decide against treatment?",
              "Which product, areas and number of units does the quote cover?",
              "What is the total including taxes? Is a review visit included?",
            ].map((line, i) => (
              <li key={line} className="flex gap-4 py-3">
                <span
                  aria-hidden="true"
                  className="font-bold text-[var(--bronze)]"
                >
                  0{i + 1}
                </span>
                {line}
              </li>
            ))}
          </ul>
          <Link
            href="/locations#plan-visit"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-[var(--aqua)] underline underline-offset-4"
          >
            Plan a visit from elsewhere in Odisha{" "}
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div
          id="botox-safety"
          className="scroll-mt-32 rounded-3xl bg-[var(--ivory)] p-6 sm:p-9"
        >
          <h2 className="font-serif text-3xl leading-tight">
            Timing, side effects and follow-up
          </h2>
          <dl className="mt-5 space-y-5 text-sm leading-7 text-[var(--ink)]/80">
            <div>
              <dt className="font-bold text-[var(--ink)]">
                When might I see a change?
              </dt>
              <dd>
                The effect is temporary and varies by treatment area. If you
                have a wedding or other event coming up, share the date. Ask
                when to expect a change, how long it may last and when the
                doctor would like to review it.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[var(--ink)]">
                What should I discuss with the doctor?
              </dt>
              <dd>
                Have your medicine list and details of previous treatments
                handy. Ask which side effects to expect, which symptoms require
                urgent attention and whom to contact once you return home.
              </dd>
            </div>
          </dl>
          <p className="mt-5 border-t border-[var(--ink)]/15 pt-5 text-xs font-semibold leading-5">
            Independent patient resources
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-[var(--aqua)]">
            {sources.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="underline underline-offset-4"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
