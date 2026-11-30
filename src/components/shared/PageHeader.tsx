import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Breadcrumb, type Crumb } from "@/components/shared/Breadcrumb";
import { cn } from "@/lib/utils";

/**
 * Page banner used across the mockups: breadcrumb, icon, title, subtitle and a
 * stylised Niger skyline on the right.
 *
 * The skyline is drawn inline rather than loaded as an image so it scales,
 * recolours with the theme and costs no extra request on slow connections.
 */
export function PageHeader({
  title,
  subtitle,
  icon: Icon,
  breadcrumb,
  actions,
  className,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  breadcrumb?: readonly Crumb[];
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "relative overflow-hidden rounded-xl bg-primary-dark text-primary-foreground",
        className,
      )}
    >
      <Skyline />
      <div className="relative flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        <div className="min-w-0 flex-1">
          {breadcrumb?.length ? (
            <Breadcrumb items={breadcrumb} className="mb-2" />
          ) : null}
          <div className="flex items-center gap-3">
            {Icon ? (
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                <Icon className="size-6" aria-hidden="true" />
              </span>
            ) : null}
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold break-words sm:truncate sm:text-2xl">
                {title}
              </h1>
              {subtitle ? (
                <p className="mt-0.5 text-sm text-primary-foreground/80">
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>
        </div>
        {actions ? (
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">{actions}</div>
        ) : null}
      </div>
    </header>
  );
}

/** Decorative skyline echoing the monument motif in the mockups. */
function Skyline() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-72 text-primary-foreground/10 sm:block"
      viewBox="0 0 288 96"
      preserveAspectRatio="xMaxYMax slice"
      fill="currentColor"
    >
      <path d="M0 96h288V0c-24 14-44 8-62 22s-30 10-46 22-26 6-44 16-34 6-52 14-38 8-56 14z" />
      <path
        d="M196 96V46l10-20 10 20v50zM150 96V62l8-14 8 14v34zM238 96V58l9-16 9 16v38z"
        className="text-primary-foreground/15"
        fill="currentColor"
      />
    </svg>
  );
}
