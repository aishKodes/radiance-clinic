"use client";

import { clinicHours, clinicSessions } from "@/data/clinic-hours";
import { useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PremiumButton } from "@/components/PremiumButton";

const hairVisits = [
  ["Hair fall and scalp assessment", "ଚୁଟି ଝଡ଼ିବା ଓ ମୁଣ୍ଡର ତ୍ୱଚା ପରୀକ୍ଷା"],
  ["Hair thinning in women", "ମହିଳାଙ୍କ ଚୁଟି ପତଳା ହେବା"],
  [
    "Receding hairline or crown thinning",
    "ମୁଣ୍ଡର ସାମ୍ନା ବା ଉପର ଭାଗରେ ଚୁଟି କମିବା",
  ],
  ["Patchy hair loss", "କିଛି ସ୍ଥାନରେ ଚୁଟି ଝଡ଼ିବା"],
  ["PRP, GFC or mesotherapy consultation", "ପିଆରପି, ଜିଏଫସି ବା ମେସୋଥେରାପି"],
  ["Hair transplant planning", "କେଶ ପ୍ରତିରୋପଣ"],
  ["Natural hair systems", "ହେୟାର ସିଷ୍ଟମ୍"],
];
const visits = [
  ["General consultation", "ସାଧାରଣ ପରାମର୍ଶ"],
  ...hairVisits,
  ["Botox consultation", "ବୋଟକ୍ସ"],
  ["Dermal filler consultation", "ଡର୍ମାଲ ଫିଲର୍"],
  ["Acne and acne scars", "ବ୍ରଣ ଓ ବ୍ରଣ ଦାଗ"],
  ["Skin and pigmentation", "ତ୍ୱଚା ଓ କଳା ଦାଗ"],
  ["Laser treatment", "ଲେଜର ଚିକିତ୍ସା"],
  ["Permanent makeup", "ସ୍ଥାୟୀ ମେକଅପ୍"],
];

export function OdishaVisitPlanner({
  towns,
  address,
  whatsapp,
  phone,
  hairOnly = false,
}: {
  towns: string[];
  address: string;
  whatsapp: string;
  phone: string;
  hairOnly?: boolean;
}) {
  const choices = hairOnly ? hairVisits : visits;
  const [town, setTown] = useState("");
  const [visit, setVisit] = useState(choices[0][0]);
  const [time, setTime] = useState("");
  const [odia, setOdia] = useState(false);
  const session = clinicSessions.find((item) => item.opens === time);
  const from = town ? ` from ${town}` : "";
  const preference = session ? ` I prefer the ${session.label} session.` : "";
  const reason = choices.find(([label]) => label === visit)?.[1];
  const message = odia
    ? `ନମସ୍କାର। ମୁଁ${town ? " " + town + " ରୁ" : ""} ନୟାପଲ୍ଲୀ କ୍ଲିନିକ୍‌କୁ ଆସିବାକୁ ଚାହୁଁଛି। ପରାମର୍ଶର ବିଷୟ — ${reason}।${session ? " " + session.odia + " ମଧ୍ୟରେ ଆସିବାକୁ ସୁବିଧା ହେବ।" : ""} ଦୟାକରି ପରାମର୍ଶ ଫିସ୍, ଦୁଇଟି ଖାଲି ସମୟ ଓ ପୁଣି ଆସିବାକୁ ପଡ଼ିବ କି ନାହିଁ ଜଣାନ୍ତୁ।`
    : `Hello Radiance, I am travelling${from} to Nayapalli for a consultation about ${visit}.${preference} Could you share the consultation fee, two available times and whether I should plan for a return visit?`;
  const topic = hairOnly ? "Hair visit planner" : "Odisha visit planner";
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
          <p className="mt-4 font-bold leading-7">{clinicHours}</p>
          <p lang="or" className="mt-4 leading-7 text-[var(--ink)]/80">
            ଭୁବନେଶ୍ୱର ଆସିବା ପୂର୍ବରୁ ଫୋନ୍ କରି ପରାମର୍ଶ ଶୁଳ୍କ ଓ ସମୟ ନିଶ୍ଚିତ କରନ୍ତୁ।
          </p>
          <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold">
            <input
              type="checkbox"
              className="size-5 accent-[var(--aqua)]"
              checked={odia}
              onChange={(e) => setOdia(e.target.checked)}
            />
            <span lang="or">ଓଡ଼ିଆରେ ମେସେଜ୍ ଲେଖନ୍ତୁ</span> / Draft in Odia
          </label>
          <div className="mt-3 grid gap-4 text-sm font-bold sm:grid-cols-2">
            <label className="min-w-0 sm:col-span-2">
              {odia ? <span lang="or">ପରାମର୍ଶର ବିଷୟ</span> : "Reason for visit"}
              <select
                className={field}
                value={visit}
                onChange={(e) => setVisit(e.target.value)}
              >
                {choices.map(([option, translation]) => (
                  <option key={option} value={option}>
                    {odia ? translation : option}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-0">
              {odia ? <span lang="or">କେଉଁଠୁ ଆସିବେ</span> : "Starting town"}
              <select
                className={field}
                value={town}
                onChange={(e) => setTown(e.target.value)}
              >
                <option value="">{odia ? "ଅନ୍ୟ ସ୍ଥାନ" : "Other / skip"}</option>
                {towns.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-0">
              {odia ? <span lang="or">ସୁବିଧାଜନକ ସମୟ</span> : "Preferred time"}
              <select
                className={field}
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                <option value="">{odia ? "ଯେକୌଣସି ସମୟ" : "Flexible"}</option>
                {clinicSessions.map((item) => (
                  <option key={item.opens} value={item.opens}>
                    {odia ? item.odia : item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div className="min-w-0 rounded-3xl bg-[var(--ivory)] p-6 sm:p-8">
          <h3 className="font-serif text-2xl leading-tight">
            {odia ? (
              <span lang="or">କ୍ଲିନିକ୍‌କୁ ଆପଣଙ୍କ ମେସେଜ୍</span>
            ) : (
              "Your message to reception"
            )}
          </h3>
          <p
            lang={odia ? "or" : "en"}
            aria-live="polite"
            className="mt-4 leading-7 text-[var(--ink)]/80"
          >
            {message}
          </p>
          <p className="mt-4 text-sm leading-6 text-[var(--ink)]/75">
            {odia ? (
              <span lang="or">
                WhatsApp ଖୋଲିଲେ ଏହି ଲେଖା ସେଠାକୁ ଯିବ। ପଠାଇବା ପୂର୍ବରୁ ଆପଣ ଏହାକୁ
                ବଦଳାଇ ପାରିବେ। ସମୟ ନିଶ୍ଚିତ ହେଲା ପରେ ଟିକେଟ୍ କିଣନ୍ତୁ। ଚିକିତ୍ସା ପାଇଁ
                ଆଉ ଥରେ ଆସିବାକୁ ପଡ଼ିପାରେ।
              </span>
            ) : (
              <>
                WhatsApp will receive the draft when you open it. You can edit
                it before sending. Wait for a confirmed appointment before
                buying tickets. A procedure may require a separate visit.
              </>
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PremiumButton
              icon={MessageCircle}
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
              topic={topic}
            >
              {odia ? "WhatsApp ଖୋଲନ୍ତୁ" : "Open WhatsApp"}
            </PremiumButton>
            <PremiumButton
              icon={Phone}
              href={`tel:${phone}`}
              variant="outline"
              topic={topic}
            >
              {odia ? "ଫୋନ୍ କରନ୍ତୁ" : "Call clinic"}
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
