import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Check,
  Eye,
  Gem,
  Handshake,
  Target,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "À propos de l'ANPE",
};

/**
 * The agency's own page: who it is, what it does and how it came to be.
 *
 * Its figures are illustrative placeholders pending real ANPE data, as the
 * homepage's are.
 */
export default async function AboutPage() {
  const t = await getTranslations("publicPages");
  const tn = await getTranslations("nav");

  const pillars = [
    {
      icon: Target,
      title: t("aboutMissionTitle"),
      text: t("aboutMissionText"),
      tint: "bg-status-success-subtle",
      rule: "bg-status-success",
      icons: "text-status-success",
    },
    {
      icon: Eye,
      title: t("aboutVisionTitle"),
      text: t("aboutVisionText"),
      tint: "bg-accent-subtle",
      rule: "bg-accent",
      icons: "text-accent-hover",
    },
  ];

  const values = [
    t("aboutValue1"),
    t("aboutValue2"),
    t("aboutValue3"),
    t("aboutValue4"),
    t("aboutValue5"),
  ];

  const role = [
    t("aboutRole1"),
    t("aboutRole2"),
    t("aboutRole3"),
    t("aboutRole4"),
  ];

  const figures = [
    { icon: Users, value: 100_482, label: t("aboutFigureSeekers") },
    { icon: Building2, value: 5_318, label: t("aboutFigureEmployers") },
    { icon: Briefcase, value: 25_740, label: t("aboutFigureOffers") },
    { icon: Handshake, value: 18_902, label: t("aboutFigurePlacements") },
  ];

  const history = [
    { year: "2003", text: t("aboutHistory2003"), accent: false },
    { year: "2010", text: t("aboutHistory2010"), accent: true },
    { year: "2018", text: t("aboutHistory2018"), accent: false },
    { year: t("aboutHistoryToday"), text: t("aboutHistoryTodayText"), accent: true },
  ];

  return (
    <>
      {/* Hero. The artwork already fades to the left, so the lead sits over
          its pale half rather than over a gradient laid on top. */}
      <section className="relative isolate overflow-hidden bg-canvas">
        {/* The artwork spans the band and fades to the left of its own
            accord, so the text rests on that pale half as it was drawn to.
            Hidden below md, where the band is too narrow for the building
            to read as anything but clutter behind the words. */}
        <div
          className="relative hidden aspect-[3.3/1] max-h-[calc(100svh-7.5rem)] md:block"
          aria-hidden="true"
        >
          <Image
            src="/anpe-about-hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            // Just shallower than the artwork's 3:1, so its own white
            // foot falls outside; the cap above only bites on a short
            // screen, where losing a little sky is the lesser cost.
            className="object-cover object-top"
          />
        </div>

        <Container className="relative py-8 sm:py-10 md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:py-0">
          <nav aria-label={t("aboutTitle")} className="text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-foreground/70">{t("aboutTitle")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary sm:text-3xl lg:text-[2.4rem]">
            {t("aboutTitle")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-md text-sm leading-6 text-foreground/75 sm:text-base sm:leading-7">
            {t("aboutLead")}
          </p>
        </Container>
      </section>

      {/* Mission, vision and values. The hero above is its own lead-in,
          so this band only needs room beneath it. */}
      <section className="pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pb-14">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`relative overflow-hidden rounded-2xl ${pillar.tint} p-5 sm:p-6`}
                >
                  <span
                    className={`absolute bottom-0 left-0 h-1.5 w-20 ${pillar.rule}`}
                    aria-hidden="true"
                  />
                  <h2 className="flex items-center gap-2.5 text-lg font-extrabold text-primary-dark">
                    <Icon className={`size-6 shrink-0 ${pillar.icons}`} strokeWidth={1.7} aria-hidden="true" />
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-foreground/75">
                    {pillar.text}
                  </p>
                </article>
              );
            })}

            <article className="relative overflow-hidden rounded-2xl bg-status-success-subtle p-5 sm:p-6">
              <span className="absolute bottom-0 left-0 h-1.5 w-20 bg-status-success" aria-hidden="true" />
              <h2 className="flex items-center gap-2.5 text-lg font-extrabold text-primary-dark">
                <Gem className="size-6 shrink-0 text-status-success" strokeWidth={1.7} aria-hidden="true" />
                {t("aboutValuesTitle")}
              </h2>
              <ul className="mt-2.5 space-y-1.5">
                {values.map((value) => (
                  <li key={value} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-status-success" strokeWidth={2.4} aria-hidden="true" />
                    {value}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      {/* The agency's role, beside the independence monument. */}
      <section className="pb-10 sm:pb-12 lg:pb-14">
        <Container className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/anpe-monument-square.webp"
              alt=""
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-[1.75rem]">
              {t("aboutRoleTitle")}
            </h2>
            <p className="mt-3 text-sm leading-6 text-foreground/75 sm:text-base sm:leading-7">
              {t("aboutRoleText")}
            </p>
            <ul className="mt-5 space-y-2.5">
              {role.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80 sm:text-[0.95rem]">
                  <Check className="mt-0.5 size-5 shrink-0 text-status-success" strokeWidth={2.2} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Figures. */}
      <section className="pb-10 sm:pb-12 lg:pb-14">
        <Container>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary-foreground/15 lg:grid-cols-4">
            {figures.map((figure) => {
              const Icon = figure.icon;
              return (
                <div
                  key={figure.label}
                  className="flex items-center gap-3 bg-primary px-4 py-6 sm:px-6"
                >
                  <Icon className="size-7 shrink-0 text-primary-foreground/70 sm:size-8" strokeWidth={1.6} aria-hidden="true" />
                  <div className="min-w-0">
                    <dd className="text-xl font-extrabold text-primary-foreground sm:text-2xl">
                      {formatNumber(figure.value)}
                    </dd>
                    <dt className="text-xs text-primary-foreground/75">
                      {figure.label}
                    </dt>
                  </div>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>

      {/* History. */}
      <section className="pb-10 sm:pb-12 lg:pb-14">
        <Container>
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-[1.75rem]">
            {t("aboutHistoryTitle")}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

          {/* The connecting line turns four dates into one story; drawn only
              where they sit in a row. */}
          <ol className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <span
              className="absolute top-2.5 right-[12.5%] left-[12.5%] hidden h-px bg-border lg:block"
              aria-hidden="true"
            />
            {history.map((entry) => (
              <li key={entry.year} className="relative">
                <span
                  className={`block size-5 rounded-full border-4 border-canvas ${
                    entry.accent ? "bg-accent" : "bg-status-success"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`mt-3 inline-block rounded-lg px-3 py-1 text-sm font-extrabold ${
                    entry.accent
                      ? "bg-accent-subtle text-accent-hover"
                      : "bg-status-success-subtle text-status-success"
                  }`}
                >
                  {entry.year}
                </span>
                <p className="mt-2.5 text-sm leading-6 text-foreground/75">
                  {entry.text}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
