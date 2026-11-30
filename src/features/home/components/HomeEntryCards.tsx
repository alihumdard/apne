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
        <ul className="-mt-10 grid divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-lg sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {entries.map((entry) => {
            const Icon = entry.icon;
            return (
              <li key={entry.href}>
                <Link
                  href={entry.href}
                  className="flex h-full flex-col items-center justify-center gap-2.5 px-4 py-5 text-center transition-colors hover:bg-canvas focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <Icon
                    className="size-8 shrink-0 text-primary"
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
