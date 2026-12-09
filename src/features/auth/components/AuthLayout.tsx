import Image from "next/image";
import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Container } from "@/components/shared/Container";
import { siteSettings } from "@/config/settings";
import { cn } from "@/lib/utils";

/**
 * Split layout used by S04/S05/S06: an ANPE panel on the left, the form on
 * the right. The panel is hidden below `lg` so the form owns small screens.
 */
export async function AuthLayout({
  title,
  children,
  compact = false,
}: {
  title: string;
  children: ReactNode;
  /**
   * For the short screens — a confirmation, a message — whose content is
   * a few lines. The panel beside them is tall enough for a whole
   * registration form, and the grid matches their heights, so without
   * this they end in a half-page of empty card.
   */
  compact?: boolean;
}) {
  const t = await getTranslations("auth");

  return (
    <section className="bg-canvas py-8">
      <Container>
        <div className="grid overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm lg:grid-cols-2">
          <div
            className={cn(
              "relative hidden bg-primary-dark lg:block",
              compact ? "min-h-[22rem]" : "min-h-[560px]",
            )}
          >
            {/* anpe-hero-people.png is 524px wide, far short of this panel,
                so it enlarged into a smear. The counsellors artwork is
                1200px and holds up at this size. */}
            <Image
              src="/anpe-about-counsel.webp"
              alt=""
              fill
              sizes="50vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary-dark/80 to-primary/70"
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col justify-between p-10 text-primary-foreground">
              <div className="flex items-center gap-3">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-surface p-1.5">
                  <Image
                    src={siteSettings.logo.src}
                    alt=""
                    width={56}
                    height={56}
                    className="size-full object-contain"
                  />
                </span>
                <span>
                  <span className="block text-lg font-extrabold">
                    {siteSettings.agencyShortName}
                  </span>
                  <span className="block text-xs text-primary-foreground/75">
                    {siteSettings.agencyName}
                  </span>
                </span>
              </div>

              <div>
                <p className="max-w-sm text-3xl leading-tight font-extrabold text-balance">
                  Favoriser l&apos;emploi et l&apos;insertion professionnelle au
                  Niger
                </p>
                <div
                  className="mt-5 h-1 w-24 rounded-full bg-accent"
                  aria-hidden="true"
                />
              </div>

              <p className="flex items-start gap-2 text-xs text-primary-foreground/70">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t("demoNotice")}
              </p>
            </div>
          </div>

          <div
            className={cn(
              "p-5 sm:p-8 lg:p-10",
              compact && "flex flex-col justify-center",
            )}
          >
            <h1 className="sr-only">{title}</h1>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
