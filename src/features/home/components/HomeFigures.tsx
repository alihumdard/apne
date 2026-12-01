import Image from "next/image";
import { Briefcase, Globe, Handshake, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { formatNumber } from "@/lib/format";

/**
 * "Chiffres cles" band from the reference: the monument standing at the left
 * of a pale green panel, with four tinted tiles beside it.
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
      tile: "bg-status-success-subtle",
      icon_tone: "text-status-success",
    },
    {
      icon: Briefcase,
      value: 3_240,
      label: t("figureOffers"),
      tile: "bg-status-info-subtle",
      icon_tone: "text-status-info",
    },
    {
      icon: Handshake,
      value: 2_960,
      label: t("figurePlacements"),
      tile: "bg-accent-subtle",
      icon_tone: "text-accent-hover",
    },
    {
      icon: Globe,
      value: 420,
      label: t("figureVisas"),
      tile: "bg-primary-subtle",
      icon_tone: "text-primary",
    },
  ];

  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-primary-subtle/45">
          {/* The artwork is a full band that already fades to the right, so
              it sits behind the figures rather than being cropped into a
              box, where the monument came out squashed. Dropped below sm,
              where it would crowd the tiles. */}
          <div
            className="pointer-events-none absolute -top-2 bottom-0 left-0 hidden w-[26rem] lg:block"
            aria-hidden="true"
          >
            <Image
              src="/anpe-monument.webp"
              alt=""
              fill
              sizes="30rem"
              // contain, not cover: the artwork is roughly 3:1 and the band
              // is not, so cover kept cutting the monument's flag off.
              className="object-contain object-left-bottom"
            />
          </div>

          <div className="relative p-4 sm:p-6 lg:px-6 lg:py-10">
            <div className="text-center">
              <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl">
                {t("figuresTitle")}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {t("figuresSubtitle")}
              </p>
            </div>

            {/* Offset right on wider screens so the monument stays clear. */}
            <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 md:grid-cols-4 lg:ml-[13rem]">
              {figures.map((figure) => {
                const Icon = figure.icon;
                return (
                  <div
                    key={figure.label}
                    className={`flex flex-col items-center gap-1 rounded-xl ${figure.tile} px-2 py-3 text-center shadow-sm sm:gap-1.5 sm:py-4`}
                  >
                    <Icon
                      className={`size-6 sm:size-7 ${figure.icon_tone}`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <dd className="text-lg font-extrabold text-primary-dark sm:text-2xl">
                      {formatNumber(figure.value)}
                    </dd>
                    <dt className="text-[0.68rem] leading-tight text-foreground/70 sm:text-xs">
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
