import Image from "next/image";
import Link from "next/link";
import { Building2, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * Hero following the approved artwork: a cream band with the headline on the
 * left, and the photograph on the right inside a green curve that sweeps in
 * from the right edge.
 */
export async function HomeHero() {
  const t = await getTranslations("home");

  return (
    <section className="relative overflow-hidden bg-[color-mix(in_srgb,var(--anpe-orange-50)_65%,white)]">
      {/* Green curve behind the photograph. Drawn rather than loaded so it
          scales cleanly and costs no extra request. */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] lg:block"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 520"
          preserveAspectRatio="none"
          className="size-full"
        >
          <path
            d="M120 0C60 150 60 370 150 520H600V0H120Z"
            className="fill-primary"
          />
          <path
            d="M96 0C36 150 36 370 126 520H168C78 370 78 150 138 0H96Z"
            className="fill-accent"
          />
        </svg>
      </div>

      <Container className="relative grid items-center gap-8 py-10 lg:grid-cols-[46%_54%] lg:gap-4 lg:py-0">
        <div className="relative z-10 max-w-xl lg:py-16">
          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-primary-dark sm:text-4xl lg:text-[2.75rem]">
            {t("heroTitle")}
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-foreground/75 sm:text-base">
            {t("heroText")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="accent" size="lg" className="rounded-full">
              <Link href="/offres">
                <Search aria-hidden="true" />
                {t("heroSearchCta")}
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-2 bg-surface"
            >
              <Link href="/employeurs">
                <Building2 aria-hidden="true" />
                {t("heroEmployerCta")}
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative h-60 sm:h-72 lg:h-[26rem]">
          <Image
            src="/anpe-hero-people.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-contain object-bottom"
          />
        </div>
      </Container>
    </section>
  );
}
