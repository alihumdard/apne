"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn, Menu, UserPlus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { publicNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

/** Public navigation: inline from `lg`, a disclosure panel below it. */
export function PublicNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const [isOpen, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav aria-label={t("nav.sidebarLabel")} className="flex-1">
      <button
        type="button"
        onClick={() => setOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="public-nav-panel"
        aria-label={isOpen ? t("common.closeMenu") : t("common.openMenu")}
        className="inline-flex size-11 items-center justify-center rounded-lg text-primary-foreground hover:bg-primary-foreground/10 focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none lg:hidden"
      >
        {isOpen ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      <ul className="hidden items-center gap-1 lg:flex">
        {publicNav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex h-12 items-center rounded-md px-3 text-sm font-semibold transition-colors",
                "focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none",
                isActive(item.href)
                  ? "bg-accent text-accent-foreground"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/10",
              )}
            >
              {t(item.labelKey)}
            </Link>
          </li>
        ))}
      </ul>

      {isOpen ? (
        <div
          id="public-nav-panel"
          className="absolute inset-x-0 top-full border-t border-primary-foreground/10 bg-primary-dark shadow-lg lg:hidden"
        >
          <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
            {publicNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center rounded-md px-3 text-sm font-semibold",
                    isActive(item.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-primary-foreground/90 hover:bg-primary-foreground/10",
                  )}
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2 border-t border-primary-foreground/10 pt-3 pb-3">
              <Link
                href="/connexion"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-primary-foreground/40 text-sm font-semibold text-primary-foreground"
              >
                <LogIn className="size-4" aria-hidden="true" />
                {t("nav.public.login")}
              </Link>
              <Link
                href="/inscription"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-accent-foreground"
              >
                <UserPlus className="size-4" aria-hidden="true" />
                {t("nav.public.register")}
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
