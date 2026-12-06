import Image from "next/image";
import {
  BadgeCheck,
  Check,
  CircleCheck,
  IdCard,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { CardVerifier } from "@/features/cards/components/CardVerifier";

export const metadata: Metadata = {
  title: "Carte ANPE",
};

/**
 * Public explainer for the ANPE card, with its verification panel.
 *
 * Version 1 is QR only — no NFC, which is a later option.
 */
export default async function CarteAnpePage() {
  const t = await getTranslations("publicPages");

  const trust: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: ShieldCheck, title: t("cardTrust1Title"), text: t("cardTrust1Text") },
    { icon: CircleCheck, title: t("cardTrust2Title"), text: t("cardTrust2Text") },
    { icon: BadgeCheck, title: t("cardTrust3Title"), text: t("cardTrust3Text") },
  ];

  const features = [
    t("cardFeature1"),
    t("cardFeature2"),
    t("cardFeature3"),
    t("cardFeature4"),
  ];

  return (
    <>
      {/* Hero. The panel below overlaps it, so the artwork is taller than
          the other pages' and the lead sits in its upper half. */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/anpe-card-hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-contain object-right-top sm:object-cover sm:object-top"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-primary-dark from-45% via-primary-dark/70 via-60% to-transparent to-75% sm:bg-gradient-to-r sm:from-primary-dark sm:via-primary-dark/80 sm:via-30% sm:to-transparent sm:to-55%"
            aria-hidden="true"
          />
        </div>

        <Container className="relative py-8 sm:py-10 md:absolute md:inset-x-0 md:top-0 md:flex md:flex-col md:justify-center md:pt-12 md:pb-0 lg:pt-16">
          <h1 className="text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem] lg:leading-tight">
            {t("cardTitle")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[21rem] lg:max-w-[24rem]">
            {t("cardSubtitle")}
          </p>
        </Container>
      </section>

      {/* The verifier, lifted over the hero as the design has it. */}
      <section className="relative z-10 md:-mt-28 lg:-mt-32">
        <Container>
          <CardVerifier />
        </Container>
      </section>

      {/* Why the check can be trusted. */}
      <section className="pt-6 pb-6 sm:pt-8">
        <Container>
          <ul className="grid gap-5 rounded-2xl bg-status-success-subtle p-5 sm:p-6 lg:grid-cols-3 lg:divide-x lg:divide-primary/10">
            {trust.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex gap-3.5 lg:px-5 lg:first:pl-0 lg:last:pr-0">
                  <Icon
                    className="size-8 shrink-0 text-status-success"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h2 className="font-extrabold text-primary">{item.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-foreground/75">
                      {item.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* What the card is — kept from the earlier page, which the new
          design drops but which is the only place this is explained. */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="rounded-2xl bg-canvas p-5 sm:p-6">
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-primary sm:text-2xl">
              <IdCard className="size-6 shrink-0" strokeWidth={1.7} aria-hidden="true" />
              {t("cardWhatTitle")}
            </h2>
            <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

            <p className="mt-4 text-sm leading-7 text-foreground/75">
              {t("cardWhatText")}
            </p>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground/80">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-status-success"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
