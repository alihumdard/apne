"use client";

import { Check, ChevronDown, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Language control in the header.
 *
 * Version 1 ships French only, so the other entries are shown as coming soon
 * rather than hidden: the architecture calls for a French-first interface with
 * the structure ready for more languages. Adding one means adding its message
 * file and flipping `available` here.
 */
const LANGUAGES = [
  { code: "fr", label: "Français", short: "FR", available: true },
  { code: "en", label: "English", short: "EN", available: false },
  { code: "ha", label: "Hausa", short: "HA", available: false },
] as const;

export function LanguageSwitcher() {
  const t = useTranslations("common");
  const [isOpen, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on an outside click or Escape, as a menu should.
  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={t("language")}
        className="flex cursor-pointer items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        FR
        <ChevronDown
          className={cn(
            "size-4 transition-transform",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen ? (
        <ul
          role="menu"
          className="absolute right-0 z-50 mt-1 min-w-44 rounded-lg border border-border-subtle bg-surface py-1.5 shadow-lg"
        >
          {LANGUAGES.map((language) => (
            <li key={language.code} role="none">
              <button
                type="button"
                role="menuitem"
                disabled={!language.available}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm",
                  language.available
                    ? "cursor-pointer font-semibold text-primary hover:bg-canvas"
                    : "cursor-not-allowed text-muted-foreground",
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="w-6 text-xs font-bold">
                    {language.short}
                  </span>
                  {language.label}
                </span>

                {language.available ? (
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                ) : (
                  <span className="flex items-center gap-1 text-[11px]">
                    <Clock className="size-3 shrink-0" aria-hidden="true" />
                    {t("comingSoon")}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
