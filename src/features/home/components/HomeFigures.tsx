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
        <div className="overflow-hidden rounded-2xl bg-primary-subtle/45">
          <div className="grid items-center gap-4 p-4 sm:gap-6 sm:p-5 lg:grid-cols-[180px_1fr] lg:gap-8 lg:p-6">
            {/* The monument stands at the left rather than filling the band,
                so the figures beside it keep a plain ground. Dropped below
                lg, where it would crowd them. */}
            <div className="hidden lg:block">
              <Image
                src="/anpe-monument.webp"
                alt=""
                width={360}
                height={240}
                sizes="180px"
                className="h-32 w-full rounded-xl object-cover object-left"
              />
            </div>

            <div>
              <div className="text-center">
                <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl">
                  {t("figuresTitle")}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {t("figuresSubtitle")}
                </p>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 md:grid-cols-4">
                {figures.map((figure) => {
                  const Icon = figure.icon;
                  return (
                    <div
                      key={figure.label}
                      className={`flex flex-col items-center gap-1 rounded-xl ${figure.tile} px-2 py-3 text-center sm:gap-1.5 sm:py-4`}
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
        </div>
      </Container>
    </section>
  );
}
