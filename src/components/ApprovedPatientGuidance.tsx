import Link from "next/link";
import { ArticleContent } from "@/components/ArticleContent";
import { approvedPatientGuidance } from "@/data/approved-patient-guidance";
import { satyarthPrakash } from "@/data/doctor";

export function ApprovedPatientGuidance({ path }: { path: string }) {
  const guidance = approvedPatientGuidance[path];
  if (!guidance) return null;

  return (
    <section aria-labelledby="patient-guidance-update" className="mt-12 border-t border-[var(--ink)]/12 pt-8">
      <h2 id="patient-guidance-update" className="font-serif text-3xl leading-tight text-[var(--ink)] sm:text-4xl">{guidance.heading}</h2>
      <p className="mt-3 text-sm leading-6 text-[var(--ink)]/65">
        Additional guidance from the Radiance Editorial Team, medically reviewed by{" "}
        <Link href={satyarthPrakash.profilePath} className="font-bold text-[var(--aqua)] underline underline-offset-4">{satyarthPrakash.name}</Link>.
      </p>
      <div className="mt-6"><ArticleContent body={guidance.paragraphs} /></div>
    </section>
  );
}
