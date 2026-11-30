import Image from "next/image";
import Link from "next/link";
import { Building2, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * Hero following the artwork: a cream band with the headline on the left, and
 * the photograph filling the right half all the way to the screen edge behind
 * a curved green-and-orange edge.
 */
export async function HomeHero() {
  const t = await getTranslations("home");

  return (
    <section className="relative overflow-hidden bg-[color-mix(in_srgb,var(--anpe-orange-50)_65%,white)]">
      {/* Photo panel, anchored to the right edge of the viewport rather than
          the container, so it bleeds off-screen as in the artwork. */}
      <div className="absolute inset-y-0 right-0 hidden w-[50%] lg:block">
        <div
          className="absolute inset-0 bg-accent"
          style={{ clipPath: "ellipse(100% 110% at 100% 50%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: "ellipse(98.5% 107% at 100% 50%)" }}
        >
          <Image
            src="/anpe-hero.png"
            alt=""
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      <Container className="relative">
        <div className="max-w-xl py-6 sm:py-10 lg:w-[48%] lg:max-w-none lg:py-20">
          <h1 className="text-[1.35rem] font-extrabold leading-[1.15] tracking-tight text-primary-dark sm:text-3xl md:text-4xl lg:text-[2.6rem]">
            {t("heroTitle")}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-foreground/75 sm:mt-4 sm:text-base sm:leading-7">
            {t("heroText")}
          </p>
          <div className="mt-5 flex gap-2 sm:mt-7 sm:flex-row sm:gap-3">
            <Button asChild variant="accent" size="lg" className="min-w-0 flex-1 rounded-full px-3 text-xs sm:w-auto sm:flex-none sm:px-6 sm:text-base">
              <Link href="/offres">
                <Search aria-hidden="true" />
                {t("heroSearchCta")}
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-w-0 flex-1 rounded-full border-2 bg-surface px-3 text-xs sm:w-auto sm:flex-none sm:px-6 sm:text-base"
            >
              <Link href="/employeurs">
                <Building2 aria-hidden="true" />
                {t("heroEmployerCta")}
              </Link>
            </Button>
          </div>
        </div>

        {/* Below lg the photo sits under the text instead of beside it. */}
        <div className="relative mb-6 h-44 overflow-hidden rounded-xl sm:mb-8 sm:h-72 sm:rounded-2xl lg:hidden">
          <Image
            src="/anpe-hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </Container>
    </section>
  );
}
