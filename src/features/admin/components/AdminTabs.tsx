"use client";

import {
  FileClock,
  ListTree,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

const TABS = [
  { href: "/espace/administration/utilisateurs", labelKey: "admin.usersTitle", icon: Users },
  { href: "/espace/administration/roles", labelKey: "admin.permissionMatrix", icon: ShieldCheck },
  { href: "/espace/administration/referentiels", labelKey: "admin.referenceTitle", icon: ListTree },
  { href: "/espace/administration/matching", labelKey: "admin.matchingTitle", icon: Sparkles },
  { href: "/espace/administration/circuit-visas", labelKey: "admin.circuitTitle", icon: Workflow },
  { href: "/espace/administration/journal", labelKey: "admin.auditTitle", icon: FileClock },
] as const;

/** Moves between the administration screens, which the sidebar does not list. */
export function AdminTabs() {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("nav.staff.administration")}
      className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1"
    >
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        const Icon = tab.icon;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-canvas hover:text-primary-dark",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {t(tab.labelKey)}
          </Link>
        );
      })}
    </nav>
  );
}
