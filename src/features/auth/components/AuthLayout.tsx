import Image from "next/image";
import { Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Container } from "@/components/shared/Container";
import { siteSettings } from "@/config/settings";

/**
 * Split layout used by S04/S05/S06: an ANPE panel on the left, the form on
 * the right. The panel is hidden below `lg` so the form owns small screens.
 */
export async function AuthLayout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const t = await getTranslations("auth");

  return (
    <section className="bg-canvas py-8">
      <Container>
        <div className="grid overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm lg:grid-cols-2">
          <div className="relative hidden min-h-[560px] bg-primary-dark lg:block">
            <Image
              src="/anpe-hero-people.png"
              alt=""
              fill
              sizes="50vw"
              className="object-cover object-center opacity-35"
            />
            <div
              className="absolute inset-0 bg-linear-to-br from-primary-dark via-primary-dark/85 to-primary/60"
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col justify-between p-10 text-primary-foreground">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-full bg-surface">
                  <Image
                    src={siteSettings.logo.src}
                    alt=""
                    width={44}
                    height={44}
                    className="size-11 object-contain"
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

              <p className="max-w-sm text-3xl font-extrabold leading-tight">
                Favoriser l&apos;emploi et l&apos;insertion professionnelle au
                Niger
              </p>

              <p className="flex items-start gap-2 text-xs text-primary-foreground/70">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t("demoNotice")}
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <h1 className="sr-only">{title}</h1>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
