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
      <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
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
            src="/anpe-hero-clean.png"
            alt=""
            fill
            priority
            sizes="52vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      <Container className="relative">
        <div className="max-w-xl py-9 lg:w-[46%] lg:max-w-none lg:py-14">
          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-primary-dark sm:text-4xl lg:text-[2.45rem]">
            {t("heroTitle")}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-foreground/75 sm:text-base">
            {t("heroText")}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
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

        {/* Below lg the photo sits under the text instead of beside it. */}
        <div className="relative -mx-4 h-56 sm:-mx-6 sm:h-72 lg:hidden">
          <Image
            src="/anpe-hero-clean.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </Container>
    </section>
  );
}
