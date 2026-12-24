import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localSeoPageBySlug } from "@/data/local-seo-pages";

const botox = "/botox-treatment-bhubaneswar";
const filler = "/dermal-fillers-bhubaneswar";
const assessment = "/hair-loss-clinic-bhubaneswar";
const women = "/female-hair-loss-treatment-bhubaneswar";
const scar = "/acne-scar-treatment-bhubaneswar";

const visits: Record<string, string[]> = {
  "/concerns/aging-aesthetics": [botox, filler],
  "/concerns/aging-aesthetics/forehead-lines": [botox],
  "/concerns/aging-aesthetics/facial-volume-loss": [filler],
  "/concerns/other-skin-concerns/moles-and-warts": [
    "/wart-removal-bhubaneswar",
  ],
  "/concerns/hair-loss-scalp/widening-part": [women, assessment],
  "/concerns/hair-loss-scalp/hair-thinning": [assessment],
  "/concerns/hair-loss-scalp/hair-loss": [assessment],
  "/concerns/hair-loss-scalp/sudden-hair-shedding": [assessment],
  "/concerns/hair-loss-scalp/alopecia-areata": [
    "/alopecia-areata-treatment-bhubaneswar",
  ],
  "/doctor-answers/are-injectable-aesthetic-treatments-safe": [botox, filler],
  "/doctor-answers/how-long-nonsurgical-aesthetic-results-last": [
    botox,
    filler,
  ],
  "/doctor-answers/why-scalp-visible-under-bright-light": [assessment],
  "/doctor-answers/why-hairline-receding-one-side": [
    assessment,
    "/hairline-correction-bhubaneswar",
  ],
  "/doctor-answers/why-hair-falls-more-on-wash-days": [assessment],
  "/doctor-answers/when-widening-part-needs-assessment": [women],
  "/doctor-answers/hair-thinning-vs-hair-fall": [assessment],
  "/doctor-answers/how-many-sessions-acne-scars": [scar],
  "/doctor-answers/which-acne-scar-treatment-is-best": [scar],
  "/doctor-answers/why-acne-keeps-returning": ["/acne-treatment-bhubaneswar"],
  "/doctor-answers/why-melasma-returns": [
    "/pigmentation-treatment-bhubaneswar",
  ],
  "/treatments/aesthetic-dermatology/injectable-aesthetics": [botox, filler],
  "/treatments/hair-restoration/prp-gfc-scalp-therapy": [assessment],
  "/treatments/skin-laser/acne-scar-revision": [scar],
  "/knowledge/premium-aesthetic-consultation": [botox, filler],
  "/knowledge/laser-skin-treatments-safety": ["/tattoo-removal-bhubaneswar"],
  "/knowledge/acne-scar-treatment-bhubaneswar": [scar],
};

export function ConsultationLinks({
  path,
  services = visits[path],
}: {
  path: string;
  services?: string[];
}) {
  if (!services?.length) return null;
  return (
    <nav
      aria-label="Consultation options in Bhubaneswar"
      className="mt-6 border-t border-[var(--ink)]/15 pt-4"
    >
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--bronze)]">
        Consultations in Bhubaneswar
      </p>
      <ul className="mt-1 flex flex-wrap gap-x-6">
        {services.map((href) => {
          const page = localSeoPageBySlug.get(href.slice(1));
          if (!page || page.indexable === false || href === path) return null;
          return (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold leading-6 text-[var(--aqua)] underline underline-offset-4"
              >
                {page.serviceName}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
