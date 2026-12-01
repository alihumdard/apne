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
    <section className="py-10 sm:py-12 lg:py-14">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-primary-subtle/45 lg:min-h-[21rem]">
          {/* The artwork is a full band that already fades to the right, so
              it sits behind the figures rather than being cropped into a
              box, where the monument came out squashed. Dropped below sm,
              where it would crowd the tiles. */}
          <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
            <Image
              src="/anpe-monument.webp"
              alt=""
              fill
              sizes="100vw"
              // The band is held near the artwork's own 3:1 shape below, so
              // cover has almost nothing to trim and the monument stays whole.
              className="object-cover object-bottom"
            />
          </div>

          <div className="relative flex h-full flex-col justify-center p-4 sm:p-6 lg:py-8 lg:pr-8 lg:pl-[26rem]">
            <div className="text-center lg:text-left">
              <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl">
                {t("figuresTitle")}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {t("figuresSubtitle")}
              </p>
            </div>

            {/* Offset right on wider screens so the monument stays clear. */}
            <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 md:grid-cols-4">
              {figures.map((figure) => {
                const Icon = figure.icon;
                return (
                  <div
                    key={figure.label}
                    className="flex flex-col items-center gap-1 rounded-xl bg-surface px-2 py-3 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_20px_-10px_rgba(0,0,0,0.18)] ring-1 ring-black/5 sm:gap-1.5 sm:py-3.5"
                  >
                    <span
                      className={`flex size-8 items-center justify-center rounded-lg sm:size-9 ${figure.tile}`}
                      aria-hidden="true"
                    >
                      <Icon
                        className={`size-4 sm:size-5 ${figure.icon_tone}`}
                        strokeWidth={1.8}
                      />
                    </span>
                    <dd className="text-lg font-extrabold text-primary-dark sm:text-[1.35rem]">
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
