"use client";

export type RadianceAnalyticsEvent =
  | "search_started"
  | "search_query_submitted"
  | "search_result_clicked"
  | "no_results"
  | "question_submitted"
  | "related_question_clicked"
  | "treatment_clicked"
  | "consultation_clicked"
  | "video_played"
  | RadianceConversionEvent;

export type RadianceConversionEvent =
  | "call_click"
  | "whatsapp_click"
  | "hair_call_click"
  | "hair_whatsapp_click"
  | "hair_booking_start"
  | "book_appointment_click"
  | "booking_start"
  | "booking_submission"
  | "treatment_cta_click"
  | "doctor_answer_click"
  | "video_play"
  | "case_click";

export type ConversionEventParameters = {
  path: string;
  page_type: string;
  topic?: string;
};

const hairEvents: Partial<
  Record<RadianceConversionEvent, RadianceConversionEvent>
> = {
  call_click: "hair_call_click",
  whatsapp_click: "hair_whatsapp_click",
  booking_start: "hair_booking_start",
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    radianceAnalyticsConfigured?: string;
  }
}

export function trackEvent(
  name: RadianceAnalyticsEvent,
  parameters: Record<string, string | number | boolean | undefined> = {},
) {
  if (typeof window === "undefined") return;
  // Queue the first CTA even when the deferred analytics script is not loaded.
  window.dataLayer ||= [];
  window.gtag ||= function () {
    // Match Google's pre-load command queue format.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  const safeParameters = Object.fromEntries(
    Object.entries(parameters).filter(([, value]) => value !== undefined),
  );
  window.gtag("event", name, safeParameters);
}

export function initializeAnalyticsQueue(measurementId: string) {
  if (
    typeof window === "undefined" ||
    window.radianceAnalyticsConfigured === measurementId
  )
    return;
  window.dataLayer ||= [];
  window.gtag ||= function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
  window.radianceAnalyticsConfigured = measurementId;
}

export function trackConversionEvent(
  name: RadianceConversionEvent,
  parameters: ConversionEventParameters,
) {
  rememberLeadAttribution();
  const hairEnquiry =
    parameters.topic &&
    /hair|alopecia/i.test(parameters.topic) &&
    !/laser/i.test(parameters.topic);
  const eventName = (hairEnquiry && hairEvents[name]) || name;

  trackEvent(eventName, {
    path: parameters.path,
    page_type: parameters.page_type,
    topic: parameters.topic,
    referral_source: getAttributionSource(),
    lead_channel: eventName.endsWith("call_click")
      ? "phone"
      : eventName.endsWith("whatsapp_click")
        ? "whatsapp"
        : eventName === "booking_submission"
          ? "callback_request"
          : undefined,
    article_slug: parameters.path.startsWith("/knowledge/")
      ? parameters.path.slice("/knowledge/".length)
      : undefined,
    landing_path: readLeadAttribution()?.landingPath,
  });
}

type LeadAttribution = { landingPath: string; source: string };
const leadAttributionKey = "radiance:lead-attribution";

function readLeadAttribution(): LeadAttribution | undefined {
  try {
    const value = JSON.parse(
      window.sessionStorage.getItem(leadAttributionKey) || "null",
    );
    return typeof value?.landingPath === "string" &&
      typeof value?.source === "string"
      ? value
      : undefined;
  } catch {
    return undefined;
  }
}

export function rememberLeadAttribution() {
  if (typeof window === "undefined") return;
  try {
    const entry = taggedAttributionSource();
    const previous = readLeadAttribution();
    if (previous && (!entry || entry === "tagged_referral" || previous.source === entry)) return;
    window.sessionStorage.setItem(
      leadAttributionKey,
      JSON.stringify({
        landingPath: window.location.pathname,
        source: entry || currentAttributionSource() || "direct",
      }),
    );
  } catch {
    /* Storage can be disabled without blocking a consultation. */
  }
}

function getAttributionSource() {
  if (typeof window === "undefined") return undefined;
  return readLeadAttribution()?.source || currentAttributionSource();
}

function currentAttributionSource() {
  if (typeof window === "undefined") return undefined;

  const entry = taggedAttributionSource();
  if (entry) return entry;

  try {
    const referringHost = document.referrer
      ? new URL(document.referrer).hostname.toLowerCase()
      : undefined;

    return referringHost ? knownSource(referringHost) || "referral" : undefined;
  } catch {
    return undefined;
  }
}

function taggedAttributionSource() {
  const query = new URLSearchParams(window.location.search);
  const utmSource = query.get("utm_source")?.trim().toLowerCase();
  if (
    utmSource === "google_business_profile" ||
    (utmSource === "google" && query.get("utm_campaign") === "gbp")
  )
    return "google_business_profile";
  return utmSource ? knownSource(utmSource) || "tagged_referral" : undefined;
}

function knownSource(input: string) {
  const source = input.replace(/^www\./, "");
  if (/^google(?:\.(?:com|co\.in|in))?$/.test(source)) return "google";
  if (/^bing(?:\.com)?$/.test(source)) return "bing";
  if (/^(?:chatgpt(?:\.com)?|chat\.openai\.com)$/.test(source))
    return "chatgpt";
  if (/^(?:gemini|gemini\.google\.com)$/.test(source)) return "gemini";
  if (/^perplexity(?:\.ai)?$/.test(source)) return "perplexity";
  if (/^(?:copilot|copilot\.microsoft\.com)$/.test(source)) return "copilot";
  if (/^(?:youtube|youtu\.be|youtube\.com)$/.test(source)) return "youtube";
  if (
    /^(?:facebook|instagram|meta|(?:[lm]\.)?facebook\.com|(?:l\.)?instagram\.com)$/.test(
      source,
    )
  )
    return "meta";
  return undefined;
}

export function privateQueryMetrics(query: string) {
  const normalized = query.trim().replace(/\s+/g, " ");
  return {
    query_length: Math.min(normalized.length, 200),
    token_count: normalized ? Math.min(normalized.split(" ").length, 20) : 0,
  };
}
