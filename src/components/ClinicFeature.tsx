import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  featureBySlug,
  type Feature,
} from "@/data/december-features.generated";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, webPageJsonLd } from "@/lib/schema";
import styles from "./ClinicFeature.module.css";

function withCitations(text: string, count: number) {
  return text.split(/(\[\d+\])/).map((part, i) => {
    const n = Number(part.slice(1, -1));
    return /^\[\d+\]$/.test(part) && n > 0 && n <= count ? (
      <sup key={i}>
        <a href={`#source-${n}`} aria-label={`Source ${n}`}>
          {part}
        </a>
      </sup>
    ) : (
      part
    );
  });
}

export function ClinicFeature({ story }: { story: Feature }) {
  const path = "/knowledge/" + story.slug;
  const hair = story.category.startsWith("Hair");
  const references = story.references ?? [];
  const related = story.relatedArticles
    ?.map((slug) => featureBySlug.get(slug))
    .filter((s) => s !== undefined);
  return (
    <>
      <JsonLd data={articleJsonLd(story)} />
      <JsonLd
        data={webPageJsonLd({
          title: story.title,
          description: story.excerpt,
          path,
          collectionPath: "/knowledge",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Knowledge", path: "/knowledge" },
          { name: story.title, path },
        ])}
      />
      <div className={styles.paper}>
        <nav aria-label="Article navigation" className={styles.mast}>
          <Link href="/" className={styles.brand}>
            Radiance Clinics
          </Link>
          <Link href="/knowledge" className={styles.back}>
            <ArrowLeft size={15} aria-hidden="true" />
            All articles
          </Link>
        </nav>
        <article className={styles.story}>
          <header>
            <p className={styles.kicker}>{story.category}</p>
            <h1>{story.title}</h1>
            <p className={styles.deck}>{story.excerpt}</p>
            <div className={styles.byline}>
              <Link href="/editorial-policy">{story.authorName}</Link>
              <span>
                <time dateTime={story.publishedAt}>26 December 2026</time> ·{" "}
                {story.readTime}
              </span>
            </div>
          </header>
          <div className={styles.copy}>
            {story.content.map((block, i) => {
              if (block.type === "heading") {
                const Heading = block.level === 2 ? "h2" : "h3";
                return <Heading key={i}>{block.text}</Heading>;
              }
              if (block.type === "list") {
                const List = block.ordered ? "ol" : "ul";
                return (
                  <List key={i}>
                    {block.items.map((text, j) => (
                      <li key={j}>{withCitations(text, references.length)}</li>
                    ))}
                  </List>
                );
              }
              return (
                <p
                  key={i}
                  className={
                    /^(Source|Reference):/.test(block.text)
                      ? styles.note
                      : undefined
                  }
                >
                  {withCitations(block.text, references.length)}
                </p>
              );
            })}
          </div>
          <footer className={styles.sources}>
            <h2>Sources and further reading</h2>
            <ol>
              {references.map(({ href, label }, i) => (
                <li key={href} id={`source-${i + 1}`}>
                  <a href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
            <p>{story.notice}</p>
          </footer>
        </article>
        <nav className={styles.more} aria-label="Continue reading">
          <h2>Read next</h2>
          {related?.map((item) => (
            <Link key={item.slug} href={`/knowledge/${item.slug}`}>
              {item.title}
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          ))}
          <div>
            <Link href={story.primaryCommercialOwner}>
              {hair
                ? story.primaryCommercialOwner.includes("transplant")
                  ? "Hair transplant consultations"
                  : "Hair and scalp consultations"
                : "Skin consultations in Bhubaneswar"}
            </Link>
            <Link
              href={
                hair ? "/hair-loss-treatment-odisha" : "/locations#plan-visit"
              }
            >
              Plan a visit from Odisha
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
