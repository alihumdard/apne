import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

const jobs = [
  { title: "Agent administratif", company: "Entreprise partenaire", location: "Niamey", salary: "150 000 FCFA" },
  { title: "Technicien en maintenance", company: "Industrie & Services", location: "Maradi", salary: "À négocier" },
  { title: "Conseiller clientèle", company: "Institution financière", location: "Zinder", salary: "175 000 FCFA" },
];

export function LatestJobs() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Opportunités récentes">
            Dernières offres d'emploi
          </SectionTitle>
          <Link href="/offres" className="flex items-center gap-2 font-bold text-[#087333]">
            Toutes les offres <ArrowRight size={17} />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {jobs.map((job) => (
            <article key={job.title} className="rounded-2xl border border-gray-200 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F28C18]">Offre récente</p>
              <h3 className="mt-3 text-xl font-bold text-[#064D25]">{job.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{job.company}</p>
              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  <MapPin size={16} /> {job.location}
                </span>
                <span className="font-bold text-[#087333]">{job.salary}</span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
