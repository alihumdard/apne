import { BriefcaseBusiness, Building2, Landmark } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/Container";

export function JobSearch() {
  const cards = [
    {
      href: "/offres",
      icon: BriefcaseBusiness,
      title: "Je cherche un emploi",
      text: "Consultez les offres disponibles",
    },
    {
      href: "/inscription",
      icon: Building2,
      title: "Je suis employeur",
      text: "Publiez vos offres d'emploi",
    },
    {
      href: "/services",
      icon: Landmark,
      title: "Visa de travail",
      text: "Découvrez les procédures",
    },
  ];

  return (
    <section className="relative z-10 pb-8" aria-label="Accès rapides">
      <Container>
        <div className="-mt-8 grid overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="flex items-center gap-4 border-b border-gray-100 px-5 py-5 transition hover:bg-green-50 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center text-primary">
                  <Icon size={34} strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block font-bold text-primary-dark">{card.title}</span>
                  <span className="mt-1 block text-xs text-gray-500">{card.text}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
