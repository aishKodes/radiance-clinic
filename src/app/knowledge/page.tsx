import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { decemberFeatures, featureBySlug } from "@/data/december-features.generated";
import { HairPlanningLibrary } from "@/components/HairPlanningLibrary";
import { getArticles } from "@/data/site";
import { webPageJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { treatmentHubs } from "@/data/search-taxonomy";

export const metadata: Metadata = pageMetadata({
  title: "Hair, Skin & Aesthetic Knowledge | Radiance Clinics",
  description:
    "Patient education on hair restoration, laser skin care and aesthetic medicine from Radiance Clinics, Bhubaneswar.",
  path: "/knowledge",
});

export default async function KnowledgePage() {
  const articles = (await getArticles()).filter(article => !featureBySlug.has(article.slug));

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          title: "Knowledge Library",
          description:
            "Patient education for premium skin, hair and aesthetic care decisions.",
          path: "/knowledge",
        })}
      />
      <section className="bg-[#F7F1E8] px-5 pb-9 pt-28 sm:px-8 lg:pb-12 lg:pt-36">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            level="h1"
            eyebrow="Knowledge library"
            title="Hair and skin articles"
            description="Read about hair fall, scalp health, acne and pigmentation, and what to ask during a consultation."
          />

        </div>
      </section>
      <section aria-labelledby="latest-features" className="bg-[#fffefa] px-5 py-10 sm:px-8 lg:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="latest-features" className="border-b-[3px] border-double border-black pb-4 font-serif text-3xl">Latest articles</h2>
          <div className="grid gap-x-12 lg:grid-cols-2">
            {decemberFeatures.map((story) => (
              <Link key={story.slug} href={`/knowledge/${story.slug}`} className="group border-b border-black/20 py-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--aqua)]">{story.category} · {story.readTime}</span>
                <h3 className="mt-2 font-serif text-[1.65rem] leading-tight group-hover:underline">{story.title}</h3>
                <p className="mt-3 text-base leading-7 text-black/70">{story.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <nav aria-label="Knowledge topic clusters" className="bg-[#F7F1E8] px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {treatmentHubs.map((hub) => (
            <Link key={hub.slug} href={`/treatments/${hub.slug}`} className="border-t border-[#151515]/15 py-5 text-sm font-extrabold text-[#151515] transition hover:border-[#B78A4A]">
              {hub.label} guides and treatments
            </Link>
          ))}
        </div>
      </nav>
      <HairPlanningLibrary articles={articles} />
      <section className="bg-[#FBF7EF] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/knowledge/${article.slug}`}
              className="group flex min-h-96 flex-col rounded-[2rem] border border-[#151515]/10 bg-white/58 p-6 shadow-[0_24px_80px_rgba(21,21,21,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#B78A4A]/45"
            >
              {article.image ? (
                <div className="relative mb-6 h-48 overflow-hidden rounded-[1.45rem] bg-[var(--mist)]">
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              ) : null}
              <div className="mb-12 flex items-center justify-between">
                <span className="min-w-0 text-xs font-bold uppercase tracking-normal text-[#151515]/52">
                  {article.category}
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#B78A4A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h2 className="font-serif text-2xl leading-tight text-[#151515]">
                {article.title}
              </h2>
              <p className="mt-5 flex-1 text-sm leading-7 text-[#151515]/62">
                {article.excerpt}
              </p>
              <p className="mt-8 text-xs font-bold uppercase tracking-normal text-[#151515]/45">
                {article.authorType === "doctor"
                  ? `Written by Dr. Satyarth Prakash · ${article.readTime}`
                  : article.readTime}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
