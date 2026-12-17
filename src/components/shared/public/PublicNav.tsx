"use client";

import { AnchorLink } from "@/components/shared/public/AnchorLink";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  LogOut,
  Mail,
  Menu,
  Phone,
  UserCircle,
  UserPlus,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { publicNav } from "@/config/navigation";
import { ROLE_HOME } from "@/config/roles";
import { useLogout } from "@/features/auth/hooks";
import { useSession } from "@/features/auth/session-provider";
import { getStoredToken } from "@/lib/api/token";
import { siteSettings } from "@/config/settings";
import { cn } from "@/lib/utils";

/**
 * Public navigation following the artwork: inline from `lg` with the active
 * item underlined in orange, and a disclosure panel below that width.
 */
export function PublicNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const [isOpen, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { session, isHydrated } = useSession();
  const logout = useLogout();

  // The session object always exists — it has a default — so being
  // signed in is the presence of a token, not of a session.
  const signedIn = isHydrated && getStoredToken() !== null;

  // While the drawer is open the page behind it must not scroll, and Escape
  // should close it like any other dialog.
  useEffect(() => {
    if (!isOpen) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  // usePathname() never carries a hash, so an anchor item can only be judged
  // by which section is actually in view. Observed rather than measured on
  // every scroll event, so it costs nothing while the reader moves.
  const [visibleSection, setVisibleSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = publicNav
      .map((item) => item.href.split("#")[1])
      .filter((id): id is string => Boolean(id))
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (inView) setVisibleSection(inView.target.id);
      },
      // The band just under the sticky header is what counts as "in view".
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (href: string) => {
    const [path, hash] = href.split("#");

    if (hash) {
      return pathname === "/" && visibleSection === hash;
    }

    // "Accueil" is active at the top of the homepage, before any section
    // has come into view.
    if (href === "/") {
      return pathname === "/" && visibleSection === null;
    }

    return pathname.startsWith(path);
  };

  /** A parent is active when the page itself or one of its children matches. */
  const isBranchActive = (item: (typeof publicNav)[number]) =>
    isActive(item.href) ||
    ("children" in item &&
      item.children?.some((child) => isActive(child.href)));

  return (
    <nav aria-label={t("nav.sidebarLabel")} className="flex flex-1 justify-end lg:block">
      <button
        type="button"
        onClick={() => setOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="public-nav-panel"
        aria-label={isOpen ? t("common.closeMenu") : t("common.openMenu")}
        className="ml-auto inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-primary-foreground hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:hidden"
      >
        {isOpen ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      <ul className="hidden items-center gap-2 lg:flex">
        {publicNav.map((item) => {
          const active = isBranchActive(item);
          const children = "children" in item ? item.children : undefined;

          if (!children) {
            return (
              <li key={item.href}>
                <AnchorLink
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-10 cursor-pointer items-center rounded-lg px-3.5 text-[0.9rem] font-semibold transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                    active
                      ? "bg-white/20 text-primary-foreground"
                      : "text-primary-foreground/85 hover:bg-white/10 hover:text-primary-foreground",
                  )}
                >
                  {t(item.labelKey)}
                </AnchorLink>
              </li>
            );
          }

          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.href)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((current) =>
                    current === item.href ? null : item.href,
                  )
                }
                aria-expanded={openMenu === item.href}
                className={cn(
                  "flex h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-[0.9rem] font-semibold transition-colors",
                  "focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                  active
                    ? "bg-white/20 text-primary-foreground"
                    : "text-primary-foreground/85 hover:bg-white/10 hover:text-primary-foreground",
                )}
              >
                {t(item.labelKey)}
                <ChevronDown className="size-4" aria-hidden="true" />
              </button>

              {openMenu === item.href ? (
                <ul className="absolute top-full left-0 z-50 min-w-56 rounded-lg border border-border-subtle bg-surface py-1.5 shadow-lg">
                  {children.map((child) => (
                    <li key={child.href}>
                      <AnchorLink
                        href={child.href}
                        onClick={() => setOpenMenu(null)}
                        className="block px-4 py-2.5 text-sm font-medium text-foreground hover:bg-canvas hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        {t(child.labelKey)}
                      </AnchorLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>

      {isOpen ? (
        <>
          {/* Dismisses the drawer by tapping away from it. */}
          <button
            type="button"
            aria-label={t("common.closeMenu")}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-black/40 lg:hidden"
          />

          <div
            id="public-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.sidebarLabel")}
            className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-xs flex-col bg-surface shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
              <span className="text-sm font-extrabold tracking-tight text-primary">
                {siteSettings.agencyShortName}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("common.closeMenu")}
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-primary-dark hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* The drawer carries its own scroll, so a long menu never
                moves the page beneath it. */}
            <ul className="flex-1 overflow-y-auto px-3 py-2">
              {publicNav.map((item) => {
                const children = "children" in item ? item.children : undefined;
                const isExpanded = openMenu === item.href;

                return (
                  <li key={item.href}>
                    {children ? (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(isExpanded ? null : item.href)
                        }
                        aria-expanded={isExpanded}
                        className={cn(
                          "flex h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 text-left text-sm font-semibold",
                          isBranchActive(item)
                            ? "bg-accent-subtle text-accent"
                            : "text-foreground hover:bg-canvas",
                        )}
                      >
                        {t(item.labelKey)}
                        <ChevronDown
                          className={cn(
                            "size-4 shrink-0 transition-transform",
                            isExpanded && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <AnchorLink
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex h-12 items-center rounded-lg px-3 text-sm font-semibold",
                          isActive(item.href)
                            ? "bg-accent-subtle text-accent"
                            : "text-foreground hover:bg-canvas",
                        )}
                      >
                        {t(item.labelKey)}
                      </AnchorLink>
                    )}
                    {children && isExpanded ? (
                      <ul className="mb-1 ml-4 border-l border-border-subtle pl-3">
                        {children.map((child) => (
                          <li key={child.href}>
                            <AnchorLink
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className="flex h-10 items-center text-sm text-muted-foreground hover:text-primary"
                            >
                              {t(child.labelKey)}
                            </AnchorLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}

              {/* Inside the list, so they scroll with it and the last one
                  never presses against the phone's own bar. */}
              <li className="mt-3 space-y-2 border-t border-border-subtle pt-4">
                {signedIn ? (
                  // Signed in, the drawer says so and offers the space
                  // this account belongs to, as the header does.
                  <>
                    <p className="px-1 pb-1">
                      <span className="block truncate text-sm font-semibold text-primary-dark">
                        {session.prenom} {session.nom}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {t(`roles.${session.role}`)}
                      </span>
                    </p>
                    <AnchorLink
                      href={ROLE_HOME[session.role] ?? "/"}
                      onClick={() => setOpen(false)}
                      className="flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-accent-foreground"
                    >
                      <UserCircle className="size-4" aria-hidden="true" />
                      {t("nav.public.mySpace")}
                    </AnchorLink>
                    <button
                      type="button"
                      disabled={logout.isPending}
                      onClick={() => logout.mutate()}
                      className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-status-danger text-sm font-semibold text-status-danger disabled:opacity-50"
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      {t("nav.logout")}
                    </button>
                  </>
                ) : (
                  <>
                    <AnchorLink
                      href="/connexion"
                      onClick={() => setOpen(false)}
                      className="flex h-11 items-center justify-center gap-2 rounded-full border border-primary text-sm font-semibold text-primary"
                    >
                      <UserCircle className="size-4" aria-hidden="true" />
                      {t("nav.public.memberSpace")}
                    </AnchorLink>
                    <AnchorLink
                      href="/inscription"
                      onClick={() => setOpen(false)}
                      className="flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-accent-foreground"
                    >
                      <UserPlus className="size-4" aria-hidden="true" />
                      {t("nav.public.register")}
                    </AnchorLink>
                  </>
                )}
              </li>

              <li className="mt-4 space-y-2 border-t border-border-subtle px-3 pt-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-[0.8rem] text-muted-foreground">
                <a
                  href={`mailto:${siteSettings.contact.email}`}
                  className="flex items-center gap-2 hover:text-primary"
                >
                  <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {siteSettings.contact.email}
                </a>
                <a
                  href={`tel:${siteSettings.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 hover:text-primary"
                >
                  <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {siteSettings.contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </>
      ) : null}
    </nav>
  );
}
