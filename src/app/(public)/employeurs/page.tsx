import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Handshake,
  Laptop,
  ShieldCheck,
  Target,
  UserPlus,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Espace employeurs",
};

/**
 * Public landing for employers: why to recruit through the agency, what it
 * offers them, and how to begin.
 */
export default async function EmployeursPage() {
  const t = await getTranslations("publicPages");
  const tn = await getTranslations("nav");

  /** `tint` colours the card; `swoosh` its bottom-left corner mark. */
  const why: {
    icon: LucideIcon;
    title: string;
    text: string;
    tint: string;
    swoosh: string;
  }[] = [
    {
      icon: Users,
      title: t("employersWhy1Title"),
      text: t("employersWhy1Text"),
      tint: "bg-status-success-subtle",
      swoosh: "text-status-success",
    },
    {
      icon: ShieldCheck,
      title: t("employersWhy2Title"),
      text: t("employersWhy2Text"),
      tint: "bg-accent-subtle",
      swoosh: "text-accent",
    },
    {
      icon: Target,
      title: t("employersWhy3Title"),
      text: t("employersWhy3Text"),
      tint: "bg-status-success-subtle",
      swoosh: "text-status-success",
    },
    {
      icon: BarChart3,
      title: t("employersWhy4Title"),
      text: t("employersWhy4Text"),
      tint: "bg-accent-subtle",
      swoosh: "text-accent",
    },
  ];

  const services: {
    icon: LucideIcon;
    title: string;
    text: string;
    swoosh: string;
    href: string;
  }[] = [
    {
      icon: Briefcase,
      title: t("employersService1Title"),
      text: t("employersService1Text"),
      swoosh: "text-status-success",
      href: "/inscription",
    },
    {
      icon: Users,
      title: t("employersService2Title"),
      text: t("employersService2Text"),
      swoosh: "text-accent",
      href: "/inscription",
    },
    {
      icon: GraduationCap,
      title: t("employersService3Title"),
      text: t("employersService3Text"),
      swoosh: "text-status-success",
      href: "/contact",
    },
    {
      icon: Handshake,
      title: t("employersService4Title"),
      text: t("employersService4Text"),
      swoosh: "text-status-success",
      href: "/contact",
    },
    {
      icon: BarChart3,
      title: t("employersService5Title"),
      text: t("employersService5Text"),
      swoosh: "text-accent",
      href: "/contact",
    },
    {
      icon: FileText,
      title: t("employersService6Title"),
      text: t("employersService6Text"),
      swoosh: "text-accent",
      href: "/contact",
    },
  ];

  const steps = [
    { icon: FileText, title: t("employersStep1Title"), text: t("employersStep1Text"), tint: "bg-status-success-subtle", tone: "text-status-success" },
    { icon: UserRound, title: t("employersStep2Title"), text: t("employersStep2Text"), tint: "bg-accent-subtle", tone: "text-accent-hover" },
    { icon: Users, title: t("employersStep3Title"), text: t("employersStep3Text"), tint: "bg-status-success-subtle", tone: "text-status-success" },
    { icon: CheckCircle2, title: t("employersStep4Title"), text: t("employersStep4Text"), tint: "bg-accent-subtle", tone: "text-accent-hover" },
  ];

  return (
    <>
      {/* Hero, as on /services and /a-propos: the artwork's left side is
          dark green and the fade keeps every line of the lead on it. */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/anpe-employers-hero.webp"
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
          <nav aria-label={t("employersTitle")} className="text-xs text-primary-foreground/70">
            <Link href="/" className="hover:text-primary-foreground">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-primary-foreground/90">{t("employersTitle")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
            {t("employersTitle")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[26rem] lg:max-w-[30rem]">
            {t("employersSubtitle")}
          </p>
        </Container>
      </section>

      {/* Why recruit through the agency. */}
      <section className="pt-8 pb-6 sm:pt-10 sm:pb-8">
        <Container>
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-[1.75rem]">
            {t("employersWhyTitle")}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl ${item.tint} p-5`}
                >
                  <svg
                    viewBox="0 0 64 64"
                    className={`pointer-events-none absolute bottom-0 left-0 size-14 ${item.swoosh}`}
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M0 64 L0 24 A40 40 0 0 0 40 64 Z" fill="currentColor" />
                  </svg>

                  <div className="flex items-start gap-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-canvas text-status-success">
                      <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-1 font-extrabold text-balance text-primary">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-6 text-foreground/75">
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* What the agency offers them. */}
      <section className="pb-6 sm:pb-8">
        <Container>
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-[1.75rem]">
            {t("employersServicesTitle")}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.title}>
                  <Link
                    href={service.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-canvas p-5 transition-shadow hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_14px_30px_-12px_rgba(0,0,0,0.18)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:p-6"
                  >
                    <svg
                      viewBox="0 0 64 64"
                      className={`pointer-events-none absolute bottom-0 left-0 size-16 ${service.swoosh}`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M0 64 L0 24 A40 40 0 0 0 40 64 Z" fill="currentColor" />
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

      {/* How it works. */}
      <section className="pb-6 sm:pb-8">
        <Container>
          <h2 className="text-xl font-extrabold text-primary sm:text-2xl lg:text-[1.75rem]">
            {t("employersHowTitle")}
          </h2>
          <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

          {/* Each step is its own card so the four read as equal columns;
              loose on the background their uneven wrapping made the row
              look misaligned. The connector sits between the cards. */}
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="relative flex">
                  <div className="flex h-full w-full flex-col rounded-2xl bg-canvas p-5 text-center">
                    <span
                      className={`mx-auto flex size-12 items-center justify-center rounded-full ${step.tint} ${step.tone}`}
                      aria-hidden="true"
                    >
                      <Icon className="size-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-3 font-bold text-balance text-primary-dark">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-6 text-muted-foreground">
                      {step.text}
                    </p>
                  </div>

                  {index < steps.length - 1 ? (
                    <ArrowRight
                      className="absolute top-1/2 -right-3 z-10 hidden size-5 -translate-y-1/2 text-status-success lg:block"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Sign up. */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col gap-5 rounded-2xl bg-primary-dark px-5 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:px-8 sm:py-7">
            <Laptop
              className="size-9 shrink-0 text-primary-foreground/80"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 sm:border-r sm:border-white/20 sm:pr-5">
              <h2 className="text-lg font-extrabold text-primary-foreground sm:text-xl">
                {t("employersCtaTitle")}
              </h2>
              <p className="mt-1 text-sm text-primary-foreground/80">
                {t("employersCtaText")}
              </p>
            </div>
            <Button asChild variant="accent" className="w-full rounded-full px-6 sm:w-auto">
              <Link href="/inscription">
                <UserPlus aria-hidden="true" />
                {t("employersCta")}
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
