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
    <section className="py-6 sm:py-8 lg:py-10">
      <Container className="grid items-center gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-10">
        {/* Padded so the offset cream panels stay inside the container and the
            photo's own edge lines up with the container margin. */}
        <div className="relative p-2 sm:p-4">
          <div
            className="absolute top-0 left-0 h-20 w-28 rounded-2xl bg-accent-subtle sm:h-32 sm:w-40 sm:rounded-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute right-0 bottom-0 h-20 w-24 rounded-2xl bg-accent-subtle sm:h-28 sm:w-36 sm:rounded-3xl"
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
        </div>
      </Container>
    </section>
  );
}
