import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary-dark">Contactez-nous</h1>
      <div className="mt-6 space-y-2 text-gray-700">
        <p>
          <a className="hover:text-primary" href="mailto:contact@exemple.ne">
            contact@exemple.ne
          </a>
        </p>
        <p>+227 00 00 00 00</p>
      </div>
    </main>
  );
}
