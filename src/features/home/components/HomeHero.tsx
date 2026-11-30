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

        {/* The photo fills a panel whose left edge curves, as in the artwork,
            with a thin orange edge just outside it. */}
        <div className="relative h-60 sm:h-80 lg:h-[27rem]">
          <div
            className="absolute inset-y-0 right-0 left-1 bg-accent lg:-right-10"
            style={{ borderRadius: "45% 0 0 45% / 50% 0 0 50%" }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 right-0 left-4 overflow-hidden lg:-right-10"
            style={{ borderRadius: "45% 0 0 45% / 50% 0 0 50%" }}
          >
            <Image
              src="/anpe-hero-clean.png"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
