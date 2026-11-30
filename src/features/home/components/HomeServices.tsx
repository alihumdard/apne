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
    <section className="py-10">
      <Container>
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
            {t("servicesTitle")}
          </h2>
          <div
            className="mx-auto mt-2 h-1 w-20 rounded-full bg-accent"
            aria-hidden="true"
          />
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            {t("servicesSubtitle")}
          </p>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.label}>
                <Link
                  href={service.href}
                  className="flex h-full flex-col items-center gap-4 rounded-xl border border-border-subtle bg-surface p-6 text-center transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-primary-subtle text-primary">
                    <Icon className="size-8" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-primary-dark">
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
