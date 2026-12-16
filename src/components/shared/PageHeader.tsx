import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Breadcrumb, type Crumb } from "@/components/shared/Breadcrumb";
import Image from "next/image";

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
  subtitle?: ReactNode;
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
      {/* The artwork keeps clear of the actions: a button floating over
          a photograph of a skyline reads as pasted on, and the
          photograph is decoration either way. */}
      <Skyline narrow={Boolean(actions)} />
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
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            {actions}
          </div>
        ) : null}
      </div>
    </header>
  );
}

/** Decorative skyline echoing the monument motif in the mockups. */
/**
 * The banner's artwork: the Niamey skyline with the independence monument,
 * which already fades to the left so the title stays legible over it.
 *
 * Hidden below sm, where the band is too narrow for it to read as anything
 * but noise behind the text.
 */
function Skyline({ narrow = false }: { narrow?: boolean }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-y-0 hidden sm:block",
        // Stopping short of the right edge, not narrower from it: a
        // button sits against that edge, and a narrower strip still
        // runs underneath it.
        narrow ? "right-56 w-1/3 lg:w-2/5" : "right-0 w-2/3 lg:w-1/2",
      )}
      aria-hidden="true"
    >
      <Image
        src="/anpe-banner.webp"
        alt=""
        fill
        sizes="(max-width: 1024px) 66vw, 50vw"
        className="object-cover object-right"
      />
      {/* Carries the photograph into the band's own green on its left
          edge, and on its right too when it stops short of one. */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/55 to-transparent" />
      {narrow ? (
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary-dark to-transparent" />
      ) : null}
    </div>
  );
}
