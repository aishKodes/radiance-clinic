import { clinicHours } from "@/data/clinic-hours";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { BotoxVisitGuide } from "@/components/BotoxVisitGuide";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HairEvidence } from "@/components/HairEvidence";
import { HairIntakeWidget } from "@/components/HairIntakeWidget";
import { HairPlanningLibrary } from "@/components/HairPlanningLibrary";
import { MedicalReview } from "@/components/MedicalReview";
import { OpenBookingButton } from "@/components/OpenBookingButton";
import { PremiumButton } from "@/components/PremiumButton";
import type { LocalSeoPage } from "@/data/local-seo-pages";
import type { ClinicSettings } from "@/types/cms";
import { relationshipsFor } from "@/data/search-taxonomy";
import { ConversionLink } from "@/components/ConversionLink";
import { clinicGoogleMapsUrl, normalizedTel } from "@/lib/seo-config";
import { whatsappHref } from "@/lib/contact-links";
import { hairPageExperienceBySlug } from "@/data/hair-page-experience";
import { octoberArticleSupplements } from "@/data/october-articles.generated";
import { ArticleContent } from "@/components/ArticleContent";
import { recurringSkinGuidePath } from "@/data/approved-patient-guidance";

const earlyPlanningLinks: Record<string, { label: string; href: string }[]> = {
  "botox-treatment-bhubaneswar": [
    { label: "What to ask about injectable safety", href: "/doctor-answers/are-injectable-aesthetic-treatments-safe" },
    { label: "How long can non-surgical results last?", href: "/doctor-answers/how-long-nonsurgical-aesthetic-results-last" },
  ],
  "hair-transplant-bhubaneswar": [
    { label: "Compare hair transplant costs", href: "/knowledge/hair-transplant-cost-factors#written-estimate-checklist" },
    { label: "See original before-and-after comparisons", href: "/results#hair-transplant-results" },
    { label: "Prepare for a transplant consultation", href: "/knowledge/hair-transplant-consultation-checklist" },
    { label: "Plan your visit from outside Bhubaneswar", href: "/locations#nearby-towns" },
  ],
  "hair-loss-clinic-bhubaneswar": [
    { label: "What happens at a hair loss assessment?", href: "/knowledge/hair-loss-causes-and-assessment" },
    { label: "Compare PRP and GFC for hair loss", href: "/knowledge/prp-gfc-hair-restoration-guide" },
  ],
  "non-surgical-hair-replacement-bhubaneswar": [
    { label: "Compare a hair patch, wig and transplant", href: "/knowledge/hair-transplant-vs-hair-patch-vs-hair-wig" },
  ],
  "skin-clinic-bhubaneswar": [
    { label: "When to get recurring dry, itchy skin checked", href: recurringSkinGuidePath },
  ],
};

export function LocalSeoLandingPage({
  page,
  clinic,
}: {
  page: LocalSeoPage;
  clinic: ClinicSettings;
}) {
  const hairLoss = page.slug === "hair-loss-clinic-bhubaneswar";
  const botox = page.slug === "botox-treatment-bhubaneswar";
  const hairExperience = hairPageExperienceBySlug[page.slug];
  const planningLinks = earlyPlanningLinks[page.slug];
  const doctorContribution = octoberArticleSupplements[page.slug];
  const relationships = relationshipsFor(`/${page.slug}`);
  const contextualLinks = [
    ...page.relatedLinks,
    ...(relationships
      ? [
          {
            href: relationships.hub,
            label: "Treatment category overview",
            description: "Compare relevant treatment pathways and concerns.",
          },
          ...relationships.articles.map((href) => ({
            href,
            label: "Related patient guide",
            description: "Read practical guidance before choosing a treatment.",
          })),
          {
            href: relationships.results,
            label: "Relevant treatment results",
            description:
              "Review consent-confirmed comparisons and realistic context.",
          },
          {
            href: "/locations",
            label: "Visiting from elsewhere in Odisha",
            description:
              "Plan a visit to the verified Nayapalli, Bhubaneswar clinic.",
          },
        ]
      : []),
  ].filter(
    (item, index, items) =>
      items.findIndex((candidate) => candidate.href === item.href) === index,
  );

  return (
    <>
      <section className="relative flex min-h-[min(39rem,78svh)] items-end overflow-hidden bg-[var(--ink)] px-5 pb-10 pt-28 text-white sm:px-8 sm:pb-20 sm:pt-36 lg:min-h-[46rem] lg:pb-24">
        <Image
          src={page.image}
          alt={page.imageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,16,22,0.94)_0%,rgba(15,16,22,0.76)_48%,rgba(15,16,22,0.26)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,22,0.16),rgba(15,16,22,0.68))]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <Breadcrumbs inverse items={[{ name: "Home", path: "/" }, { name: page.title, path: `/${page.slug}` }]} />
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--champagne)] sm:tracking-[0.3em]">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 max-w-5xl font-serif text-4xl leading-tight tracking-normal sm:text-6xl lg:text-7xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/78 sm:text-lg">
            {page.heroDescription}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <OpenBookingButton
              source="cta"
              topic={hairExperience?.leadTopic || page.serviceName}
              className="bg-white bg-none text-[var(--ink)] hover:bg-white"
            >
              {hairExperience
                ? "Book Hair & Scalp Assessment"
                : "Check availability"}
            </OpenBookingButton>
            <ConversionLink
              href={whatsappHref(
                clinic.whatsapp,
                `/${page.slug}`,
                hairExperience?.leadTopic || page.serviceName,
              )}
              eventName={
                hairExperience ? "hair_whatsapp_click" : "whatsapp_click"
              }
              topic={hairExperience?.leadTopic || page.serviceName}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/28 bg-white/10 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-white transition hover:bg-white/18"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp for fees
            </ConversionLink>
          </div>
          <nav aria-label="Plan your consultation" className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-white underline underline-offset-4">
            {botox && <a className="inline-flex min-h-11 items-center" href="#botox-cost">Cost factors</a>}
            {botox && <a className="inline-flex min-h-11 items-center" href="#botox-safety">Results &amp; safety</a>}
            {hairExperience && <Link className="inline-flex min-h-11 items-center" href="/hair-loss-treatment-odisha">First visit from Odisha · ଓଡ଼ିଆ</Link>}
            <Link className="inline-flex min-h-11 items-center" href="/locations#plan-visit">{hairExperience ? "Travel directions and fees" : "Travelling to Bhubaneswar?"}</Link>
          </nav>
        </div>
      </section>
      {botox && <BotoxVisitGuide />}
      {hairLoss && <HairIntakeWidget currentPath={`/${page.slug}`} />}

      <section className="bg-[var(--ivory)] px-5 py-12 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--aqua)]">
              Consultation first
            </p>
            <h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              {page.introductionTitle}
            </h2>
            <div className="mt-7 max-w-3xl space-y-5 text-base leading-8 text-[var(--ink)]/68">
              {page.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {hairLoss && (
              <div className="mt-7 space-y-4 text-base leading-7">
                <h3 className="font-serif text-3xl">How much does hair fall treatment cost?</h3>
                <p>Start with the fee for a scalp assessment. Ask which tests or medicines would cost extra. If PRP, GFC or mesotherapy comes up, ask for the price per session, the likely number of visits and the cost of a review.</p>
                <p>Travelling from outside Bhubaneswar? Include return journeys in your budget. Ask the doctor which visits need to be in person before you commit to a course of treatment.</p>
                <PremiumButton href={whatsappHref(clinic.whatsapp, "/hair-loss-clinic-bhubaneswar", "a first hair loss assessment and the cost of follow-up visits")} topic="Hair assessment fees" icon={MessageCircle}>Ask for a fee breakdown</PremiumButton>
                <p className="text-sm"><a href="https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat" className="font-semibold text-[var(--aqua)] underline underline-offset-4">American Academy of Dermatology guide to hair loss assessment</a></p>
              </div>
            )}
            {planningLinks ? (
              <ul className="mt-7 grid gap-3 border-t border-[var(--ink)]/12 pt-5">
                {planningLinks.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex items-start gap-2 text-sm font-bold text-[var(--aqua)] underline underline-offset-4">
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <aside className="self-start border-l-2 border-[var(--bronze)]/45 pl-6 lg:mt-8 lg:pl-8">
            <Stethoscope className="h-7 w-7 text-[var(--bronze)]" />
            <h2 className="mt-6 font-serif text-3xl text-[var(--ink)]">
              Care at Radiance Clinics
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--ink)]/64">
              Consultations are led by Dr. Satyarth Prakash at Radiance Clinics
              in Bhubaneswar. Recommendations are based on examination,
              suitability and realistic expectations.
            </p>
            <p className="mt-5 flex gap-3 text-sm leading-7 text-[var(--ink)]/64">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--aqua)]" />
              {clinic.address}
            </p>
            <p className="mt-4 text-sm font-semibold leading-6">{clinicHours}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-[var(--aqua)] underline underline-offset-4">
              <a href={clinicGoogleMapsUrl} target="_blank" rel="noreferrer">View clinic on Maps</a>
              <ConversionLink eventName="call_click" href={`tel:${normalizedTel(clinic.phone)}`} topic={hairExperience?.leadTopic || page.serviceName}>
                Call {clinic.phone}
              </ConversionLink>
            </div>
          </aside>
          <MedicalReview
            authorName="Radiance Editorial Team"
            authorType={page.authorType}
            reviewedAt={page.reviewedAt}
            compact
            className="lg:col-start-2"
          />
        </div>
      </section>

      <section className="bg-[var(--ink)] px-5 py-16 text-[var(--ivory)] sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--champagne)]">
                Clinical assessment
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                {page.assessmentTitle}
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/64">
                {page.assessmentDescription}
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {page.assessmentPoints.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 border-b border-white/12 py-4 text-sm leading-7 text-white/76"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--champagne)]" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[var(--mist)] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--bronze)]">
              Doctor-led approach
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              {page.approachTitle}
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--ink)]/66">
              {page.approachDescription}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.approachPoints.map((point, index) => (
              <div key={point} className="border-t border-[var(--ink)]/16 pt-5">
                <span className="font-mono text-xs font-bold text-[var(--aqua)]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold leading-7 text-[var(--ink)]">
                  {point}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {hairExperience && !hairLoss ? <HairIntakeWidget currentPath={`/${page.slug}`} /> : null}
      {page.slug === "hair-transplant-bhubaneswar" ? <HairPlanningLibrary decisions /> : null}

      {hairExperience ? <HairEvidence experience={hairExperience} /> : null}

      {page.informationSections?.map((section, index) => (
        <section
          key={section.title}
          aria-labelledby={`${page.slug}-detail-${index}`}
          className="border-t border-[var(--ink)]/10 bg-white px-5 py-12 sm:px-8 sm:py-16"
        >
          <div className="mx-auto max-w-7xl">
            <h2
              id={`${page.slug}-detail-${index}`}
              className="max-w-4xl font-serif text-3xl leading-tight text-[var(--ink)] sm:text-4xl"
            >
              {section.title}
            </h2>
            <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-[var(--ink)]/70">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ))}
      {doctorContribution?.additionalContent?.length ? <section className="border-t border-[var(--ink)]/10 bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl leading-tight text-[var(--ink)] sm:text-4xl">Clinical perspective from Dr. Satyarth Prakash</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--ink)]/65">Doctor-authored guidance on assessment, treatment decisions and follow-up. <Link className="font-bold text-[var(--aqua)] underline" href="/about">Meet the doctor</Link></p>
          <ArticleContent body={[]} content={doctorContribution.additionalContent} />
        </div>
      </section> : null}

      {page.decisionGuide ? (
        <section
          aria-labelledby={`${page.slug}-selection-guide`}
          className="bg-[var(--ink)] px-5 py-16 text-[var(--ivory)] sm:px-8 sm:py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--champagne)]">
                  Making an informed choice
                </p>
                <h2
                  id={`${page.slug}-selection-guide`}
                  className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"
                >
                  {page.decisionGuide.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-white/68">
                  {page.decisionGuide.introduction}
                </p>
              </div>

              <div>
                <dl className="grid gap-x-8 sm:grid-cols-2">
                  {page.decisionGuide.criteria.map((criterion) => (
                    <div
                      key={criterion.title}
                      className="border-t border-white/14 py-5"
                    >
                      <dt className="text-base font-extrabold text-white">
                        {criterion.title}
                      </dt>
                      <dd className="mt-2 text-sm leading-7 text-white/64">
                        {criterion.text}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 border-l-2 border-[var(--champagne)]/55 pl-5 sm:pl-6">
                  <h3 className="text-lg font-extrabold text-white">
                    What you can verify at Radiance Clinics
                  </h3>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-white/72 sm:grid-cols-2">
                    {page.decisionGuide.verifiedElements.map((element) => (
                      <li key={element} className="flex gap-3">
                        <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--champagne)]" />
                        {element}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-[var(--ivory)] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--aqua)]">
                What to expect
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
                A clear path from assessment to follow-up.
              </h2>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {page.expectations.map((item, index) => (
                <li
                  key={item.title}
                  className="rounded-[1.25rem] border border-[var(--ink)]/10 bg-white p-6 shadow-[0_18px_60px_rgba(15,16,22,0.06)]"
                >
                  <span className="font-mono text-xs font-bold text-[var(--bronze)]">
                    STEP 0{index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink)]/64">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[var(--mist)] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--bronze)]">
                Related care
              </p>
              <h2 className="mt-4 font-serif text-4xl text-[var(--ink)] sm:text-5xl">
                Continue your research.
              </h2>
            </div>
            <PremiumButton href="/treatments" variant="outline">
              View all treatments
            </PremiumButton>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contextualLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-h-44 flex-col justify-between rounded-[1.25rem] border border-[var(--ink)]/10 bg-white p-6 transition hover:border-[var(--bronze)]/45"
              >
                <ArrowUpRight className="h-5 w-5 self-end text-[var(--bronze)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <div>
                  <h3 className="text-lg font-extrabold text-[var(--ink)]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink)]/62">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--ivory)] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--aqua)]">
              Questions patients ask
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              {page.serviceName} FAQs
            </h2>
          </div>
          <FAQAccordion items={page.faqs} />
        </div>
      </section>

      <section className="bg-[var(--ink)] px-5 py-16 text-center text-white sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <ShieldCheck className="mx-auto h-7 w-7 text-[var(--champagne)]" />
          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
            Discuss suitability with the doctor before choosing treatment.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/64">
            Results, recovery and the number of sessions vary. A consultation is
            required to assess the concern and recommend an appropriate plan.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <OpenBookingButton
              source="cta"
              topic={hairExperience?.leadTopic || page.serviceName}
              className="bg-white bg-none text-[var(--ink)] hover:bg-white"
            >
              {hairExperience
                ? "Book Hair & Scalp Assessment"
                : "Check availability"}
            </OpenBookingButton>
            <ConversionLink
              href={`tel:${normalizedTel(clinic.phone)}`}
              eventName={hairExperience ? "hair_call_click" : "call_click"}
              topic={hairExperience?.leadTopic || page.serviceName}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/22 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.1em] transition hover:bg-white/10"
            >
              Call {clinic.phone}
            </ConversionLink>
          </div>
        </div>
      </section>
    </>
  );
}
