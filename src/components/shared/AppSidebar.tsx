"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";

import { ChevronDown, ExternalLink, Globe, LogOut } from "lucide-react";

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
 * A heading over a run of related entries.
 *
 * Eleven entries in one flat column read as a list to search rather
 * than a structure to navigate. The heading is quiet on purpose: it
 * labels the run below it and should never compete with the entries
 * themselves.
 *
 * It is presentational — the entries it labels are already a list, and
 * announcing a second heading level inside that list would only add
 * noise for a screen reader.
 */
function NavHeading({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="mt-5 mb-1.5 block px-3 text-[11px] font-bold tracking-[0.08em] text-sidebar-foreground/45 uppercase first:mt-0"
    >
      {label}
    </span>
  );
}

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

  // A section opens on its own once the reader is inside it, and can then
  // be closed again; null means "follow the address".
  const [toggled, setToggled] = useState<string | null>(null);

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
        <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface p-1">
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
          {allowed.map((item, index) => {
            const Icon = item.icon;
            // A heading is drawn when the group changes from the entry
            // before it. Comparing against the previous *visible* entry
            // rather than the configured one means a group whose items
            // are all hidden from this role leaves no stray heading.
            const heading =
              item.group && item.group !== allowed[index - 1]?.group
                ? item.group
                : null;
            const section = item.href.split("/").slice(0, 3).join("/");
            const inSection =
              item.children !== undefined &&
              (pathname === item.href || pathname.startsWith(`${section}/`));

            // Inside the section it starts open; a click then closes or
            // reopens it, so the reader is not stuck with it either way.
            const isOpen = toggled === null ? inSection : toggled === item.href;

            // A parent is current only when its own screen is open and the
            // list is folded away; with the list showing, the child row
            // carries the highlight and two would claim the same place.
            const isActive = item.children
              ? pathname === item.href && !isOpen
              : item.href === activeHref;

            const rowClass = cn(
              "flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition-colors",
              "focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none",
              isActive || (item.children && inSection && !isOpen)
                ? "bg-sidebar-active font-bold text-accent-foreground"
                : "text-sidebar-foreground/90 hover:bg-sidebar-foreground/10",
            );

            if (item.children) {
              return (
                <li key={item.href}>
                  {heading ? <NavHeading label={t(heading)} /> : null}
                  {/* The row still opens its own screen; only the chevron
                      folds the section, so reaching the section and
                      browsing it are not the same click. */}
                  <div className={cn(rowClass, "gap-0 pr-1")}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none"
                    >
                      <Icon className="size-5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{t(item.labelKey)}</span>
                    </Link>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={t(item.labelKey)}
                      onClick={() => setToggled(isOpen ? "" : item.href)}
                      className="ml-1 flex size-7 shrink-0 items-center justify-center rounded-md hover:bg-sidebar-foreground/15 focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-300 ease-in-out motion-reduce:transition-none",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Height cannot be transitioned from auto, so the list
                      sits in a grid row that animates between 0fr and 1fr
                      and the content keeps its natural height. */}
                  <div
                    className={cn(
                      // Only the row is animated. Fading at the same time
                      // emptied the panel before it had finished folding,
                      // which read as a jump rather than a close.
                      "grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-1 ml-[1.65rem] space-y-0.5 pl-1">
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onNavigate}
                              // Skipped by keyboard and screen readers while
                              // the section is closed, since it is still in
                              // the document rather than unmounted.
                              tabIndex={isOpen ? undefined : -1}
                              aria-hidden={isOpen ? undefined : true}
                              aria-current={childActive ? "page" : undefined}
                              className={cn(
                                "flex min-h-9 items-center gap-2.5 rounded-md px-3 py-1.5 text-[13px] leading-5 transition-colors",
                                "focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none",
                                childActive
                                  ? "bg-sidebar-active font-bold text-accent-foreground"
                                  : "text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground",
                              )}
                            >
                              {/* A dot per child, so the indent reads as a
                                  list belonging to the row above rather
                                  than as entries that lost their icon. */}
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "size-1.5 shrink-0 rounded-full transition-colors",
                                  childActive
                                    ? "bg-accent-foreground"
                                    : "bg-sidebar-foreground/40",
                                )}
                              />
                              <span className="truncate">{t(child.labelKey)}</span>
                            </Link>
                          </li>
                        );
                      })}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li key={item.href}>
                {heading ? <NavHeading label={t(heading)} /> : null}
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={rowClass}
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t(item.labelKey)}</span>
                </Link>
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

        {/* Who is signed in, and the way out — on two rows rather than
            one. Sharing a row, the sign-out was a bare icon pressed
            against a name it had nothing to do with, and read as part
            of the name badge instead of as a button. */}
        <div className="border-t border-sidebar-foreground/10 px-3 pt-3 pb-3">
          <div className="flex items-center gap-3 px-1">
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
          </div>

          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-sidebar-foreground/20 px-3 py-2 text-sm font-semibold text-sidebar-foreground/90 transition-colors hover:border-transparent hover:bg-status-danger hover:text-white focus-visible:ring-2 focus-visible:ring-sidebar-foreground/60 focus-visible:outline-none disabled:cursor-default disabled:opacity-60"
          >
            <LogOut className="size-4 shrink-0" aria-hidden="true" />
            {logout.isPending ? t("common.loading") : t("nav.logout")}
          </button>
        </div>
      </div>
    </div>
  );
}
