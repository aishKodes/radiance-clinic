import Link from "next/link";

const quoteQuestions = [
  [
    "Scope of the estimate",
    "Which areas and procedure stages are included? Is this an estimate or a fixed quote?",
  ],
  [
    "Clinic charges",
    "Is the quote for the full procedure or per graft? Which tests, medicines and other items are billed separately?",
  ],
  [
    "Changes to the plan",
    "What changes in the bill if the plan or the number of grafts changes? What are the deposit and rescheduling terms?",
  ],
  [
    "Aftercare and travel",
    "Which review visits are included, and when will I need to return to Nayapalli? Who should I contact with a concern after I travel home?",
  ],
];

export function HairEstimateChecklist() {
  return (
    <section
      aria-labelledby="written-estimate-checklist"
      className="mt-12 border-y border-[var(--ink)]/12 py-7 sm:py-9"
    >
      <h2
        id="written-estimate-checklist"
        className="scroll-mt-28 font-serif text-3xl leading-tight text-[var(--ink)] sm:text-4xl"
      >
        Written hair transplant estimate checklist
      </h2>
      <p className="mt-3 text-sm leading-7 text-[var(--ink)]/75">
        Ask for the same details from each clinic before comparing totals. Keep
        the procedure estimate separate from expenses you will pay yourself,
        such as travel, accommodation and time away from work.
      </p>
      <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {quoteQuestions.map(([label, question]) => (
          <div key={label} className="border-t border-[var(--ink)]/12 pt-3">
            <dt className="font-bold text-[var(--ink)]">{label}</dt>
            <dd className="mt-1 text-sm leading-6 text-[var(--ink)]/75">
              {question}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-[var(--aqua)]">
        <Link
          className="underline underline-offset-4"
          href="/hair-transplant-bhubaneswar"
        >
          Arrange a hair transplant assessment in Bhubaneswar
        </Link>
        <Link
          className="underline underline-offset-4"
          href="/knowledge/hair-transplant-consultation-checklist"
        >
          Full consultation checklist
        </Link>
      </p>
    </section>
  );
}
