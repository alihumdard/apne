import Link from "next/link";
import { BadgeCheck, Compass, Globe, IdCard, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/** The five Version 1 services, as five cards in the artwork. */
export async function HomeServices() {
  const t = await getTranslations("home");

  const services = [
    { href: "/services", icon: Compass, label: t("serviceOrientation") },
    { href: "/services", icon: Users, label: t("serviceSupport") },
    { href: "/offres", icon: BadgeCheck, label: t("serviceValidation") },
    { href: "/carte-anpe", icon: IdCard, label: t("serviceCard") },
    { href: "/visas-travail", icon: Globe, label: t("serviceVisa") },
  ];

  return (
    <section className="py-8 lg:py-10">
      <Container>
        <div className="text-center">
          <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-3xl">
            {t("servicesTitle")}
          </h2>
          <div
            className="mx-auto mt-2 h-1 w-20 rounded-full bg-accent"
            aria-hidden="true"
          />
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-muted-foreground sm:mt-3 sm:text-sm">
            {t("servicesSubtitle")}
          </p>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.label}>
                <Link
                  href={service.href}
                  className="flex h-full min-h-32 flex-col items-center gap-2 rounded-xl border border-border-subtle bg-surface p-3 text-center transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:min-h-0 sm:gap-4 sm:p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary-subtle text-primary sm:size-16">
                    <Icon className="size-6 sm:size-8" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold leading-tight text-primary-dark sm:text-sm">
                    {service.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
