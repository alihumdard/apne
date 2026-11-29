import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
};

export default function AProposPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary-dark">À propos de l'ANPE</h1>
      <p className="mt-4 max-w-3xl text-gray-600">
        L'Agence Nationale Pour la Promotion de l'Emploi accompagne les chercheurs
        d'emploi et les entreprises dans la mise en relation professionnelle.
      </p>
    </main>
  );
}
