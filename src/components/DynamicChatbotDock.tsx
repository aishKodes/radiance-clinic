"use client";

import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import type { AssistantSettings, ClinicSettings } from "@/types/cms";

const ChatbotDock = dynamic(
  () => import("@/components/ChatbotDock").then((mod) => mod.ChatbotDock),
  { ssr: false },
);

export function DynamicChatbotDock({
  settings,
  clinic,
  callbackEnabled,
}: {
  settings: AssistantSettings;
  clinic: Pick<ClinicSettings, "phone" | "whatsapp">;
  callbackEnabled: boolean;
}) {
  const pathname = usePathname();
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const openChat = () => {
      setStarted(true);
      setOpen(true);
    };
    window.addEventListener("radiance:open-chat", openChat);
    return () => window.removeEventListener("radiance:open-chat", openChat);
  }, []);

  function closeChat() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  if (pathname?.startsWith("/knowledge/") || pathname === "/knowledge") return null;

  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-[60] sm:right-6 lg:bottom-8 lg:left-6 lg:right-auto">
      {started ? (
        <ChatbotDock
          settings={settings}
          clinic={clinic}
          callbackEnabled={callbackEnabled}
          open={open}
          onClose={closeChat}
        />
      ) : null}
      <button
        ref={launcher}
        type="button"
        onClick={() => {
          setStarted(true);
          setOpen((value) => !value);
        }}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-[rgba(15,16,22,0.92)] p-0 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_70px_rgba(15,16,22,0.24)] transition hover:shadow-[0_22px_80px_rgba(15,16,22,0.3)] sm:h-auto sm:w-auto sm:min-h-12 sm:gap-2 sm:px-3.5 sm:py-3"
        aria-expanded={open}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(135deg,var(--aqua),var(--bronze))]">
          {open ? (
            <X className="h-4 w-4" />
          ) : (
            <MessageCircle className="h-4 w-4" />
          )}
        </span>
        <span className="sr-only sm:not-sr-only">
          {open ? "Close chat" : "Chat Now"}
        </span>
      </button>
    </div>
  );
}
