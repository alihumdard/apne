"use client";

import { Bell, Menu } from "lucide-react";
import { useTranslations } from "next-intl";

import { RoleSwitcher } from "@/features/auth/RoleSwitcher";
import { useSession } from "@/features/auth/session-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Sticky top bar: menu trigger, notifications, role preview and user badge. */
export function AppTopbar({
  onOpenSidebar,
  className,
}: {
  onOpenSidebar: () => void;
  className?: string;
}) {
  const t = useTranslations();
  const { session, isHydrated } = useSession();

  const initials =
    `${session.prenom.charAt(0)}${session.nom.charAt(0)}`.toUpperCase();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-surface px-4 sm:px-6",
        className,
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={onOpenSidebar}
        aria-label={t("common.openMenu")}
        className="lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </Button>

      <div className="flex-1" />

      <div className="hidden md:block">
        <RoleSwitcher />
      </div>

      <Button
        variant="ghost"
        size="icon"
        aria-label={t("common.notifications")}
        className="relative text-primary-dark"
      >
        <Bell className="size-5" aria-hidden="true" />
        <span
          className="absolute top-2.5 right-2.5 size-2 rounded-full bg-accent"
          aria-hidden="true"
        />
      </Button>

      <div className="flex items-center gap-2">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {isHydrated ? initials : ""}
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-xs font-bold text-primary-dark">
            {session.prenom} {session.nom}
          </span>
          <span className="block text-[11px] text-muted-foreground">
            {t(`roles.${session.role}`)}
          </span>
        </span>
      </div>
    </header>
  );
}
