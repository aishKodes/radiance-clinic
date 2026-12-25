import Link from "next/link";
import { ArrowDown, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { OdishaVisitPlanner } from "@/components/OdishaVisitPlanner";
import { PremiumButton } from "@/components/PremiumButton";
import { clinicHours } from "@/data/clinic-hours";
import { startingTowns } from "@/data/starting-towns";
import { pageMetadata } from "@/lib/metadata";
import { clinicIdentity, directionsUrl } from "@/lib/seo-config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/schema";

const page = {
  path: "/hair-loss-treatment-odisha",
  title: "Hair Loss Treatment in Odisha | Plan Your First Visit",
  description:
    "Travelling to Bhubaneswar for hair fall or thinning? Plan your visit to Dr. Satyarth Prakash in Nayapalli, check fees and ask for a time in English or Odia.",
};
export const metadata = pageMetadata(page);

const steps = [
  [
    "Before buying tickets",
    "Ask reception to confirm the date, session, consultation fee and how long to allow. If you plan to return the same day, tell the team when your train or bus leaves.",
    "ଟିକେଟ୍ କିଣିବା ପୂର୍ବରୁ ଡାକ୍ତରଙ୍କୁ ଦେଖାଇବାର ତାରିଖ, ସମୟ ଓ ଫିସ୍ ନିଶ୍ଚିତ କରନ୍ତୁ। ସେହି ଦିନ ଫେରିବାକୁ ଥିଲେ ଟ୍ରେନ୍ ବା ବସ୍ ସମୟ ଜଣାନ୍ତୁ।",
  ],
  [
    "What to bring",
    "Note when the shedding or thinning began. Bring any earlier prescriptions, reports and a list of medicines. If you already have older photos of your hair, you can show them to the doctor privately.",
    "କେବେଠାରୁ ଚୁଟି ଝଡ଼ୁଛି ଲେଖି ରଖନ୍ତୁ। ପୁରୁଣା ପ୍ରେସକ୍ରିପସନ୍, ରିପୋର୍ଟ ଓ ଔଷଧ ତାଲିକା ଥିଲେ ସାଙ୍ଗରେ ଆଣନ୍ତୁ।",
  ],
  [
    "Before leaving the clinic",
    "Ask for a written plan with costs for any proposed tests, medicines or sessions. Check when you need a review, whether it requires another trip and whom to call after returning home.",
    "ଘରକୁ ଫେରିବା ପୂର୍ବରୁ ଚିକିତ୍ସା ଖର୍ଚ୍ଚ, ପୁଣି କେବେ ଆସିବାକୁ ପଡ଼ିବ ଓ ଆବଶ୍ୟକ ହେଲେ କାହାକୁ ଫୋନ୍ କରିବେ ପଚାରି ବୁଝନ୍ତୁ।",
  ],
];

export default function HairVisitPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Visiting from Odisha", path: "/locations" },
    { name: "First hair visit", path: page.path },
  ];
  return (
    <>
      <JsonLd data={webPageJsonLd(page)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="bg-[var(--mist)] px-5 pb-12 pt-28 sm:px-8 lg:pb-20 lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} />
            <h1 className="font-serif text-4xl leading-[1.08] sm:text-6xl">
              Your first hair loss consultation in Bhubaneswar
            </h1>
            <p lang="or" className="mt-5 text-xl leading-9 text-[var(--aqua)]">
              ଚୁଟି ଝଡ଼ୁଛି କି? ଭୁବନେଶ୍ୱର ଆସିବା ପୂର୍ବରୁ ଡାକ୍ତରଙ୍କୁ ଦେଖାଇବାର ସମୟ
              ଜାଣନ୍ତୁ।
            </p>
            <p className="mt-5 max-w-2xl leading-7">
              Travelling from elsewhere in Odisha for hair fall, thinning or a
              bald patch?{" "}
              <Link
                className="font-bold underline underline-offset-4"
                href="/about"
              >
                Dr. Satyarth Prakash
              </Link>{" "}
              sees patients at our clinic in Nayapalli. You can book an
              assessment before deciding on any procedure.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PremiumButton icon={ArrowDown} href="#plan-visit">
                Check fees and times
              </PremiumButton>
              <PremiumButton
                icon={Phone}
                variant="outline"
                href={`tel:${clinicIdentity.primaryPhoneTel}`}
                topic="Hair visit planner"
              >
                {clinicIdentity.primaryPhone}
              </PremiumButton>
            </div>
          </div>
          <aside className="rounded-3xl bg-[var(--ink)] p-7 text-[var(--ivory)] sm:p-9">
            <MapPin aria-hidden="true" className="text-[var(--champagne)]" />
            <h2 className="mt-5 font-serif text-3xl">Radiance Clinics</h2>
            <address className="mt-3 not-italic leading-7">
              {clinicIdentity.address}
            </address>
            <p className="mt-5 border-t border-white/20 pt-5 font-bold leading-7">
              {clinicHours}
            </p>
            <p lang="or" className="mt-2 leading-7">
              ରବିବାରରୁ ଶୁକ୍ରବାର ଦିନ ୧୧ଟାରୁ ୨ଟା ଓ ସନ୍ଧ୍ୟା ୫ଟାରୁ ୮ଟା। ଶନିବାର ବନ୍ଦ।
            </p>
            <a
              className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4"
              href={directionsUrl(clinicIdentity.address)}
              target="_blank"
              rel="noreferrer"
            >
              Get directions to the clinic
            </a>
          </aside>
        </div>
      </section>
      <OdishaVisitPlanner
        hairOnly
        towns={startingTowns}
        address={clinicIdentity.address}
        phone={clinicIdentity.primaryPhoneTel}
        whatsapp={clinicIdentity.whatsapp}
      />
      <section className="bg-[var(--ivory)] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-4xl">Your travel checklist</h2>
          <ol className="mt-8 grid gap-8 lg:grid-cols-3">
            {steps.map(([title, english, odia], i) => (
              <li key={title} className="border-t border-black/15 pt-5">
                <span className="font-bold text-[var(--aqua)]">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-2xl">{title}</h3>
                <p className="mt-3 leading-7">{english}</p>
                <p lang="or" className="mt-4 leading-7 text-[var(--ink)]/80">
                  {odia}
                </p>
              </li>
            ))}
          </ol>
          <nav
            aria-label="Hair consultation guides"
            className="mt-10 flex flex-wrap gap-x-7 border-t border-black/15 pt-5 text-sm font-bold text-[var(--aqua)]"
          >
            {[
              ["/hair-loss-clinic-bhubaneswar", "Hair loss treatment options"],
              [
                "/female-hair-loss-treatment-bhubaneswar",
                "Hair thinning in women",
              ],
              ["/knowledge/prp-gfc-hair-restoration-guide", "PRP and GFC"],
              [
                "/videos/hair-loss-treatment-options",
                "Watch the doctor explain",
              ],
              ["/locations#nearby-towns", "Travel guides by town"],
            ].map(([href, label]) => (
              <Link
                key={href}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
                href={href}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
