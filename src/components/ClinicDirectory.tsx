import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { clinicServices } from "@/data/clinic-services";
import { clinicIdentity } from "@/lib/seo-config";
import { clinicHours } from "@/data/clinic-hours";
import { OpenBookingButton } from "@/components/OpenBookingButton";

export function ClinicDirectory() {
  return (
    <section
      aria-label="Clinic service directory"
      className="bg-[var(--ivory)] px-5 py-12 sm:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1fr_2fr]">
        <aside className="rounded-3xl bg-[var(--ink)] p-7 text-white lg:sticky lg:top-32">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--champagne)]">
            Nayapalli, Bhubaneswar
          </p>
          <h2 className="mt-4 font-serif text-3xl">
            Planning your first visit?
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/85">{clinicHours}</p>
          <p className="mt-4 text-sm leading-6 text-white/85">
            Ask about suitability, alternatives, risks and the full cost before
            deciding. Confirm your appointment before travelling.
          </p>
          <Link
            className="mt-5 block py-2 font-bold underline underline-offset-4"
            href="/hair-loss-treatment-odisha"
          >
            First hair visit in English and Odia
          </Link>
          <a
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold"
            href={`tel:${clinicIdentity.primaryPhoneTel}`}
          >
            <Phone size={16} />
            {clinicIdentity.primaryPhone}
          </a>
        </aside>
        <div className="min-w-0 space-y-12">
          {clinicServices.map(({ id, title, services }, index) => (
            <section
              key={id}
              id={id}
              aria-labelledby={id + "-title"}
              className="scroll-mt-32 border-t border-black/20 pt-5"
            >
              <div className="flex items-baseline gap-4">
                <span
                  className="text-sm font-bold text-[var(--aqua)]"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h2
                  className="font-serif text-3xl sm:text-4xl"
                  id={id + "-title"}
                >
                  {title}
                </h2>
              </div>
              <ul className="my-6 grid gap-x-8 text-sm leading-6 sm:grid-cols-2">
                {services.map(([label, href]) => (
                  <li
                    key={label}
                    className="flex min-h-12 items-center border-b border-black/10"
                  >
                    {href ? (
                      <Link
                        href={href}
                        className="flex w-full items-center justify-between gap-2 py-3 font-bold text-[var(--aqua)] underline-offset-4 hover:underline"
                      >
                        {label}
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="shrink-0"
                        />
                      </Link>
                    ) : (
                      <span className="py-3">{label}</span>
                    )}
                  </li>
                ))}
              </ul>
              {id === "aesthetic-gynaecology" ? (
                <a
                  href={`tel:${clinicIdentity.primaryPhoneTel}`}
                  className="inline-flex min-h-12 items-center gap-2 font-bold text-[var(--aqua)]"
                >
                  <Phone size={16} />
                  Call for a private consultation
                </a>
              ) : (
                <OpenBookingButton source="cta" topic={title.toLowerCase()}>
                  Ask about fees and times
                </OpenBookingButton>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
