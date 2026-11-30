import Image from "next/image";
import Link from "next/link";
import { Building2, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * Hero following the approved artwork: dark text on a light background, with
 * the photograph on the right behind a green arc.
 */
export async function HomeHero() {
  const t = await getTranslations("home");

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-accent-subtle/40 via-surface to-surface">
      <Container className="relative grid items-center gap-8 py-12 lg:grid-cols-[1fr_1fr] lg:py-16">
        <div className="relative z-10 max-w-xl">
          <h1 className="text-3xl font-extrabold leading-[1.15] text-primary-dark sm:text-4xl lg:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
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
              className="rounded-full border-2"
            >
              <Link href="/employeurs">
                <Building2 aria-hidden="true" />
                {t("heroEmployerCta")}
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative min-h-64 lg:min-h-96">
          {/* Green arc behind the photograph, as in the artwork. */}
          <div
            className="absolute -top-10 -right-24 size-[34rem] rounded-full bg-primary/90 lg:-right-32"
            aria-hidden="true"
          />
          <Image
            src="/anpe-hero-people.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="relative object-contain object-center lg:object-right"
          />
        </div>
      </Container>
    </section>
  );
}
