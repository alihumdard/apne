import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  GraduationCap,
  Handshake,
  Headphones,
  Mail,
  PersonStanding,
  Settings,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Nos services",
};

/**
 * What the agency offers, grouped by who it is for.
 *
 * The audience row labels the three groups the specification names; the
 * service cards below cover all of them, so it reads as a legend rather
 * than a filter that would hide two thirds of the page.
 */
export default async function ServicesPage() {
  const t = await getTranslations("servicesPage");
  const tn = await getTranslations("nav");

  const audiences = [
    { icon: Users, label: t("audienceSeekers"), active: true },
    { icon: Building2, label: t("audienceEmployers"), active: false },
    { icon: Handshake, label: t("audiencePartners"), active: false },
  ];

  /** `swoosh` tints the card's bottom-left corner mark, as the design does. */
  const services: {
    icon: LucideIcon;
    title: string;
    text: string;
    swoosh: string;
    href: string;
  }[] = [
    {
      icon: Briefcase,
      title: t("service1Title"),
      text: t("service1Text"),
      swoosh: "text-status-success",
      href: "/offres",
    },
    {
      icon: GraduationCap,
      title: t("service2Title"),
      text: t("service2Text"),
      swoosh: "text-accent",
      href: "/inscription",
    },
    {
      icon: Users,
      title: t("service3Title"),
      text: t("service3Text"),
      swoosh: "text-status-success",
      href: "/contact",
    },
    {
      icon: FileText,
      title: t("service4Title"),
      text: t("service4Text"),
      swoosh: "text-status-success",
      href: "/contact",
    },
    {
      icon: PersonStanding,
      title: t("service5Title"),
      text: t("service5Text"),
      swoosh: "text-accent",
      href: "/contact",
    },
    {
      icon: BarChart3,
      title: t("service6Title"),
      text: t("service6Text"),
      swoosh: "text-accent",
      href: "/actualites",
    },
  ];

  const steps = [
    { icon: FileText, title: t("how1Title"), text: t("how1Text"), tint: "bg-status-success-subtle", tone: "text-status-success" },
    { icon: UserRound, title: t("how2Title"), text: t("how2Text"), tint: "bg-accent-subtle", tone: "text-accent-hover" },
    { icon: Settings, title: t("how3Title"), text: t("how3Text"), tint: "bg-status-success-subtle", tone: "text-status-success" },
    { icon: CheckCircle2, title: t("how4Title"), text: t("how4Text"), tint: "bg-accent", tone: "text-accent-foreground" },
  ];

  return (
    <>
      {/* Hero. The artwork is dark green on the left and carries its own
          curve, so the lead reads white over it; the fade keeps every line
          on the dark side, since that boundary is a diagonal. */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/anpe-services-hero-3.webp"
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

        <Container className="relative flex flex-col justify-end pt-36 pb-8 sm:min-h-[20rem] sm:justify-center sm:pt-12 sm:pb-12 lg:min-h-[22rem]">
          <nav aria-label={t("title")} className="text-xs text-primary-foreground/70">
            <Link href="/" className="hover:text-primary-foreground">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-primary-foreground/90">{t("title")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
            {t("title")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[26rem] lg:max-w-[30rem]">
            {t("lead")}
          </p>
        </Container>
      </section>

      {/* Who the services are for. */}
      <section className="pt-8 pb-6 sm:pt-10 sm:pb-8">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-3">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              return (
                <li
                  key={audience.label}
                  className={`flex items-center justify-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-bold ${
                    audience.active
                      ? "bg-primary text-primary-foreground"
                      : "bg-status-success-subtle text-primary-dark"
                  }`}
                >
                  <Icon className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  {audience.label}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* The services themselves. */}
      <section className="pb-8 sm:pb-10">
        <Container>
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-[1.75rem]">
            {t("mainTitle")}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

          <ul className="mt-6 grid gap-4 sm:mt-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.title}>
                  <Link
                    href={service.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-canvas p-5 transition-shadow hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_14px_30px_-12px_rgba(0,0,0,0.18)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:p-6"
                  >
                    {/* The corner mark from the design: a quarter-ring that
                        hugs the card's bottom-left radius. */}
                    <svg
                      viewBox="0 0 64 64"
                      className={`pointer-events-none absolute bottom-0 left-0 size-16 ${service.swoosh}`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 64 L0 24 A40 40 0 0 0 40 64 Z"
                        fill="currentColor"
                      />
                    </svg>

                    <div className="flex items-start gap-3.5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-status-success-subtle text-status-success">
                        <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <h3 className="mt-1 font-extrabold text-balance text-primary">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-6 text-foreground/75">
                      {service.text}
                    </p>

                    <span
                      className="mt-4 flex size-8 items-center justify-center self-end rounded-full bg-accent text-accent-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <ArrowRight className="size-4" strokeWidth={2.2} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* How to use them. */}
      <section className="pb-8 sm:pb-10">
        <Container>
          <div className="rounded-2xl bg-canvas px-5 py-8 sm:px-8 sm:py-10">
            <h2 className="text-lg font-extrabold text-primary sm:text-xl lg:text-2xl">
              {t("howTitle")}
            </h2>
            <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

            <ol className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-0">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.title} className="flex items-start gap-3 lg:pr-3">
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-full ${step.tint} ${step.tone}`}
                      aria-hidden="true"
                    >
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-primary-dark">
                        {index + 1}. {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {step.text}
                      </p>
                    </div>
                    {/* The step arrow belongs between the steps, so the last
                        one does not carry it. */}
                    {index < steps.length - 1 ? (
                      <ArrowRight
                        className="mt-2.5 hidden size-5 shrink-0 text-status-success lg:block"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </section>

      {/* Help. */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col gap-5 rounded-2xl bg-primary-dark px-5 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:px-8 sm:py-7">
            <Headphones
              className="size-9 shrink-0 text-primary-foreground/80"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 sm:border-l sm:border-white/20 sm:pl-5">
              <h2 className="text-lg font-extrabold text-primary-foreground sm:text-xl">
                {t("helpTitle")}
              </h2>
              <p className="mt-1 text-sm text-primary-foreground/80">
                {t("helpText")}
              </p>
            </div>
            <Button asChild variant="accent" className="w-full rounded-full px-6 sm:w-auto">
              <Link href="/contact">
                <Mail aria-hidden="true" />
                {t("helpCta")}
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
