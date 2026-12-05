"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { LogOut } from "lucide-react";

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
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Signing out was reachable from no screen at all. It sits above
          the monument so it is the last thing in the list, not lost among
          the sections. */}
      <div className="border-t border-sidebar-foreground/10 px-3 py-3">
        <button
          type="button"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
          className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-sidebar-foreground/90 transition-colors hover:bg-sidebar-foreground/10 focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none disabled:opacity-60"
        >
          <LogOut className="size-5 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("nav.logout")}</span>
        </button>
      </div>

      <Monument />
    </div>
  );
}

/** Decorative monument illustration anchored at the foot of the sidebar. */
function Monument() {
  return (
    <svg
      aria-hidden="true"
      className="h-28 w-full shrink-0 text-sidebar-foreground/10"
      viewBox="0 0 160 112"
      preserveAspectRatio="xMidYMax meet"
      fill="currentColor"
    >
      <path d="M80 8l6 26 10 10-10 6 8 30-14 8-14-8 8-30-10-6 10-10z" />
      <path d="M66 88h28l6 24H60z" />
      <rect x="40" y="104" width="80" height="8" rx="2" />
    </svg>
  );
}
