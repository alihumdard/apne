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
    <section className="pb-10">
      <Container>
        <dl className="grid divide-y divide-primary-foreground/15 rounded-2xl bg-primary-dark px-4 py-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center justify-center gap-3 px-4 py-4"
              >
                <Icon
                  className="size-8 shrink-0 text-primary-foreground/80"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dd className="text-2xl font-extrabold text-primary-foreground">
                    {stat.value}
                  </dd>
                  <dt className="text-xs text-primary-foreground/75">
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
