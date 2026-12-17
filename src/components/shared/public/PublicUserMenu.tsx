"use client";

import { ChevronDown, LogOut, UserCircle, UserPlus } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { ROLE_HOME } from "@/config/roles";
import { useLogout } from "@/features/auth/hooks";
import { useSession } from "@/features/auth/session-provider";
import { getStoredToken } from "@/lib/api/token";
import { cn } from "@/lib/utils";

/**
 * Who is reading, in the public header.
 *
 * The header offered "Espace membre" and "S'inscrire" to everyone,
 * signed in or not: somebody who had just applied to an offer was
 * invited to create an account. It now says their name, and takes them
 * to the space their role belongs to.
 *
 * A client component because the public pages are prerendered and this
 * part cannot be.
 */
export function PublicUserMenu() {
  const t = useTranslations();
  const { session, isHydrated } = useSession();
  const logout = useLogout();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on a click anywhere else, and on Escape.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // The session object always exists — it has a default — so being
  // signed in is the presence of a token, not of a session.
  const signedIn = isHydrated && getStoredToken() !== null;

  if (!signedIn) {
    return (
      <>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="rounded-full text-primary-foreground hover:bg-white/15"
        >
          <Link href="/connexion">
            <UserCircle aria-hidden="true" />
            {t("nav.public.memberSpace")}
          </Link>
        </Button>
        <Button asChild variant="accent" size="sm" className="rounded-full">
          <Link href="/inscription">
            <UserPlus aria-hidden="true" />
            {t("nav.public.register")}
          </Link>
        </Button>
      </>
    );
  }

  const home = ROLE_HOME[session.role] ?? "/";
  const initials =
    `${session.prenom.charAt(0)}${session.nom.charAt(0)}`.toUpperCase();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((current) => !current)}
        className="flex cursor-pointer items-center gap-2 rounded-full py-1 pr-2 pl-1 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-xs font-bold">
          {initials}
        </span>
        <span className="max-w-32 truncate">{session.prenom}</span>
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border-subtle bg-surface py-1 text-foreground shadow-lg"
        >
          <p className="border-b border-border-subtle px-3 py-2">
            <span className="block truncate text-sm font-semibold text-primary-dark">
              {session.prenom} {session.nom}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              {t(`roles.${session.role}`)}
            </span>
          </p>

          <Link
            href={home}
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm hover:bg-canvas focus-visible:bg-canvas focus-visible:outline-none"
          >
            {t("nav.public.mySpace")}
          </Link>

          <button
            type="button"
            role="menuitem"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
            className="flex w-full cursor-pointer items-center gap-2 border-t border-border-subtle px-3 py-2 text-left text-sm text-status-danger hover:bg-canvas focus-visible:bg-canvas focus-visible:outline-none disabled:opacity-50"
          >
            <LogOut className="size-4" aria-hidden="true" />
            {t("nav.logout")}
          </button>
        </div>
      ) : null}
    </div>
  );
}
