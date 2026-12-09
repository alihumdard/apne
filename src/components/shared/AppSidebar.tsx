"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { ExternalLink, Globe, LogOut } from "lucide-react";

import { useLogout } from "@/features/auth/hooks";
import { useSession } from "@/features/auth/session-provider";
import {
  activeNavHref,
  NAV_SETS,
  visibleNav,
  type NavKey,
} from "@/config/navigation";
import { siteSettings } from "@/config/settings";
import { cn } from "@/lib/utils";

/**
 * Dark green sidebar with the active item in orange and the monument motif at
 * the bottom, per the design system.
 *
 * Entries are filtered by role, so a Ministry Representative never sees staff
 * sections they cannot act on. The server stays the authority on permissions.
 */
export function AppSidebar({
  navKey,
  subtitle,
  onNavigate,
  className,
}: {
  navKey: NavKey;
  subtitle?: string;
  /** Called after a link is followed, so a mobile drawer can close itself. */
  onNavigate?: () => void;
  className?: string;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  const { session } = useSession();
  const logout = useLogout();

  const initials =
    `${session.prenom.charAt(0)}${session.nom.charAt(0)}`.toUpperCase();

  const allowed = visibleNav(NAV_SETS[navKey](), session.role);
  const activeHref = activeNavHref(allowed, pathname);

  return (
    <div
      className={cn(
        "flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <Link
        href="/"
        className="flex items-center gap-3 border-b border-sidebar-foreground/10 px-4 py-4 focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none"
      >
        <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface p-1">
          <Image
            src={siteSettings.logo.src}
            alt=""
            width={48}
            height={48}
            className="size-full object-contain"
          />
        </span>
        <span className="min-w-0">
          <span className="block font-extrabold">
            {siteSettings.agencyShortName}
          </span>
          <span className="block truncate text-xs text-sidebar-foreground/70">
            {subtitle ?? t(`roles.${session.role}`)}
          </span>
        </span>
      </Link>

      <nav
        aria-label={t("nav.sidebarLabel")}
        className="flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="space-y-1">
          {allowed.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === activeHref;
            // A section opens once the reader is inside it, rather than
            // needing a click of its own to reveal where they already are.
            const section = item.href.split("/").slice(0, 3).join("/");
            const isOpen =
              item.children !== undefined && pathname.startsWith(`${section}/`);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none",
                    isActive
                      ? "bg-sidebar-active font-bold text-accent-foreground"
                      : "text-sidebar-foreground/90 hover:bg-sidebar-foreground/10",
                  )}
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t(item.labelKey)}</span>
                </Link>

                {isOpen && item.children ? (
                  <ul className="mt-1 ml-5 space-y-0.5 border-l border-sidebar-foreground/20 pl-3">
                    {item.children.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onNavigate}
                            aria-current={childActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-9 items-center rounded-lg px-3 py-1.5 text-[13px] leading-5 transition-colors",
                              "focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none",
                              childActive
                                ? "bg-sidebar-foreground/15 font-bold text-accent-foreground"
                                : "text-sidebar-foreground/75 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground",
                            )}
                          >
                            {t(child.labelKey)}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* The foot of the sidebar: a way back to the public site, then who
          is signed in with sign-out beside them. The monument sat here and
          took a third of the column for decoration alone. */}
      <div className="mt-auto shrink-0">
        <Link
          href="/"
          className="flex h-11 items-center gap-3 border-t border-sidebar-foreground/10 px-4 text-sm text-sidebar-foreground/90 transition-colors hover:bg-sidebar-foreground/10 focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none"
        >
          <Globe className="size-5 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate">
            {t("nav.backToPublicSite")}
          </span>
          <ExternalLink className="size-4 shrink-0 opacity-60" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-3 border-t border-sidebar-foreground/10 px-4 py-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-foreground/15 text-xs font-bold">
            {initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold">
              {session.prenom} {session.nom}
            </span>
            <span className="block truncate text-xs text-sidebar-foreground/70">
              {t(`roles.${session.role}`)}
            </span>
          </span>
          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            aria-label={t("nav.logout")}
            title={t("nav.logout")}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground/80 transition-colors hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none disabled:opacity-60"
          >
            <LogOut className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
