import Link from "next/link";
import { Building2, Globe, IdCard, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * Quick-access bar from the homepage artwork: one white card, items divided
 * by vertical rules.
 *
 * The artwork shows six entries, including "Approvisionnement & Actifs" and
 * "Tableaux de bord". Both are left out: correction G3 removes procurement
 * and stock from Version 1, and Part 1 §2 lists them as Version 2 scope.
 */
export async function HomeEntryCards() {
  const t = await getTranslations("home");

  const entries = [
    { href: "/offres", icon: Users, label: t("entryJobSeekers") },
    { href: "/employeurs", icon: Building2, label: t("entryEmployers") },
    { href: "/carte-anpe", icon: IdCard, label: t("entryCard") },
    { href: "/visas-travail", icon: Globe, label: t("entryVisas") },
  ];

  return (
    <section aria-label={t("entryJobSeekers")} className="relative z-10">
      <Container>
        <ul className="-mt-5 grid grid-cols-2 gap-2 sm:-mt-7 sm:gap-0 sm:grid-cols-2 sm:divide-y sm:divide-border-subtle sm:overflow-hidden sm:rounded-2xl sm:border sm:border-border-subtle sm:bg-surface sm:shadow-lg lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <li key={entry.href}>
                <Link
                  href={entry.href}
                  className="flex h-full min-h-20 flex-row items-center justify-start gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-3 text-left shadow-sm transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:min-h-0 sm:flex-col sm:justify-center sm:gap-3 sm:rounded-none sm:border-0 sm:px-4 sm:py-6 sm:text-center sm:shadow-none"
                >
                  <Icon
                    className="size-7 shrink-0 text-primary sm:size-10"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-bold text-primary-dark">
                    {entry.label}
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
