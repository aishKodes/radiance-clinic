import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, MessageCircle, Phone, Route } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversionLink } from "@/components/ConversionLink";
import { JsonLd } from "@/components/JsonLd";
import { OpenBookingButton } from "@/components/OpenBookingButton";
import { PremiumButton } from "@/components/PremiumButton";
import { radianceMedia } from "@/data/media-manifest";
import { outstationGuideBySlug, outstationGuidePath, outstationGuides } from "@/data/outstation-guides";
import { whatsappHref } from "@/lib/contact-links";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/schema";
import { clinicGoogleMapsUrl, clinicIdentity } from "@/lib/seo-config";

type Props = { params: Promise<{ town: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return outstationGuides.map(({ slug }) => ({ town: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = outstationGuideBySlug.get((await params).town);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: outstationGuidePath(guide.slug),
    image: radianceMedia.clinicExterior.src,
    imageAlt: "Radiance Clinics entrance in Nayapalli, Bhubaneswar",
  });
}

export default async function OutstationGuidePage({ params }: Props) {
  const guide = outstationGuideBySlug.get((await params).town);
  if (!guide) notFound();
  const path = outstationGuidePath(guide.slug);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Visit from Odisha", path: "/locations" },
    { name: guide.town, path },
  ];
  const directions = new URL("https://www.google.com/maps/dir/");
  directions.search = new URLSearchParams({
    api: "1",
    origin: `${guide.town}, ${guide.district} district, Odisha, India`,
    destination: `${clinicIdentity.name}, ${clinicIdentity.address}`,
  }).toString();
  const enquiryTopic = "hair and scalp assessment";
  const nearby = outstationGuides.filter((item) => item.district === guide.district && item.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={webPageJsonLd({
        title: guide.title,
        description: guide.description,
        path,
        collectionPath: "/locations",
        mentionsPlace: { name: guide.town, region: guide.district },
      })} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[var(--mist)] px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-sm font-bold text-[var(--aqua)]">{guide.district} district to Bhubaneswar</p>
          <h1 className="mt-3 max-w-4xl break-words font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">{guide.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--ink)]/75 sm:text-lg">
            Travelling from {guide.town} for a hair or scalp consultation? <Link href="/about" className="font-bold text-[var(--aqua)] underline underline-offset-4">Dr. Satyarth Prakash</Link> sees patients at the Radiance clinic in Nayapalli, Bhubaneswar.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <OpenBookingButton source="cta" topic={enquiryTopic}>Book Hair &amp; Scalp Assessment</OpenBookingButton>
            <PremiumButton href={whatsappHref(clinicIdentity.whatsapp, path, `${enquiryTopic} in Bhubaneswar (travelling from ${guide.town})`)} icon={MessageCircle} variant="outline" eventName="hair_whatsapp_click" topic={enquiryTopic}>WhatsApp the clinic</PremiumButton>
            <PremiumButton href={`tel:${clinicIdentity.primaryPhoneTel}`} icon={Phone} variant="outline" eventName="hair_call_click" topic={enquiryTopic}>Call {clinicIdentity.primaryPhone}</PremiumButton>
          </div>
          <p className="mt-4 text-sm leading-6">
            <Link href="/hair-loss-treatment-odisha" className="mr-3 inline-flex min-h-11 items-center font-bold text-[var(--aqua)] underline underline-offset-4">First hair visit checklist in English and Odia</Link>
            Visiting for another reason? <Link href="/locations#plan-visit" className="font-bold text-[var(--aqua)] underline underline-offset-4">Plan a skin, laser or aesthetic consultation</Link>.
          </p>
        </div>
      </section>

      <section className="bg-[var(--ivory)] px-5 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-9 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)] lg:gap-16">
          <article className="min-w-0 text-base leading-8 text-[var(--ink)]/75">
            <h2 className="font-serif text-3xl leading-tight text-[var(--ink)] sm:text-4xl">Getting here from {guide.town}</h2>
            <p className="mt-4">{guide.travel}</p>
            <a href={directions.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white px-4 text-sm font-bold text-[var(--aqua)] hover:border-[var(--aqua)]">
              <Route aria-hidden="true" className="h-4 w-4 shrink-0" /> Map the trip from {guide.town}
            </a>
            <p className="mt-3 text-sm leading-6">
              <a href={guide.source.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">{guide.source.label}</a>. Check live road conditions or timetables before departure.
            </p>
            <h2 className="mt-9 border-t border-[var(--ink)]/12 pt-7 font-serif text-3xl leading-tight text-[var(--ink)]">{guide.planning.title}</h2>
            <p className="mt-3">{guide.planning.detail}</p>
            {guide.relatedGuide ? <Link href={guide.relatedGuide.href} className="mt-3 inline-block font-bold text-[var(--aqua)] underline underline-offset-4">{guide.relatedGuide.label}</Link> : null}
            <h2 className="mt-8 font-serif text-3xl leading-tight text-[var(--ink)]">Planning the trip home</h2>
            <p className="mt-3">{guide.returnPlan}</p>
            <dl className="mt-8 border-t border-[var(--ink)]/12 pt-6">
              <dt className="font-bold text-[var(--ink)]">{guide.question.title}</dt>
              <dd className="mt-2">{guide.question.answer}</dd>
            </dl>
          </article>
          <aside aria-label="Clinic arrival information" className="min-w-0 self-start border-t border-[var(--ink)]/12 pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[var(--mist)]">
              <Image src={radianceMedia.clinicExterior.src} alt="Entrance to Radiance Clinics in Nayapalli, Bhubaneswar" fill sizes="(min-width: 1024px) 380px, calc(100vw - 40px)" className="object-cover" />
            </div>
            <h2 className="mt-5 flex items-start gap-2 font-serif text-2xl leading-tight text-[var(--ink)]"><MapPin aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[var(--bronze)]" /> Where to arrive</h2>
            <address className="mt-2 text-sm not-italic leading-6 text-[var(--ink)]/75">{clinicIdentity.address}</address>
            <a href={clinicGoogleMapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-bold text-[var(--aqua)] underline underline-offset-4">Open the clinic pin</a>
            <p className="mt-4 text-sm leading-6 text-[var(--ink)]/75">Alternate number: <ConversionLink href={`tel:${clinicIdentity.secondaryPhoneTel}`} eventName="hair_call_click" topic={enquiryTopic} className="font-bold text-[var(--aqua)] underline underline-offset-4">{clinicIdentity.secondaryPhone}</ConversionLink></p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="visit-preparation" className="border-t border-[var(--ink)]/10 bg-[var(--mist)] px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="visit-preparation" className="font-serif text-3xl text-[var(--ink)]">Prepare for your visit</h2>
          <ul className="mt-4 grid gap-x-7 sm:grid-cols-2">
            {[
              ["/hair-loss-clinic-bhubaneswar", "Hair loss and scalp assessment"],
              ["/hair-transplant-bhubaneswar", "Hair transplant consultation in Bhubaneswar"],
              ["/knowledge/hair-transplant-consultation-checklist", "Questions to take to the appointment"],
              ["/knowledge/hair-transplant-cost-factors#written-estimate-checklist", "What to ask for in a written estimate"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-12 items-center justify-between gap-3 border-b border-[var(--ink)]/12 py-3 text-sm font-bold text-[var(--aqua)] underline-offset-4 hover:underline">
                  {label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
          {nearby.length ? <p className="mt-6 text-sm leading-7 text-[var(--ink)]/75">
            Other starting points: {nearby.map((item, index) => <span key={item.slug}>{index ? ", " : ""}<Link href={outstationGuidePath(item.slug)} className="font-bold text-[var(--aqua)] underline underline-offset-4">{item.town}</Link></span>)}.
          </p> : null}
          <Link className="mt-5 inline-block text-sm font-bold text-[var(--aqua)] underline underline-offset-4" href="/locations#nearby-towns">See all Odisha visit guides</Link>
        </div>
      </section>
    </>
  );
}
