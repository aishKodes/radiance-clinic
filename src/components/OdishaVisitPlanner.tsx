"use client";

import { useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PremiumButton } from "@/components/PremiumButton";

const visits = [
  "General consultation",
  "Hair fall and scalp assessment",
  "Hair transplant planning",
  "Botox consultation",
  "Dermal filler consultation",
  "Acne and acne scars",
  "Skin and pigmentation",
  "Laser treatment",
];

export function OdishaVisitPlanner({
  towns,
  address,
  whatsapp,
  phone,
}: {
  towns: string[];
  address: string;
  whatsapp: string;
  phone: string;
}) {
  const [town, setTown] = useState("");
  const [visit, setVisit] = useState(visits[0]);
  const [time, setTime] = useState("");
  const from = town ? ` from ${town}` : "";
  const preference = time ? ` I prefer ${time} visit.` : "";
  const message = `Hello Radiance, I am travelling${from} to Nayapalli. Reason for visit — ${visit}.${preference} Could you share the consultation fee, two available times and whether I should plan for a return visit?`;
  const directions = new URLSearchParams({ api: "1", destination: address });
  if (town) directions.set("origin", `${town}, Odisha, India`);
  const field =
    "mt-2 block min-h-12 w-full rounded-xl border border-[var(--ink)]/20 bg-white px-3 text-base font-medium text-[var(--ink)] focus:outline-2 focus:outline-[var(--aqua)]";

  return (
    <section
      id="plan-visit"
      aria-labelledby="visit-title"
      className="scroll-mt-24 border-y border-black/10 bg-white px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--bronze)]">
            Odisha visit planner
          </p>
          <h2
            id="visit-title"
            className="mt-4 font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl"
          >
            Check a time before you travel
          </h2>
          <p lang="or" className="mt-4 leading-7 text-[var(--ink)]/80">
            ଭୁବନେଶ୍ୱର ଆସିବା ପୂର୍ବରୁ ଫୋନ୍ କରି ପରାମର୍ଶ ଶୁଳ୍କ ଓ ସମୟ ନିଶ୍ଚିତ କରନ୍ତୁ।
          </p>
          <div className="mt-6 grid gap-4 text-sm font-bold sm:grid-cols-2">
            <label className="min-w-0 sm:col-span-2">
              Reason for visit
              <select
                className={field}
                value={visit}
                onChange={(e) => setVisit(e.target.value)}
              >
                {visits.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="min-w-0">
              Starting town
              <select
                className={field}
                value={town}
                onChange={(e) => setTown(e.target.value)}
              >
                <option value="">Other / skip</option>
                {towns.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="min-w-0">
              Preferred time
              <select
                className={field}
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                <option value="">Flexible</option>
                <option value="a morning">Morning</option>
                <option value="an afternoon">Afternoon</option>
              </select>
            </label>
          </div>
        </div>
        <div className="min-w-0 rounded-3xl bg-[var(--ivory)] p-6 sm:p-8">
          <h3 className="font-serif text-2xl leading-tight">
            Your message to reception
          </h3>
          <p aria-live="polite" className="mt-4 leading-7 text-[var(--ink)]/80">
            {message}
          </p>
          <p className="mt-4 text-sm leading-6 text-[var(--ink)]/75">
            WhatsApp will receive the draft when you open it. You can edit it before sending. Wait for a confirmed appointment
            before buying tickets. A procedure may require a separate visit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PremiumButton
              icon={MessageCircle}
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
              topic="Odisha visit planner"
            >
              Open WhatsApp
            </PremiumButton>
            <PremiumButton
              icon={Phone}
              href={`tel:${phone}`}
              variant="outline"
              topic="Odisha visit planner"
            >
              Call clinic
            </PremiumButton>
          </div>
          <a
            href={`https://www.google.com/maps/dir/?${directions}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--aqua)] underline underline-offset-4"
          >
            <MapPin size={18} aria-hidden="true" /> Directions{from} to
            Nayapalli
          </a>
        </div>
      </div>
    </section>
  );
}
