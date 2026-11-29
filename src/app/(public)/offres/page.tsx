import type { Metadata } from "next";
import { BriefcaseBusiness, Laptop, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Offres d'emploi",
};

export default function OffresPage() {
  return (
    <main className="bg-[#F5F7F6] pb-16">
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="flex items-center gap-3 text-3xl font-extrabold text-[#064D25]">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F28C18] text-white">
              <BriefcaseBusiness size={24} />
            </span>
            Offres d'emploi
          </h1>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <form className="grid gap-3 rounded-lg border border-gray-100 bg-white p-3 md:grid-cols-4">
          <input className="h-11 rounded-md border border-gray-200 px-3 text-sm" placeholder="Mot-clé ou entreprise" />
          <select className="h-11 rounded-md border border-gray-200 px-3 text-sm" defaultValue="">
            <option value="" disabled>Région</option>
            <option>Niamey</option><option>Maradi</option><option>Zinder</option>
          </select>
          <select className="h-11 rounded-md border border-gray-200 px-3 text-sm" defaultValue="">
            <option value="" disabled>Secteur</option>
            <option>Administration</option><option>Informatique</option><option>BTP</option>
          </select>
          <button className="h-11 rounded-md bg-[#087333] text-sm font-bold text-white" type="submit">
            Rechercher
          </button>
        </form>
        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-lg border border-gray-100 bg-white p-5">
            <p className="font-bold text-[#064D25]">Filtres</p>
            {["Secteur", "Région", "Expérience", "Niveau"].map((filter) => (
              <div key={filter} className="mt-5 border-t border-gray-100 pt-4">
                <p className="text-sm font-bold text-gray-700">{filter}</p>
              </div>
            ))}
          </aside>
          <section>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600"><strong className="text-[#064D25]">2 980</strong> offres trouvées</p>
              <select className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"><option>Plus récent</option></select>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                ["Technicien informatique", "Société Minière du Niger", "Niamey"],
                ["Conducteur de travaux", "GTP Niger SARL", "Niamey"],
                ["Chargé des ressources humaines", "Niger Services", "Tillabéri"],
                ["Agent de sécurité", "Garde Niger", "Agadez"],
                ["Gestionnaire de flotte", "Transport Niger", "Zinder"],
                ["Ingénieur des mines", "Société Minière", "Tahoua"],
              ].map(([title, company, location]) => (
                <article key={title} className="grid grid-cols-[56px_1fr] gap-3 rounded-lg border border-gray-100 bg-white p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl">💼</div>
                  <div>
                    <h2 className="font-bold text-[#064D25]">{title}</h2>
                    <p className="mt-1 text-xs text-gray-500">{company}</p>
                    <p className="mt-2 text-xs text-gray-600">📍 {location}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[11px] text-gray-400">Publié récemment</span>
                      <button className="rounded-md bg-[#087333] px-3 py-1.5 text-xs font-bold text-white" type="button">Voir l'offre</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
