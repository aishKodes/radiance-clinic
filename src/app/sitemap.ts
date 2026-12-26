import { decemberFeatures, issueDate } from "@/data/december-features.generated";
import type { MetadataRoute } from "next";
import {
  getArticleStaticParams,
  getReviewStaticParams,
  getSeoIndex,
  getTreatmentStaticParams,
} from "@/data/site";
import {
  categoryHubRoutes,
  concernHubRoutes,
  coreIndexableRoutes,
  localLandingRouteSet,
  localLandingRoutes,
} from "@/lib/seo-routes";
import { approvedConcerns, doctorAnswers } from "@/data/concern-library";
import { approvedPatientGuidance, patientGuidanceReleaseDate } from "@/data/approved-patient-guidance";
import { indexableLocationPages } from "@/data/location-pages";
import { outstationGuidePath, outstationGuides } from "@/data/outstation-guides";
import { indexableResultCases } from "@/data/result-cases";
import { hairVideoWatchPages } from "@/data/video-watch-pages";
import { absoluteUrl } from "@/lib/seo-config";
import { isIndexableRoute, normalizeRoutePath } from "@/lib/indexability";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [...coreIndexableRoutes, ...categoryHubRoutes, ...concernHubRoutes, ...localLandingRoutes];
  const locationRoutes = [
    ...indexableLocationPages.map((page) => `/${page.slug}`),
    ...outstationGuides.map((guide) => outstationGuidePath(guide.slug)),
  ];
  const resultRoutes = indexableResultCases.map((item) => `/results/${item.category}/${item.slug}`);
  const concernRoutes = approvedConcerns.map((item) => `/concerns/${item.categorySlug}/${item.slug}`);
  const answerRoutes = doctorAnswers
    .filter((answer) => answer.indexable && answer.status === "APPROVED" && answer.reviewedBy && (answer.reviewedAt || answer.reviewEvidence))
    .map((answer) => `/doctor-answers/${answer.slug}`);
  const videoRoutes = hairVideoWatchPages.map((page) => `/videos/${page.slug}`);

  const [
    treatmentParams,
    articleParams,
    reviewParams,
    seoIndex,
  ] = await Promise.all([
    getTreatmentStaticParams(),
    getArticleStaticParams(),
    getReviewStaticParams(),
    getSeoIndex(),
  ]);

  const treatmentRoutes = treatmentParams.map(
    (treatment) => `/treatments/${treatment.cluster}/${treatment.slug}`,
  );
  const articleRoutes = articleParams.map(
    (article) => `/knowledge/${article.slug}`,
  );
  const reviewRoutes = reviewParams.map((review) => `/reviews/${review.slug}`);
  const seoRoutes = [
    ...(seoIndex.staticRoutes || []).filter(
      (route) => normalizeRoutePath(route) !== "/conditions" && !normalizeRoutePath(route).startsWith("/conditions/"),
    ),
    ...seoIndex.treatments.map((item) => item.url),
    ...seoIndex.articles.map((item) => item.url),
    ...seoIndex.reviews.map((item) => item.url),
    ...seoIndex.reviews.map((item) => item.categoryUrl).filter(Boolean),
  ] as string[];

  const routes = Array.from(
    new Set(
      [
        ...staticRoutes,
        ...locationRoutes,
        ...resultRoutes,
        ...concernRoutes,
        ...answerRoutes,
        ...videoRoutes,
        ...treatmentRoutes,
        ...articleRoutes,
        ...reviewRoutes,
        ...seoRoutes,
      ].map(normalizeRoutePath).filter(isIndexableRoute),
    ),
  );

  const updatedAtByRoute = new Map<string, string>();
  for (const item of [
    ...seoIndex.treatments,
    ...seoIndex.conditions,
    ...seoIndex.articles,
    ...seoIndex.reviews,
  ]) {
    if (item.updatedAt) updatedAtByRoute.set(normalizeRoutePath(item.url), item.updatedAt);
  }
  for (const path of Object.keys(approvedPatientGuidance)) {
    updatedAtByRoute.set(path, patientGuidanceReleaseDate);
  }

  for (const path of ["/", "/hair-loss-treatment-odisha", "/hair-loss-clinic-bhubaneswar", "/treatments", "/locations", "/contact", "/botox-treatment-bhubaneswar"]) {
    updatedAtByRoute.set(path, "2026-12-25");
  }

  updatedAtByRoute.set("/knowledge", issueDate);
  for (const article of decemberFeatures) {
    updatedAtByRoute.set(`/knowledge/${article.slug}`, issueDate);
  }
  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: updatedAtByRoute.get(route),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : localLandingRouteSet.has(route) ? 0.9 : 0.8,
  }));
}
