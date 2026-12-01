import Link from "next/link";
import { ArrowRight, Building2, Globe, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * The three ways into the platform, as the artwork shows them: a tinted card
 * each, carrying a title, a line of explanation and an arrow badge, lifted
 * over the hero's lower edge.
 *
 * The artwork's wider set included "Approvisionnement & Actifs" and
 * "Tableaux de bord". Both are left out: correction G3 removes procurement
 * and stock from Version 1, and Part 1 section 2 lists them as Version 2.
 */
export async function HomeEntryCards() {
  const t = await getTranslations("home");

  const entries = [
    {
      href: "/offres",
      icon: Users,
      title: t("entryJobSeekerTitle"),
      text: t("entryJobSeekerText"),
      // Each card carries its own tint, as in the artwork.
      card: "bg-status-success-subtle",
      icons: "text-status-success",
      badge: "bg-status-success text-primary-foreground",
    },
    {
      href: "/employeurs",
      icon: Building2,
      title: t("entryEmployerTitle"),
      text: t("entryEmployerText"),
      card: "bg-status-info-subtle",
      icons: "text-status-info",
      badge: "bg-status-info text-primary-foreground",
    },
    {
      href: "/visas-travail",
      icon: Globe,
      title: t("entryVisaTitle"),
      text: t("entryVisaText"),
      card: "bg-accent-subtle",
      icons: "text-accent-hover",
      badge: "bg-accent text-accent-foreground",
    },
  ];

  return (
    <section aria-label={t("entryJobSeekerTitle")} className="relative z-10">
      <Container>
        <ul className="-mt-14 grid gap-3 sm:-mt-24 sm:grid-cols-3 sm:gap-4 lg:-mt-28">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <li key={entry.href}>
                <Link
                  href={entry.href}
                  className={`group flex h-full items-center gap-3 rounded-2xl ${entry.card} p-3.5 shadow-lg ring-1 ring-black/5 transition-shadow hover:shadow-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:p-4`}
                >
                  <Icon
                    className={`size-8 shrink-0 sm:size-9 ${entry.icons}`}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-primary-dark sm:text-[0.95rem]">
                      {entry.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-foreground/70">
                      {entry.text}
                    </span>
                  </span>

                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full ${entry.badge} transition-transform group-hover:translate-x-0.5`}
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
  );
}
