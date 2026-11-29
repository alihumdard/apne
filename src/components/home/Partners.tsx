import { Building2, GraduationCap, Landmark, Users } from "lucide-react";

import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

const partners = [
  { icon: Landmark, label: "Ministère du Travail" },
  { icon: Building2, label: "Institutions nationales" },
  { icon: GraduationCap, label: "Organismes techniques" },
  { icon: Users, label: "Organisations professionnelles" },
];

export function Partners() {
  return (
    <section className="bg-white py-12">
      <Container>
        <SectionTitle align="center">Nos partenaires</SectionTitle>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.label}
                className="flex min-h-24 items-center gap-3 rounded-xl border border-gray-100 px-4"
              >
                <Icon className="shrink-0 text-[#087333]" size={30} />
                <span className="text-xs font-bold text-gray-700 sm:text-sm">{partner.label}</span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
