import Image from "next/image";
import Link from "next/link";
import { Building2, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * Hero following the artwork.
 *
 * The supplied band already carries the green panel, the photograph and the
 * curved orange edge along its foot, so it is laid in as one background
 * rather than rebuilt from clip-paths: the curve is the artist's, not an
 * approximation of it.
 *
 * The headline sits over the band's green half, where the artwork leaves
 * room for it.
 */
export async function HomeHero() {
  const t = await getTranslations("home");

  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/anpe-hero-band.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          // Anchored right so the couple stays in frame as the viewport
          // narrows; the green half is the part that can afford to be lost.
          className="object-cover object-right"
        />
        {/* Deepens the green behind the headline on narrow screens, where
            the band's own green panel is cropped away. */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/55 to-transparent lg:from-primary/80 lg:via-primary/15" />
      </div>

      <Container className="relative">
        <div className="max-w-xl py-10 pb-14 sm:py-14 sm:pb-20 lg:w-[52%] lg:max-w-none lg:py-24 lg:pb-28">
          <h1 className="text-[1.45rem] font-extrabold leading-[1.15] tracking-tight text-primary-foreground sm:text-3xl md:text-4xl lg:text-[2.6rem]">
            {t("heroTitle")}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-primary-foreground/85 sm:mt-4 sm:text-base sm:leading-7">
            {t("heroText")}
          </p>
          <div className="mt-5 flex gap-2 sm:mt-7 sm:flex-row sm:gap-3">
            <Button
              asChild
              variant="accent"
              size="lg"
              className="min-w-0 flex-1 rounded-full px-3 text-xs sm:w-auto sm:flex-none sm:px-6 sm:text-base"
            >
              <Link href="/offres">
                <Search aria-hidden="true" />
                {t("heroSearchCta")}
              </Link>
            </Button>
            <Button
              asChild
              variant="white"
              size="lg"
              className="min-w-0 flex-1 rounded-full px-3 text-xs sm:w-auto sm:flex-none sm:px-6 sm:text-base"
            >
              <Link href="/employeurs">
                <Building2 aria-hidden="true" />
                {t("heroEmployerCta")}
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
