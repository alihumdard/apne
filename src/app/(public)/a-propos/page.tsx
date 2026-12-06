import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  Handshake,
  Scale,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "À propos de l'ANPE",
};

/**
 * The agency's own page: who it is, what it stands for and how it came to
 * be. Its figures are illustrative placeholders pending real ANPE data.
 */
export default async function AboutPage() {
  const t = await getTranslations("publicPages");
  const tn = await getTranslations("nav");

  /** `swoosh` tints the card's corner mark, alternating as the design does. */
  const values: {
    icon: LucideIcon;
    title: string;
    text: string;
    swoosh: string;
  }[] = [
    { icon: Users, title: t("aboutValue1"), text: t("aboutValue1Text"), swoosh: "text-status-success" },
    { icon: Handshake, title: t("aboutValue2"), text: t("aboutValue2Text"), swoosh: "text-accent" },
    { icon: Scale, title: t("aboutValue3"), text: t("aboutValue3Text"), swoosh: "text-status-success" },
    { icon: Award, title: t("aboutValue4"), text: t("aboutValue4Text"), swoosh: "text-accent" },
  ];

  const role = [
    t("aboutRole1"),
    t("aboutRole2"),
    t("aboutRole3"),
    t("aboutRole4"),
    t("aboutRole5"),
  ];

  const figures: { icon: LucideIcon; value: string; label: string }[] = [
    { icon: Users, value: t("aboutFigure1"), label: t("aboutFigure1Label") },
    { icon: Building2, value: t("aboutFigure2"), label: t("aboutFigure2Label") },
    { icon: GraduationCap, value: t("aboutFigure3"), label: t("aboutFigure3Label") },
    { icon: Briefcase, value: t("aboutFigure4"), label: t("aboutFigure4Label") },
  ];

  const history = [
    { year: "2010", text: t("aboutHistory2010"), current: false },
    { year: "2015", text: t("aboutHistory2015"), current: false },
    { year: "2020", text: t("aboutHistory2020"), current: false },
    { year: "2024", text: t("aboutHistory2024"), current: true },
  ];

  return (
    <>
      {/* Hero. The artwork's left half is dark green, so the text reads
          white over it and needs no scrim of its own. */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/anpe-about-hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-contain object-right-top sm:object-cover sm:object-top"
          />

          {/* The artwork's green/white edge is a diagonal curve, so a text
              block narrow enough to clear it at the top still crosses it at
              the bottom. This fades the left side dark instead, which holds
              at every width. */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-primary-dark from-45% via-primary-dark/70 via-60% to-transparent to-75% sm:bg-gradient-to-r sm:from-primary-dark sm:via-primary-dark/80 sm:via-30% sm:to-transparent sm:to-55%"
            aria-hidden="true"
          />
        </div>

        <Container className="relative flex flex-col justify-end pt-36 pb-8 sm:min-h-[20rem] sm:justify-center sm:pt-12 sm:pb-12 lg:min-h-[22rem]">
          <nav aria-label={t("aboutTitle")} className="text-xs text-primary-foreground/70">
            <Link href="/" className="hover:text-primary-foreground">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-primary-foreground/90">{t("aboutTitle")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
            {t("aboutTitle")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          {/* Held to the artwork's dark left third: wider and the lines run
              onto the bright building, where white text disappears. */}
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[24rem] lg:max-w-[26rem]">
            {t("aboutLead")}
          </p>
        </Container>
      </section>

      {/* Mission and vision, beside the counsellors. */}
      <section className="pt-8 pb-6 sm:pt-10 sm:pb-8">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/anpe-about-counsel.webp"
                alt=""
                width={1200}
                height={682}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="h-full w-full object-cover"
              />
            </div>

            <article className="rounded-2xl bg-status-success-subtle p-5 sm:p-6">
              <h2 className="text-lg font-extrabold text-primary sm:text-xl">
                {t("aboutMissionTitle")}
              </h2>
              <div className="mt-2 h-1 w-14 rounded-full bg-accent" aria-hidden="true" />
              <p className="mt-3 text-sm leading-6 text-foreground/75">
                {t("aboutMissionText")}
              </p>
            </article>

            <article className="rounded-2xl bg-accent-subtle p-5 sm:p-6">
              <h2 className="text-lg font-extrabold text-primary sm:text-xl">
                {t("aboutVisionTitle")}
              </h2>
              <div className="mt-2 h-1 w-14 rounded-full bg-accent" aria-hidden="true" />
              <p className="mt-3 text-sm leading-6 text-foreground/75">
                {t("aboutVisionText")}
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* Values and role, side by side. */}
      <section className="py-6 sm:py-8">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
            <div>
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {t("aboutValuesTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {values.map((value) => {
                  const Icon = value.icon;
                  return (
                    <li
                      key={value.title}
                      className="relative overflow-hidden rounded-2xl bg-canvas p-4 text-center"
                    >
                      {/* The same corner mark the service cards carry. */}
                      <svg
                        viewBox="0 0 64 64"
                        className={`pointer-events-none absolute bottom-0 left-0 size-12 ${value.swoosh}`}
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M0 64 L0 24 A40 40 0 0 0 40 64 Z" fill="currentColor" />
                      </svg>

                      <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-status-success-subtle text-status-success">
                        <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <h3 className="mt-2.5 font-extrabold text-primary">
                        {value.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-foreground/70">
                        {value.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {t("aboutRoleTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

              <ul className="mt-5 space-y-2.5 rounded-2xl bg-canvas p-5">
                {role.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-status-success"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Figures. */}
      <section className="py-6 sm:py-8">
        <Container>
          <div className="rounded-2xl bg-canvas px-5 py-6 sm:px-6">
            <h2 className="text-lg font-extrabold text-primary sm:text-xl">
              {t("aboutFiguresTitle")}
            </h2>
            <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

            <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-primary/10">
              {figures.map((figure) => {
                const Icon = figure.icon;
                return (
                  <div key={figure.label} className="flex items-center gap-3 lg:px-4 lg:first:pl-0">
                    <Icon
                      className="size-8 shrink-0 text-primary"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dd className="text-xl font-extrabold text-primary-dark">
                        {figure.value}
                      </dd>
                      <dt className="text-xs leading-5 text-foreground/70">
                        {figure.label}
                      </dt>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </Container>
      </section>

      {/* History. */}
      <section className="pt-6 pb-16 sm:pt-8 sm:pb-20">
        <Container>
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
            {t("aboutHistoryTitle")}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

          <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1.5fr)]">
            {/* Photo, text and dates are three columns of the same row, as
                the mission/vision band above is. */}
            {/* Photo and paragraph share their own row so the picture
                sizes to the text beside it: the two start and end level,
                as the design has them. */}
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:aspect-auto sm:min-h-44">
                <Image
                  src="/anpe-monument-square.webp"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>

              <p className="self-center text-sm leading-6 text-foreground/75">
                {t("aboutHistoryText")}
              </p>
            </div>

            {/* Each date is a row of its own, the four sharing the column's
                height equally so they line up against the photo beside
                them rather than bunching at one end. */}
            <ol className="relative space-y-2.5 pl-7 lg:pr-6">
              <span
                className="absolute inset-y-4 left-[0.4rem] w-px bg-accent/30"
                aria-hidden="true"
              />
              {history.map((entry) => (
                <li
                  key={entry.year}
                  className={`relative flex items-center gap-4 rounded-xl px-3 py-2 ${
                    entry.current ? "bg-accent-subtle" : "bg-canvas"
                  }`}
                >
                  <span
                    className={`absolute top-1/2 -left-7 size-3.5 -translate-y-1/2 rounded-full border-2 ${
                      entry.current
                        ? "border-accent bg-accent"
                        : "border-accent bg-surface"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`inline-block w-[4.5rem] shrink-0 rounded-lg px-2 py-1 text-center text-sm font-extrabold ${
                      entry.current
                        ? "bg-accent text-accent-foreground"
                        : "bg-status-success-subtle text-primary"
                    }`}
                  >
                    {entry.year}
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-sm leading-6 ${
                      entry.current
                        ? "font-semibold text-primary-dark"
                        : "text-foreground/75"
                    }`}
                  >
                    {entry.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
