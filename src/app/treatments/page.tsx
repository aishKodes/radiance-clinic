import { localSeoPageBySlug } from "@/data/local-seo-pages";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PremiumButton } from "@/components/PremiumButton";
import { SectionHeader } from "@/components/SectionHeader";
import { ClinicDirectory } from "@/components/ClinicDirectory";
import { clinicServices } from "@/data/clinic-services";
import { TreatmentCard } from "@/components/TreatmentCard";
import { getTreatments } from "@/data/site";
import { treatmentHubs } from "@/data/search-taxonomy";
import { webPageJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Hair, Skin, Laser & Aesthetic Treatments | Radiance Clinics",
  description:
    "Browse hair loss treatment, skin laser care, facial rejuvenation, aesthetic gynaecology and permanent makeup at Radiance Clinics in Bhubaneswar.",
  path: "/treatments",
});

export default async function TreatmentsPage() {
  const treatments = await getTreatments();
  const clusters = Array.from(
    new Map(
      treatments.map((treatment) => [
        treatment.cluster,
        treatment.clusterLabel,
      ]),
    ).entries(),
  );

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          title: "Treatments at Radiance Clinics",
          description:
            "Doctor-led skin, laser, hair restoration and aesthetic care in Bhubaneswar.",
          path: "/treatments",
        })}
      />
      <section className="bg-[#F7F1E8] px-5 pb-10 pt-32 sm:px-8 lg:pb-14 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <div>
            <SectionHeader
              level="h1"
              eyebrow="Treatment options"
              title="Treatments at Radiance Clinics"
              description="Choose a category to see the services at our Bhubaneswar clinic. Follow a treatment link to learn more or ask reception about a consultation."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {clinicServices.map(({id: slug, title: label}) => (
                <a
                  key={slug}
                  href={`#${slug}`}
                  className="rounded-full border border-[#151515]/10 bg-white/50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#151515]/58 backdrop-blur transition hover:border-[#B78A4A]/50 hover:text-[#151515]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

        </div>
      </section>

      <ClinicDirectory />
      <section className="bg-[#F7F1E8] px-5 py-12 sm:px-8 lg:py-16">
        <h2 className="mx-auto mb-6 max-w-7xl font-serif text-4xl">More treatment guides</h2>
        <nav aria-label="Treatment categories" className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {treatmentHubs.map((hub) => (
            <div key={hub.slug} className="border-t border-[#151515]/15 py-5">
              <a href={`/treatments/${hub.slug}`} className="block hover:underline">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E6F86]">{hub.eyebrow}</span>
              <span className="mt-3 block text-lg font-extrabold text-[#151515]">{hub.label}</span>
              </a>
              <ul className="mt-3 text-sm font-bold leading-6 text-[var(--aqua)]">
                {hub.commercialPaths.map(href => (
                  <li key={href}><a className="inline-block py-2 underline-offset-4 hover:underline" href={href}>{localSeoPageBySlug.get(href.slice(1))?.serviceName}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </section>

      <section className="bg-[#FBF7EF] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-20">
          {clusters.map(([cluster, label]) => (
            <div key={cluster} id={cluster} className="scroll-mt-32">
              <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#1E6F86]">
                    {label}
                  </p>
                  <h2 className="font-serif text-5xl leading-none text-[#151515]">
                    {label}
                  </h2>
                </div>
                <PremiumButton href="/contact" variant="outline">
                  Discuss suitability
                </PremiumButton>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {treatments
                  .filter((treatment) => treatment.cluster === cluster)
                  .map((treatment) => (
                    <TreatmentCard key={treatment.slug} treatment={treatment} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
