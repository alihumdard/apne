import Link from "next/link";
import { ArrowRight, Building2, Globe, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * The three entry points from the homepage revision: job seeker, employer and
 * work visa. They overlap the hero, as in the mockup.
 */
export async function HomeEntryCards() {
  const t = await getTranslations("home");

  const cards = [
    {
      href: "/offres",
      icon: Users,
      title: t("entryJobSeekerTitle"),
      text: t("entryJobSeekerText"),
      tone: "bg-status-success-subtle text-status-success",
    },
    {
      href: "/employeurs",
      icon: Building2,
      title: t("entryEmployerTitle"),
      text: t("entryEmployerText"),
      tone: "bg-status-info-subtle text-status-info",
    },
    {
      href: "/visas-travail",
      icon: Globe,
      title: t("entryVisaTitle"),
      text: t("entryVisaText"),
      tone: "bg-accent-subtle text-accent-hover",
    },
  ];

  return (
    <section aria-label={t("entryJobSeekerTitle")} className="relative z-10">
      <Container>
        <ul className="-mt-8 grid gap-4 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="group flex h-full items-center gap-4 rounded-xl border border-border-subtle bg-surface p-5 shadow-sm transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${card.tone}`}
                    aria-hidden="true"
                  >
                    <Icon className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-primary-dark">
                      {card.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {card.text}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
