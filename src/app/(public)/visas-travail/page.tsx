import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Globe,
  Handshake,
  Search,
  Send,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import {
  VISA_REQUIRED_DOCUMENTS,
  VISA_STEPS,
  VISA_TOTAL_SLA_DAYS,
} from "@/config/workflows";

export const metadata: Metadata = {
  title: "Visas de travail",
};

/**
 * Public explainer for the work-visa circuit.
 *
 * Steps and documents come from config/workflows.ts, so this page cannot
 * drift from the staff screens: the circuit really is seven steps, not the
 * four a summary would suggest. Version 1 covers work visas only.
 */
export default async function VisasTravailPage() {
  const t = await getTranslations();
  const tp = await getTranslations("publicPages");
  const tn = await getTranslations("nav");

  const benefits: { icon: LucideIcon; title: string; text: string; tint: string }[] = [
    { icon: Globe, title: tp("visasBenefit1Title"), text: tp("visasBenefit1Text"), tint: "bg-status-success-subtle" },
    { icon: ShieldCheck, title: tp("visasBenefit2Title"), text: tp("visasBenefit2Text"), tint: "bg-accent-subtle" },
    { icon: Users, title: tp("visasBenefit3Title"), text: tp("visasBenefit3Text"), tint: "bg-status-success-subtle" },
    { icon: Handshake, title: tp("visasBenefit4Title"), text: tp("visasBenefit4Text"), tint: "bg-accent-subtle" },
  ];

  const who: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Building2, title: tp("visasWho1Title"), text: tp("visasWho1Text") },
    { icon: UserRound, title: tp("visasWho2Title"), text: tp("visasWho2Text") },
  ];

  /** Icons cycle; the steps themselves are the real seven. */
  const stepIcons: LucideIcon[] = [
    FileText,
    Search,
    ClipboardCheck,
    ShieldCheck,
    ShieldCheck,
    CheckCircle2,
    Globe,
  ];

  const documentLabels: Record<string, string> = {
    passeport: tp("docPassport"),
    diplome: tp("docDiploma"),
    contrat_travail: tp("docContract"),
    casier_judiciaire: tp("docPolice"),
    justificatif_entreprise: tp("docCompany"),
  };

  return (
    <>
      {/* Hero, as the other public pages carry. */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/anpe-visa-hero-2.webp"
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
          <nav aria-label={tp("visasTitle")} className="text-xs text-primary-foreground/70">
            <Link href="/" className="hover:text-primary-foreground">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-primary-foreground/90">{tp("visasTitle")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
            {tp("visasTitle")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[26rem] lg:max-w-[30rem]">
            {tp("visasSubtitle")}
          </p>
        </Container>
      </section>

      {/* What the agency brings to it. */}
      <section className="pt-8 pb-6 sm:pt-10">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li
                  key={benefit.title}
                  className={`flex h-full gap-3.5 rounded-2xl ${benefit.tint} p-5`}
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-canvas text-status-success">
                    <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-extrabold text-balance text-primary">
                      {benefit.title}
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-foreground/75">
                      {benefit.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* What it is, and who it is for. */}
      <section className="pb-6 sm:pb-8">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <div className="relative aspect-[1.51/1] overflow-hidden rounded-2xl sm:aspect-auto sm:h-full">
                <Image
                  src="/anpe-visa-doc.webp"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover object-left"
                />
              </div>

              <div className="rounded-2xl bg-canvas p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-balance text-primary sm:text-2xl">
                {tp("visasWhatTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
              <p className="mt-4 text-sm leading-7 text-foreground/75">
                {tp("visasWhatText")}
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-primary">
                <CheckCircle2 className="size-4 shrink-0 text-status-success" aria-hidden="true" />
                {tp("visasSlaTitle")} — {tp("visasSlaText", { days: VISA_TOTAL_SLA_DAYS })}
              </p>
              </div>
            </div>

            <div className="rounded-2xl bg-status-success-subtle p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {tp("visasWhoTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

              <ul className="mt-4 space-y-4">
                {who.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-canvas text-status-success">
                        <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-primary">{item.title}</h3>
                        <p className="mt-0.5 text-sm leading-6 text-foreground/75">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* The circuit, and what to bring. */}
      <section className="pb-6 sm:pb-8">
        <Container>
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {tp("visasHowTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {VISA_STEPS.map((step, index) => {
                  const Icon = stepIcons[index] ?? FileText;
                  const accent = index % 2 === 1;
                  return (
                    <li
                      key={step.key}
                      className="flex h-full gap-3 rounded-xl bg-canvas p-4"
                    >
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                          accent
                            ? "bg-accent-subtle text-accent-hover"
                            : "bg-status-success-subtle text-status-success"
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-balance text-primary-dark">
                          {step.order}. {t(`visa.steps.${step.key}`)}
                        </h3>
                        <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                          {step.slaDays
                            ? t("visa.sla.target", { days: step.slaDays })
                            : t(`visa.actors.${step.actor}`)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="rounded-2xl bg-canvas p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {tp("visasDocsTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

              <ul className="mt-4 space-y-2.5">
                {VISA_REQUIRED_DOCUMENTS.map((document) => (
                  <li
                    key={document}
                    className="flex items-start gap-2.5 text-sm text-foreground/80"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-status-success"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    {documentLabels[document] ?? document}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Start a file. */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col gap-5 rounded-2xl bg-primary-dark px-5 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:px-8 sm:py-7">
            <Globe
              className="size-9 shrink-0 text-primary-foreground/80"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 sm:border-r sm:border-white/20 sm:pr-5">
              <h2 className="text-lg font-extrabold text-primary-foreground sm:text-xl">
                {tp("visasCtaTitle")}
              </h2>
              <p className="mt-1 text-sm text-primary-foreground/80">
                {tp("visasCtaText")}
              </p>
            </div>
            <Button asChild variant="accent" className="w-full rounded-full px-6 sm:w-auto">
              <Link href="/connexion">
                <Send aria-hidden="true" />
                {tp("visasCta")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
