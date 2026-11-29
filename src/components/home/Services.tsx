import { BadgeCheck, BriefcaseBusiness, GraduationCap, Landmark, UserCheck, Users } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Recherche d'emploi",
    text: "Accédez à des offres locales adaptées à votre qualification.",
  },
  {
    icon: Users,
    title: "Accompagnement",
    text: "Bénéficiez d'un suivi personnalisé pour construire votre projet.",
  },
  {
    icon: GraduationCap,
    title: "Formation professionnelle",
    text: "Développez vos compétences grâce aux programmes disponibles.",
  },
  {
    icon: Landmark,
    title: "Insertion des entreprises",
    text: "Publiez vos offres et trouvez les talents dont vous avez besoin.",
  },
  {
    icon: BadgeCheck,
    title: "Validation des offres",
    text: "Suivez la validation des opportunités publiées.",
  },
  {
    icon: UserCheck,
    title: "Carte ANPE",
    text: "Obtenez et consultez votre carte professionnelle.",
  },
];

export function Services() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <Container>
        <SectionTitle align="center" eyebrow="Nos services">
          Des solutions pour chaque parcours professionnel
        </SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-primary">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-primary-dark">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{service.text}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link href="/services" className="font-bold text-primary hover:text-primary-dark">
            Découvrir tous nos services →
          </Link>
        </div>
      </Container>
    </section>
  );
}
