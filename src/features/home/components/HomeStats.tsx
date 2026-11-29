import { Briefcase, Globe, Handshake, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { formatNumber } from "@/lib/format";

/**
 * "Chiffres clés" band. Figures match the approved homepage revision; they are
 * illustrative placeholders pending real ANPE data.
 */
export async function HomeStats() {
  const t = await getTranslations("home");

  const stats = [
    {
      icon: Users,
      value: 12_580,
      label: t("statJobSeekers"),
      tone: "bg-status-success-subtle text-status-success",
    },
    {
      icon: Briefcase,
      value: 3_240,
      label: t("statOffers"),
      tone: "bg-status-info-subtle text-status-info",
    },
    {
      icon: Handshake,
      value: 2_960,
      label: t("statPlacements"),
      tone: "bg-accent-subtle text-accent-hover",
    },
    {
      icon: Globe,
      value: 420,
      label: t("statVisas"),
      tone: "bg-primary-subtle text-primary",
    },
  ];

  return (
    <section className="bg-canvas py-14">
      <Container>
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
            {t("statsTitle")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("statsSubtitle")}
          </p>
        </div>

        <dl className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-border-subtle bg-surface p-6 text-center"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-xl ${stat.tone}`}
                  aria-hidden="true"
                >
                  <Icon className="size-6" />
                </span>
                <dd className="text-2xl font-extrabold text-primary-dark">
                  {formatNumber(stat.value)}
                </dd>
                <dt className="text-xs text-muted-foreground">{stat.label}</dt>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
