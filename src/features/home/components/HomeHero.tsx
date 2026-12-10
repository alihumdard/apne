import Image from "next/image";
import Link from "next/link";
import { Search, UserPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * Hero following the reference: the supplied band inside a rounded card that
 * sits within the container, rather than bleeding to the window edges.
 *
 * The band already carries the green panel, the photograph and the curved
 * orange foot, so it is laid in whole and the headline placed over its green
 * half, where the artwork leaves room.
 */
export async function HomeHero() {
  const t = await getTranslations("home");

  return (
    <section>
      <div className="relative isolate overflow-hidden bg-primary">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="/anpe-hero-band.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              // The couple stands at about two thirds across, so a phone
              // crop anchors there rather than at the right edge, which
              // framed the building and the flag and cut them both out.
              className="object-cover object-[68%_center] lg:object-right"
            />
            {/* Deepens the green behind the headline, which the band's own
                panel cannot do once it is cropped. */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 via-40% to-primary/25 to-85% lg:via-primary/35 lg:via-30% lg:to-transparent lg:to-70%" />
          </div>

          <Container className="relative py-10 sm:py-14 lg:py-20">
            <div className="max-w-md lg:max-w-lg">
              <h1 className="text-[1.4rem] font-extrabold leading-[1.15] tracking-tight text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
                {t("heroTitle")}
              </h1>
              <p className="mt-3 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7">
                {t("heroText")}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3">
                <Button asChild variant="accent" className="rounded-full px-5">
                  <Link href="/offres">
                    <Search aria-hidden="true" />
                    {t("heroSearchCta")}
                  </Link>
                </Button>
                <Button asChild variant="white" className="rounded-full px-5">
                  <Link href="/inscription">
                    <UserPlus aria-hidden="true" />
                    {t("heroRegisterCta")}
                  </Link>
                </Button>
              </div>
            </div>
          </Container>
      </div>
    </section>
  );
}
