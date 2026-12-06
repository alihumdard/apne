import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  FileText,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { siteSettings } from "@/config/settings";
import { ContactForm } from "@/features/contact/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

/** Contact details are placeholders until ANPE confirms them (correction G5). */
export default async function ContactPage() {
  const t = await getTranslations("publicPages");
  const tn = await getTranslations("nav");

  const details: {
    icon: LucideIcon;
    label: string;
    lines: string[];
    tint: string;
    swoosh: string;
  }[] = [
    {
      icon: MapPin,
      label: t("contactHq"),
      lines: [siteSettings.contact.address],
      tint: "bg-status-success-subtle",
      swoosh: "text-status-success",
    },
    {
      icon: Phone,
      label: t("contactPhone"),
      lines: [siteSettings.contact.phone],
      tint: "bg-accent-subtle",
      swoosh: "text-accent",
    },
    {
      icon: Mail,
      label: t("contactEmail"),
      lines: [siteSettings.contact.email],
      tint: "bg-status-success-subtle",
      swoosh: "text-status-success",
    },
    {
      icon: Clock,
      label: t("contactHours"),
      lines: t("contactHoursValue").split("\n"),
      tint: "bg-accent-subtle",
      swoosh: "text-accent",
    },
  ];

  const help: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Headphones, title: t("contactHelp1Title"), text: t("contactHelp1Text") },
    { icon: MessageSquare, title: t("contactHelp2Title"), text: t("contactHelp2Text") },
    { icon: FileText, title: t("contactHelp3Title"), text: t("contactHelp3Text") },
  ];

  return (
    <>
      {/* Hero, as the other public pages carry. */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/anpe-news-hero.webp"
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
          <nav aria-label={t("contactTitle")} className="text-xs text-primary-foreground/70">
            <Link href="/" className="hover:text-primary-foreground">
              {tn("public.home")}
            </Link>
            <span className="mx-1.5" aria-hidden="true">
              ›
            </span>
            <span className="text-primary-foreground/90">{t("contactTitle")}</span>
          </nav>
          <h1 className="mt-2 text-2xl font-extrabold text-balance text-primary-foreground sm:text-3xl lg:text-[2.4rem]">
            {t("contactTitle")}
          </h1>
          <div className="mt-3 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/85 sm:text-[0.95rem] sm:leading-7 md:max-w-[26rem] lg:max-w-[30rem]">
            {t("contactSubtitle")}
          </p>
        </Container>
      </section>

      {/* How to reach the agency. */}
      <section className="pt-8 pb-6 sm:pt-10">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {details.map((detail) => {
              const Icon = detail.icon;
              return (
                <li
                  key={detail.label}
                  className={`relative flex h-full gap-3.5 overflow-hidden rounded-2xl ${detail.tint} p-5`}
                >
                  <svg
                    viewBox="0 0 64 64"
                    className={`pointer-events-none absolute bottom-0 left-0 size-14 ${detail.swoosh}`}
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M0 64 L0 24 A40 40 0 0 0 40 64 Z" fill="currentColor" />
                  </svg>

                  <span className="relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-canvas text-status-success">
                    <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="relative min-w-0">
                    <h2 className="font-extrabold text-primary">{detail.label}</h2>
                    {detail.lines.map((line) => (
                      <p key={line} className="text-sm leading-6 text-foreground/75">
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-3 text-xs text-muted-foreground">
            {t("contactPlaceholderNotice")}
          </p>
        </Container>
      </section>

      {/* The form, and where the agency is. */}
      <section className="pb-6 sm:pb-8">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl bg-canvas p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {t("contactFormTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />
              <ContactForm />
            </div>

            <div className="flex flex-col rounded-2xl bg-canvas p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-primary sm:text-2xl">
                {t("contactMapTitle")}
              </h2>
              <div className="mt-2 h-1 w-20 rounded-full bg-accent" aria-hidden="true" />

              {/* OpenStreetMap rather than a keyed provider: no account to
                  hold and no third-party tracker on a public page. */}
              {/* The caption sits behind the frame, so the card still
                  names the place if the tiles cannot be reached — offline,
                  or behind a filter. */}
              <div className="relative mt-6 flex-1 overflow-hidden rounded-xl border border-border bg-status-success-subtle">
                <p className="absolute inset-0 flex items-center justify-center gap-2 p-4 text-center text-sm font-bold text-primary">
                  <MapPin className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  {t("contactMapCaption")}
                </p>
                <iframe
                  title={t("contactMapCaption")}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=2.0825%2C13.4954%2C2.1425%2C13.5354&layer=mapnik&marker=13.5154%2C2.1125"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="relative h-full min-h-64 w-full border-0"
                />
              </div>

              <div className="mt-4 flex gap-3.5 rounded-xl bg-status-success-subtle p-4">
                <MapPin
                  className="size-7 shrink-0 text-status-success"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="font-extrabold text-primary">
                    {t("contactFindTitle")}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-foreground/75">
                    {t("contactFindText")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Where else to turn. */}
      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <ul className="grid gap-5 rounded-2xl bg-canvas p-5 sm:p-6 lg:grid-cols-3 lg:divide-x lg:divide-border">
            {help.map((item) => {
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
    </>
  );
}
