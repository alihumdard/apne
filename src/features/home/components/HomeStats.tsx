import { Briefcase, Building2, MapPin, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * Key-figures bar from the artwork: a single dark green band with four
 * figures separated by vertical rules.
 *
 * The figures are illustrative placeholders pending real ANPE data.
 */
export async function HomeStats() {
  const t = await getTranslations("home");

  const stats = [
    { icon: Users, value: "+100,000", label: t("statRegistered") },
    { icon: Building2, value: "+5,000", label: t("statPartners") },
    { icon: Briefcase, value: "+25,000", label: t("statOffers") },
    { icon: MapPin, value: "8", label: t("statRegions") },
  ];

  return (
    <section className="py-10 sm:py-12 lg:py-14">
      <Container>
        <dl className="grid grid-cols-2 divide-x divide-y divide-primary-foreground/15 rounded-2xl bg-primary-dark px-2 py-2 sm:px-4 sm:py-5 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center justify-center gap-2 px-1 py-3 sm:gap-3 sm:px-4 sm:py-4"
              >
                <Icon
                  className="size-5 shrink-0 text-primary-foreground/80 sm:size-8"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dd className="text-lg font-extrabold leading-tight text-primary-foreground sm:text-2xl">
                    {stat.value}
                  </dd>
                  <dt className="text-[0.65rem] leading-tight text-primary-foreground/75 sm:text-xs">
                    {stat.label}
                  </dt>
                </div>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
