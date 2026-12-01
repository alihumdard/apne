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
    <section aria-label={t("entryJobSeekerTitle")} className="py-5 sm:py-7">
      <Container>
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <li key={entry.href}>
                <Link
                  href={entry.href}
                  className={`group flex h-full items-center gap-3 rounded-2xl ${entry.card} p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05),0_10px_28px_-14px_rgba(0,0,0,0.15)] ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_14px_32px_-12px_rgba(0,0,0,0.2)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:p-4`}
                >
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface/80 sm:size-12"
                    aria-hidden="true"
                  >
                    <Icon
                      className={`size-6 sm:size-7 ${entry.icons}`}
                      strokeWidth={1.7}
                    />
                  </span>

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
