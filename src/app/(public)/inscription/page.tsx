import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Créer un compte",
};

export default function InscriptionPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold text-primary-dark">Créer un compte</h1>
      <p className="mt-4 text-gray-600">
        Inscrivez-vous pour accéder aux offres et aux services ANPE.
      </p>
    </main>
  );
}
