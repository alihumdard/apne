import Image from "next/image";
import { Briefcase, Globe, Handshake, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { formatNumber } from "@/lib/format";

/**
 * "Chiffres cles" band from the artwork: four pastel tiles over the monument
 * photograph, which fades into the band's own background on the right so the
 * figures stay readable across it.
 *
 * Figures are illustrative placeholders pending real ANPE data.
 */
export async function HomeFigures() {
  const t = await getTranslations("home");

  const figures = [
    {
      icon: Users,
      value: 12_580,
      label: t("figureSeekers"),
      tone: "bg-status-success-subtle text-status-success",
    },
    {
      icon: Briefcase,
      value: 3_240,
      label: t("figureOffers"),
      tone: "bg-status-info-subtle text-status-info",
    },
    {
      icon: Handshake,
      value: 2_960,
      label: t("figurePlacements"),
      tone: "bg-accent-subtle text-accent-hover",
    },
    {
      icon: Globe,
      value: 420,
      label: t("figureVisas"),
      tone: "bg-primary-subtle text-primary",
    },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-primary-subtle/50">
          {/* The monument sits behind the content on wider screens. On a
              phone it would compete with the figures, so it is dropped
              rather than shrunk into illegibility. */}
          <div className="absolute inset-0 hidden sm:block" aria-hidden="true">
            <Image
              src="/anpe-monument.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-left-bottom"
            />
            {/* Fades the photograph into the band so the tiles keep their
                contrast where they overlap it. */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-subtle/10 via-primary-subtle/80 to-primary-subtle" />
          </div>

          <div className="relative p-4 sm:p-6 lg:p-8">
            <div className="text-center">
              <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-3xl">
                {t("figuresTitle")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("figuresSubtitle")}
              </p>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3 md:grid-cols-4">
              {figures.map((figure) => {
                const Icon = figure.icon;
                return (
                  <div
                    key={figure.label}
                    className="flex flex-col items-center gap-1.5 rounded-xl bg-surface p-3 text-center shadow-sm sm:gap-2 sm:p-5"
                  >
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl sm:size-14 ${figure.tone}`}
                      aria-hidden="true"
                    >
                      <Icon className="size-5 sm:size-7" strokeWidth={1.7} />
                    </span>
                    <dd className="text-lg font-extrabold text-primary-dark sm:text-2xl">
                      {formatNumber(figure.value)}
                    </dd>
                    <dt className="text-[0.68rem] leading-tight text-muted-foreground sm:text-xs">
                      {figure.label}
                    </dt>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
