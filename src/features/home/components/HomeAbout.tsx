import { Layers, Share2, Target } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * "Notre mission" block from the artwork: the ANPE building on the left, the
 * mission statement and three pillars on the right.
 *
 * The building is drawn inline rather than loaded as a photograph: no
 * approved ANPE building asset exists yet (correction G6 keeps brand imagery
 * as placeholders), and an SVG recolours with the theme at no request cost.
 */
export async function HomeAbout() {
  const t = await getTranslations("home");

  const pillars = [
    { icon: Target, label: t("pillarOrient") },
    { icon: Share2, label: t("pillarConnect") },
    { icon: Layers, label: t("pillarSupport") },
  ];

  return (
    <section className="py-12">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative">
          {/* Offset accent blocks behind the illustration, as in the artwork. */}
          <div
            className="absolute -top-4 -left-4 size-28 rounded-2xl bg-accent-subtle"
            aria-hidden="true"
          />
          <div
            className="absolute -right-4 -bottom-4 size-24 rounded-2xl bg-primary-subtle"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-b from-status-info-subtle to-primary-subtle">
            <svg
              viewBox="0 0 400 300"
              className="h-auto w-full"
              role="img"
              aria-label={t("missionTitle")}
            >
              {/* Ground */}
              <rect y="250" width="400" height="50" className="fill-primary/20" />

              {/* Main building */}
              <rect x="70" y="95" width="260" height="155" rx="4" className="fill-surface" />
              <rect x="70" y="95" width="260" height="22" className="fill-accent" />
              <rect x="70" y="228" width="260" height="22" className="fill-accent" />

              {/* Windows */}
              {Array.from({ length: 3 }).map((_, row) =>
                Array.from({ length: 7 }).map((__, col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={86 + col * 34}
                    y={130 + row * 32}
                    width="24"
                    height="22"
                    rx="2"
                    className="fill-status-info/35"
                  />
                )),
              )}

              {/* Entrance */}
              <rect x="178" y="196" width="44" height="54" rx="3" className="fill-primary/70" />

              {/* ANPE sign */}
              <rect x="150" y="60" width="100" height="30" rx="6" className="fill-primary" />
              <text
                x="200"
                y="81"
                textAnchor="middle"
                className="fill-primary-foreground"
                style={{ font: "bold 19px sans-serif" }}
              >
                ANPE
              </text>

              {/* Flagpole */}
              <rect x="336" y="40" width="3" height="210" className="fill-primary/40" />
              <path d="M339 46h40v26h-40z" className="fill-accent" />

              {/* Palm */}
              <rect x="44" y="190" width="6" height="60" className="fill-primary/50" />
              <circle cx="47" cy="186" r="22" className="fill-primary/40" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-primary">
            {t("missionTitle")}
          </h2>
          <div
            className="mt-2 h-1 w-20 rounded-full bg-accent"
            aria-hidden="true"
          />

          <p className="mt-5 text-sm leading-7 text-foreground/75 sm:text-base">
            {t("missionText")}
          </p>

          <ul className="mt-8 grid grid-cols-3 divide-x divide-border-subtle">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.label}
                  className="flex flex-col items-center gap-2 px-2 text-center"
                >
                  <Icon
                    className="size-7 text-accent"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-bold text-primary-dark">
                    {pillar.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
