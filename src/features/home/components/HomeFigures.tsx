import { Briefcase, Globe, Handshake, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { formatNumber } from "@/lib/format";

/**
 * "Chiffres clés" band from the artwork: four pastel tiles on a light green
 * ground, with the monument motif on the left.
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
    <section className="py-8 lg:py-10">
      <Container>
        <div className="grid items-center gap-4 overflow-hidden rounded-2xl bg-primary-subtle/50 p-4 sm:gap-6 sm:p-6 lg:grid-cols-[200px_1fr] lg:p-8">
          {/* Monument motif, drawn rather than loaded so it recolours with the
              theme and costs no extra request. */}
          <div className="hidden justify-center lg:flex">
            <svg
              viewBox="0 0 160 190"
              className="h-44 w-auto text-primary"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M80 8l8 34 14 14-14 8 10 42-18 10-18-10 10-42-14-8 14-14z" opacity="0.85" />
              <path d="M62 120h36l8 46H54z" opacity="0.7" />
              <rect x="34" y="166" width="92" height="10" rx="3" opacity="0.5" />
              <rect x="22" y="176" width="116" height="8" rx="3" opacity="0.35" />
            </svg>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-3xl">
              {t("figuresTitle")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("figuresSubtitle")}
            </p>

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
