import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PremiumButton } from "@/components/PremiumButton";
import { RelatedContent } from "@/components/RelatedContent";
import { OdishaVisitPlanner } from "@/components/OdishaVisitPlanner";
import { indexableLocationPages } from "@/data/location-pages";
import { guideDistricts, outstationGuidePath, outstationGuides } from "@/data/outstation-guides";
import { clinicIdentity, directionsUrl } from "@/lib/seo-config";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Visit Radiance Clinics from Across Odisha | Bhubaneswar",
  description:
    "Travelling for hair, skin or Botox consultations in Nayapalli? Map your trip to Bhubaneswar and check fees and appointment times before leaving home.",
  path: "/locations",
});

// Starting points for directions only. Radiance has a single clinic in Nayapalli.
const startingTowns = Array.from(new Set([
  ...outstationGuides.map(guide => guide.town),
  ...indexableLocationPages.map(page => page.city),
  "Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Bhawanipatna", "Boudh",
  "Deogarh", "Dhenkanal", "Jajpur", "Jeypore", "Jharsuguda", "Kendrapara", "Kendujhar",
  "Koraput", "Malkangiri", "Nabarangpur", "Nuapada", "Paralakhemundi", "Phulbani",
  "Rayagada", "Subarnapur", "Sundargarh", "Talcher",
])).sort();

export default function LocationsPage() {
  const breadcrumbs = [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }];
  return <>
    <JsonLd data={collectionPageJsonLd({
      title: "Visiting Radiance Clinics from across Odisha",
      description: "Plan a visit to Radiance Clinics in Nayapalli, Bhubaneswar, from towns and cities across Odisha.",
      path: "/locations",
      itemPaths: [...outstationGuides.map(({ slug }) => outstationGuidePath(slug)), ...indexableLocationPages.map(({ slug }) => `/${slug}`)],
    })} />
    <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
    <section className="bg-[var(--mist)] px-5 pb-10 pt-28 sm:px-8 lg:pb-14 lg:pt-40">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1fr_0.48fr] lg:items-center">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--aqua)]">Clinic location</p>
          <h1 className="max-w-5xl font-serif text-4xl leading-[1.05] text-[var(--ink)] sm:text-6xl lg:text-7xl">Visiting Radiance Clinics from across Odisha</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--ink)]/68">All Radiance consultations take place at our clinic in Nayapalli, Bhubaneswar. Choose where you are travelling from to plan your transport and check what to confirm before leaving home.</p>
          <a href="#plan-visit" className="mr-6 mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-[var(--aqua)] underline underline-offset-4">Check fees and times</a>
          <a href="#nearby-towns" className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-[var(--aqua)] underline underline-offset-4">Find a route from your town <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>
        <nav aria-label="Choose a consultation" className="border-t border-black/15">
          {[
            ["/hair-loss-clinic-bhubaneswar", "Hair fall & scalp assessment"],
            ["/hair-transplant-bhubaneswar", "Hair transplant planning"],
            ["/acne-scar-treatment-bhubaneswar", "Acne scar assessment"],
            ["/botox-treatment-bhubaneswar", "Botox cost & consultation"],
            ["/dermal-fillers-bhubaneswar", "Dermal fillers"],
            ["/treatments", "All treatments"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="flex min-h-12 items-center justify-between gap-3 border-b border-black/15 py-2 text-sm font-bold text-[var(--ink)]">
              {label}<ArrowUpRight size={17} className="text-[var(--aqua)]" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
    <OdishaVisitPlanner towns={startingTowns} address={clinicIdentity.address} phone={clinicIdentity.primaryPhoneTel} whatsapp={clinicIdentity.whatsapp} />
    <section className="bg-[var(--ivory)] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl text-[var(--ink)] sm:text-5xl">The clinic in Nayapalli, Bhubaneswar</h2>
          <address className="mt-7 space-y-5 not-italic text-base leading-8 text-[var(--ink)]/68">
            <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--bronze)]" />{clinicIdentity.address}</p>
            <p className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-[var(--bronze)]" /><span>Primary: {clinicIdentity.primaryPhone}<br />Secondary: {clinicIdentity.secondaryPhone}</span></p>
          </address>
          <PremiumButton href={directionsUrl(clinicIdentity.address)} className="mt-8">Get directions</PremiumButton>
        </div>
        <div>
          <h2 className="font-serif text-4xl text-[var(--ink)]">Planning an outstation visit</h2>
          <ul className="mt-7 space-y-4 text-sm leading-7 text-[var(--ink)]/68">
            <li className="border-t border-[var(--ink)]/12 pt-4">Call or WhatsApp the clinic before arranging travel so the correct consultation slot can be confirmed.</li>
            <li className="border-t border-[var(--ink)]/12 pt-4">Do not assume a procedure will take place on the first visit. Suitability and the plan require assessment.</li>
            <li className="border-t border-[var(--ink)]/12 pt-4">Discuss recovery, transport and any follow-up requirements with the clinic before booking accommodation or return travel.</li>
          </ul>
        </div>
      </div>
    </section>
    <section id="nearby-towns" aria-labelledby="nearby-towns-title" className="scroll-mt-28 border-y border-[var(--ink)]/10 bg-white px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="nearby-towns-title" className="font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">Travel to Nayapalli from nearby towns</h2>
        <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {guideDistricts.map((district) => (
            <div key={district} className="min-w-0 border-t border-[var(--ink)]/15 pt-4">
              <h3 className="font-serif text-2xl text-[var(--ink)]">{district} district</h3>
              <ul className="mt-3">
                {outstationGuides.filter((guide) => guide.district === district).map((guide) => (
                  <li key={guide.slug}>
                    <Link href={outstationGuidePath(guide.slug)} className="group flex min-h-11 items-center justify-between gap-2 border-b border-[var(--ink)]/8 py-2 text-sm font-bold text-[var(--aqua)] underline-offset-4 hover:underline">
                      <span>From {guide.town}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--bronze)]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-[var(--mist)] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--bronze)]">Outstation visit guides</p>
        <h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">Hair transplant planning for patients travelling to Bhubaneswar</h2>
        <div className="mt-10 grid gap-x-8 border-t border-[var(--ink)]/12 sm:grid-cols-2 lg:grid-cols-3">
          {indexableLocationPages.map((page) => (
            <Link key={page.slug} href={`/${page.slug}`} className="group border-b border-[var(--ink)]/12 py-6">
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--bronze)]">From {page.city}</span>
              <span className="mt-2 block text-lg font-extrabold text-[var(--ink)] underline decoration-transparent decoration-2 underline-offset-4 transition group-hover:decoration-[var(--bronze)]">Plan a clinic visit</span>
              <span className="mt-2 block text-sm leading-6 text-[var(--ink)]/60">Treatment takes place at Radiance Clinics in Nayapalli, Bhubaneswar.</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
    <RelatedContent title="Plan the treatment research before travelling." items={[
      { href: "/hair-transplant-bhubaneswar", label: "Hair transplant in Bhubaneswar", description: "Review consultation, donor assessment and restoration planning." },
      { href: "/treatments/hair-restoration", label: "Hair restoration options", description: "Compare surgical and non-surgical hair pathways." },
      { href: "/contact", label: "Contact and directions", description: "Use the verified address, phone numbers and map." },
    ]} />
  </>;
}
