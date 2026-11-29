import {
  BadgeCheck,
  Compass,
  Globe,
  IdCard,
  Users,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/** The five Version 1 services from the homepage revision. */
export async function HomeServices() {
  const t = await getTranslations("home");

  const services = [
    { icon: Compass, label: t("serviceOrientation") },
    { icon: Users, label: t("serviceSupport") },
    { icon: BadgeCheck, label: t("serviceValidation") },
    { icon: IdCard, label: t("serviceCard") },
    { icon: Globe, label: t("serviceVisa") },
  ];

  return (
    <section className="py-14">
      <Container>
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
            {t("servicesTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
            {t("servicesSubtitle")}
          </p>
        </div>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.label}
                className="flex flex-col items-center gap-3 rounded-xl border border-border-subtle bg-surface p-5 text-center transition-shadow hover:shadow-md"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-primary-dark">
                  {service.label}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
