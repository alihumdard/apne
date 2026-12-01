import Image from "next/image";
import { ArrowRight, Layers, Share2, Target } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/**
 * "A propos de l'ANPE" block from the artwork: the mission statement and
 * three pillars on the left, the agency building on the right, sitting on an
 * orange shape offset behind it.
 */
export async function HomeAbout() {
  const t = await getTranslations("home");

  const pillars = [
    { icon: Target, label: t("pillarOrient") },
    { icon: Share2, label: t("pillarConnect") },
    { icon: Layers, label: t("pillarSupport") },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <Container className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="order-2 lg:order-1">
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-3xl">
            {t("missionTitle")}
          </h2>
          <div
            className="mt-2 h-1 w-20 rounded-full bg-accent"
            aria-hidden="true"
          />

          <p className="mt-3 text-sm leading-6 text-foreground/75 sm:mt-5 sm:text-base sm:leading-7">
            {t("missionText")}
          </p>

          <ul className="mt-5 grid grid-cols-3 divide-x divide-border-subtle sm:mt-8">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.label}
                  className="flex flex-col items-center gap-2 px-1 text-center sm:gap-2.5 sm:px-2"
                >
                  <Icon
                    className="size-7 text-accent sm:size-9"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold leading-tight text-primary-dark sm:text-sm">
                    {pillar.label}
                  </span>
                </li>
              );
            })}
          </ul>

          <Button asChild variant="outline" size="sm" className="mt-6 rounded-full">
            <Link href="/a-propos">
              {t("missionMore")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* The supplied artwork already carries its own orange shape and
            white border, so the photograph is placed on its own. Wrapping it
            in a second card and offset shape drew both twice. */}
        <div className="order-1 lg:order-2">
          <Image
            src="/anpe-building-card.webp"
            alt=""
            width={1200}
            height={600}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-auto w-full"
            priority={false}
          />
        </div>

      </Container>
    </section>
  );
}
