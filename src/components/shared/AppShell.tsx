"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Suspense, useEffect, useState, type ReactNode } from "react";

import { AppSidebar } from "@/components/shared/AppSidebar";
import { AppTopbar } from "@/components/shared/AppTopbar";
import { Button } from "@/components/ui/button";
import type { NavKey } from "@/config/navigation";

/**
 * Layout shell for the three authenticated zones.
 *
 * The sidebar is fixed from `lg` up and becomes an overlay drawer below it,
 * so the staff workspace stays usable on a tablet in a regional office.
 *
 * Takes a `navKey` rather than the nav array: server layouts render this, and
 * a NavItem carries an icon component that cannot cross the boundary.
 */
export function AppShell({
  navKey,
  subtitle,
  children,
}: {
  navKey: NavKey;
  subtitle?: string;
  children: ReactNode;
}) {
  const t = useTranslations();
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  // Escape closes the drawer; body scroll is locked while it is open.
  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  return (
    <div className="min-h-screen bg-canvas">
      {/* Lets keyboard users jump past the sidebar and top bar. */}
      <a
        href="#contenu"
        className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100]"
      >
        {t("common.skipToContent")}
      </a>
      <aside className="fixed inset-y-0 left-0 z-40 hidden lg:block">
        {/* AppSidebar reads usePathname() for the active item, which cannot be
            prerendered. The fallback holds the layout while it streams. */}
        <Suspense fallback={<SidebarFallback />}>
          <AppSidebar navKey={navKey} subtitle={subtitle} />
        </Suspense>
      </aside>

      {isDrawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/50"
            onClick={() => setDrawerOpen(false)}
            aria-label={t("common.closeMenu")}
          />
          <div className="absolute inset-y-0 left-0 shadow-xl">
            <AppSidebar
              navKey={navKey}
              subtitle={subtitle}
              onNavigate={() => setDrawerOpen(false)}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDrawerOpen(false)}
              aria-label={t("common.closeMenu")}
              className="absolute top-3 right-3 text-sidebar-foreground hover:bg-sidebar-foreground/10"
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}

      <div className="min-w-0 lg:pl-64">
        <AppTopbar onOpenSidebar={() => setDrawerOpen(true)} />
        {/* min-w-0 so a wide child cannot stretch the column, and the
            overflow guard so one that still does scrolls inside itself
            rather than taking the page with it. */}
        {/* min-h so the page reaches the bottom of the window even when
            a screen holds little: the sidebar is inset-y-0 and runs the
            full height, so a short page left green down one side and
            nothing down the other. 4rem is the top bar. */}
        <main
          id="contenu"
          className="min-h-[calc(100vh-4rem)] min-w-0 overflow-x-hidden p-4 sm:p-6"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

/** Holds the sidebar's footprint while the active state streams in. */
function SidebarFallback() {
  return <div className="h-full w-64 bg-sidebar" aria-hidden="true" />;
}
