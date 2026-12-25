"use client";

import { clinicHours } from "@/data/clinic-hours";
import { FormEvent, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  CalendarCheck,
  Loader2,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import type { ClinicSettings, LeadPayload, LeadSource } from "@/types/cms";
import { apiBaseUrl } from "@/lib/api";
import { usePathname } from "next/navigation";
import { normalizedTel } from "@/lib/seo-config";
import {
  pageTypeFromPath,
  topicFromPath,
  whatsappHref,
} from "@/lib/contact-links";
import { trackConversionEvent } from "@/lib/analytics";

type BookingFields = {
  name: string;
  phone: string;
  concern: string;
  preferredDate: string;
  message: string;
};

const initialFields: BookingFields = {
  name: "",
  phone: "",
  concern: "",
  preferredDate: "",
  message: "",
};

export function BookingModal({
  settings,
  callbackEnabled,
}: {
  settings: Pick<ClinicSettings, "phone" | "whatsapp">;
  callbackEnabled: boolean;
}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState<LeadSource>("homepage_booking");
  const [topic, setTopic] = useState<string>();
  const [fields, setFields] = useState<BookingFields>(initialFields);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const opener = useRef<HTMLElement>(null);
  const phoneHref = `tel:${normalizedTel(settings.phone)}`;
  const messageHref = whatsappHref(settings.whatsapp, pathname, topic);
  const eventParameters = {
    path: pathname,
    page_type: pageTypeFromPath(pathname),
    topic: topic || topicFromPath(pathname),
  };

  useEffect(() => {
    const openBooking = (event: Event) => {
      const customEvent = event as CustomEvent<{
        source?: LeadSource;
        topic?: string;
      }>;

      opener.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setSource(customEvent.detail?.source || "homepage_booking");
      setTopic(customEvent.detail?.topic);
      setStatus("idle");
      setError("");
      setOpen(true);
      trackConversionEvent("booking_start", {
        path: pathname,
        page_type: pageTypeFromPath(pathname),
        topic: customEvent.detail?.topic || topicFromPath(pathname),
      });
    };

    window.addEventListener("radiance:open-booking", openBooking);
    return () =>
      window.removeEventListener("radiance:open-booking", openBooking);
  }, [pathname]);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!callbackEnabled || !apiBaseUrl) return;
    if (fields.preferredDate && new Date(fields.preferredDate + "T00:00:00Z").getUTCDay() === 6) {
      setStatus("error");
      setError("The clinic is closed on Saturdays. Please choose Sunday to Friday.");
      return;
    }

    if (!fields.name.trim() || !fields.phone.trim() || !fields.concern.trim()) {
      setStatus("error");
      setError("Please share your name, phone and treatment concern.");
      return;
    }

    setStatus("sending");
    setError("");

    const payload: LeadPayload = {
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      concern: fields.concern.trim(),
      preferred_date: fields.preferredDate || undefined,
      message: fields.message.trim() || undefined,
      source,
      page_url: `${window.location.origin}${pathname}`,
    };

    try {
      const response = await fetch(`${apiBaseUrl}/api/public/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Lead request failed.");
      }

      setStatus("success");
      setFields(initialFields);
      trackConversionEvent("booking_submission", eventParameters);
    } catch {
      setStatus("error");
      setError(
        "We could not send the request right now. Please use WhatsApp or Call Now.",
      );
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-[rgba(15,16,22,0.58)]" />
        <Dialog.Content
          onCloseAutoFocus={(event) => {
            if (!opener.current?.isConnected) return;
            event.preventDefault();
            opener.current.focus();
          }}
          className="fixed left-1/2 top-1/2 z-[81] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/60 bg-[var(--ivory)] p-5 shadow-2xl sm:p-7"
        >
          <Dialog.Close
            type="button"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-[var(--ink)]/10 bg-white/70 text-[var(--ink)] transition hover:bg-white"
            aria-label="Close appointment options"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          <div className="pr-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/10 bg-white/70 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--bronze)]">
              <CalendarCheck className="h-4 w-4" />
              Consultation request
            </div>
            <Dialog.Title className="font-serif text-3xl leading-tight text-[var(--ink)] sm:text-4xl">
              Arrange a consultation
            </Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-6 text-[var(--ink)]/75">
              Call or message the clinic team to check availability and confirm
              your appointment. {clinicHours}
            </Dialog.Description>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={messageHref}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", eventParameters)
              }
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--ink)]/85"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp the clinic
            </a>
            <a
              href={phoneHref}
              onClick={() =>
                trackConversionEvent("call_click", eventParameters)
              }
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--ink)]/20 bg-white px-4 py-3 text-sm font-bold text-[var(--ink)] hover:border-[var(--ink)]/50"
            >
              <Phone className="h-4 w-4" />
              {settings.phone}
            </a>
          </div>

          {callbackEnabled ? (
            <form
              onSubmit={submitLead}
              className="mt-6 grid gap-3 border-t border-[var(--ink)]/10 pt-5"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Name"
                  value={fields.name}
                  onChange={(value) =>
                    setFields((current) => ({ ...current, name: value }))
                  }
                  autoComplete="name"
                />
                <Input
                  label="Phone"
                  value={fields.phone}
                  onChange={(value) =>
                    setFields((current) => ({ ...current, phone: value }))
                  }
                  autoComplete="tel"
                />
              </div>
              <Input
                label="Treatment / concern"
                value={fields.concern}
                onChange={(value) =>
                  setFields((current) => ({ ...current, concern: value }))
                }
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label="Preferred date optional"
                  type="date"
                  value={fields.preferredDate}
                  onChange={(value) =>
                    setFields((current) => ({
                      ...current,
                      preferredDate: value,
                    }))
                  }
                />
                <Input
                  label="Message optional"
                  value={fields.message}
                  onChange={(value) =>
                    setFields((current) => ({ ...current, message: value }))
                  }
                />
              </div>

              {status === "success" ? (
                <p
                  role="status"
                  className="rounded-2xl border border-[var(--aqua)]/30 bg-[var(--aqua)]/10 p-3 text-sm font-bold text-[var(--ink)]"
                >
                  Callback requested. An appointment is not yet confirmed.
                </p>
              ) : null}
              {status === "error" && error ? (
                <p
                  role="alert"
                  className="rounded-2xl border border-[var(--coral)]/30 bg-[var(--coral)]/10 p-3 text-sm font-bold text-[var(--ink)]"
                >
                  {error}
                </p>
              ) : null}

              <div className="mt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-1"
                >
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Request Callback
                </button>
              </div>
            </form>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Input({
  label,
  value,
  onChange,
  autoComplete,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--ink)]/48">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        type={type}
        className="min-h-12 rounded-2xl border border-[var(--ink)]/10 bg-white/76 px-4 py-3 text-sm font-semibold normal-case tracking-normal text-[var(--ink)] outline-none transition placeholder:text-[var(--ink)]/36 focus:border-[var(--aqua)]/70"
      />
    </label>
  );
}
