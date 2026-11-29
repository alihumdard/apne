import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/** Hero band from the approved homepage revision. */
export async function HomeHero() {
  const t = await getTranslations("home");

  return (
    <section className="relative overflow-hidden bg-primary-dark text-primary-foreground">
      <div className="absolute inset-0">
        <Image
          src="/anpe-hero-people.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-25 lg:opacity-40"
        />
        {/* Keeps the headline readable over the photograph at every width. */}
        <div
          className="absolute inset-0 bg-linear-to-r from-primary-dark via-primary-dark/90 to-primary-dark/40"
          aria-hidden="true"
        />
      </div>

      <Container className="relative py-14 sm:py-20">
        <div className="max-w-xl">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-primary-foreground/85 sm:text-base">
            {t("heroText")}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="white">
              <Link href="/offres">
                <Search aria-hidden="true" />
                {t("heroSearchCta")}
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/inscription">
                {t("heroRegisterCta")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
