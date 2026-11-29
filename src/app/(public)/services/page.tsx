import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary-dark">Nos services</h1>
      <p className="mt-4 max-w-2xl text-gray-600">
        Découvrez les services d'accompagnement proposés aux demandeurs d'emploi,
        aux entreprises et aux partenaires.
      </p>
    </main>
  );
}
