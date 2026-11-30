import Image from "next/image";
import { Layers, Share2, Target } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * "Notre mission" block from the artwork: the ANPE building on the left, the
 * mission statement and three pillars on the right.
 */
export async function HomeAbout() {
  const t = await getTranslations("home");

  const pillars = [
    { icon: Target, label: t("pillarOrient") },
    { icon: Share2, label: t("pillarConnect") },
    { icon: Layers, label: t("pillarSupport") },
  ];

  return (
    <section className="py-10">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        {/* Padded so the offset cream panels stay inside the container and the
            photo's own edge lines up with the container margin. */}
        <div className="relative p-4">
          <div
            className="absolute top-0 left-0 h-32 w-40 rounded-3xl bg-accent-subtle"
            aria-hidden="true"
          />
          <div
            className="absolute right-0 bottom-0 h-28 w-36 rounded-3xl bg-accent-subtle"
            aria-hidden="true"
          />
          <div className="relative aspect-video overflow-hidden rounded-2xl shadow-sm">
            <Image
              src="/anpe-mission.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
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
                  className="flex flex-col items-center gap-2.5 px-2 text-center"
                >
                  <Icon
                    className="size-9 text-accent"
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
