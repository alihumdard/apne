import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion",
};

export default function ConnexionPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold text-primary-dark">Connexion</h1>
      <p className="mt-4 text-gray-600">
        Accédez à votre espace personnel ANPE.
      </p>
    </main>
  );
}
