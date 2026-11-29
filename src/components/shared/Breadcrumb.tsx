import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/** Breadcrumb shown in the page banner of every internal screen. */
export function Breadcrumb({
  items,
  homeHref = "/",
  className,
}: {
  items: readonly Crumb[];
  homeHref?: string;
  className?: string;
}) {
  const t = useTranslations("nav");

  return (
    <nav aria-label={t("breadcrumbLabel")} className={cn("min-w-0", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-primary-foreground/80">
        <li className="flex items-center">
          <Link
            href={homeHref}
            className="flex items-center rounded-sm hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
          >
            <Home className="size-3.5" />
            <span className="sr-only">{t("public.home")}</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="truncate rounded-sm hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="truncate font-semibold text-primary-foreground"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
