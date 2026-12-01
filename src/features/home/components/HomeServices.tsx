import {
  BadgeCheck,
  Compass,
  Globe,
  IdCard,
  Users,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * "Nos services" from the artwork: five tiles, each with a tinted icon chip
 * above its label, under a rule-flanked heading.
 */
export async function HomeServices() {
  const t = await getTranslations("home");

  const services: { icon: LucideIcon; label: string; tone: string }[] = [
    { icon: Compass, label: t("serviceOrientation"), tone: "bg-status-success-subtle text-status-success" },
    { icon: Users, label: t("serviceSupport"), tone: "bg-status-info-subtle text-status-info" },
    { icon: BadgeCheck, label: t("serviceValidation"), tone: "bg-primary-subtle text-primary" },
    { icon: IdCard, label: t("serviceCard"), tone: "bg-accent-subtle text-accent-hover" },
    { icon: Globe, label: t("serviceVisa"), tone: "bg-status-info-subtle text-status-info" },
  ];

  return (
    <section className="bg-canvas pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      <Container>
        {/* The heading sits between two short rules, as in the artwork. */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span className="h-px w-8 bg-border sm:w-16" aria-hidden="true" />
          <h2 className="text-center text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-3xl">
            {t("servicesTitle")}
          </h2>
          <span className="h-px w-8 bg-border sm:w-16" aria-hidden="true" />
        </div>

        <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          {t("servicesSubtitle")}
        </p>

        <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.label}
                className="flex h-full flex-col items-center gap-3 rounded-2xl bg-surface p-4 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_12px_28px_-10px_rgba(0,0,0,0.18)] sm:gap-3.5 sm:p-6"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-2xl sm:size-16 ${service.tone}`}
                  aria-hidden="true"
                >
                  <Icon className="size-6 sm:size-8" strokeWidth={1.7} />
                </span>
                <span className="text-xs font-bold leading-tight text-primary-dark sm:text-sm">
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
