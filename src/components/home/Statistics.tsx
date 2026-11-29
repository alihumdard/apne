import { BriefcaseBusiness, Building2, GraduationCap, Handshake, Target, Users } from "lucide-react";

import { Container } from "@/components/common/Container";

const statistics = [
  { icon: BriefcaseBusiness, value: "1 250+", label: "Offres disponibles" },
  { icon: Users, value: "18 000+", label: "Chercheurs accompagnés" },
  { icon: Building2, value: "850+", label: "Entreprises partenaires" },
  { icon: GraduationCap, value: "320+", label: "Actions de formation" },
];

export function Statistics() {
  return (
    <section className="pb-12">
      <Container>
        <div className="grid overflow-hidden rounded-xl border border-gray-100 bg-white md:grid-cols-2">
          <div className="relative flex min-h-52 items-center justify-center overflow-hidden bg-linear-to-br from-status-info-subtle to-accent-subtle">
            <div className="absolute inset-x-8 bottom-0 h-36 rounded-t-[48px] bg-white shadow-xl" />
            <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full bg-primary">
              <span className="text-3xl font-extrabold text-white">ANPE</span>
            </div>
          </div>
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">ANPE Niger</p>
            <h2 className="mt-2 text-2xl font-extrabold text-primary-dark">Notre mission</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Promouvoir l'emploi, faciliter l'insertion professionnelle et
              accompagner les demandeurs d'emploi ainsi que les entreprises.
            </p>
            <div className="mt-5 flex gap-6 text-sm">
              <div><Target className="mb-1 text-primary" size={20} /><span>Orienter</span></div>
              <div><Handshake className="mb-1 text-primary" size={20} /><span>Accompagner</span></div>
              <div><GraduationCap className="mb-1 text-primary" size={20} /><span>Former</span></div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-100 bg-gray-100 lg:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white px-4 py-8 text-center sm:px-6">
                <Icon className="mx-auto text-accent" size={28} />
                <p className="mt-3 text-2xl font-extrabold text-primary-dark">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
