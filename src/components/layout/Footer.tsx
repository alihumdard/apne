import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/shared/Container";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
              <Image
                src="/anpe-favicon.png"
                alt="Logo ANPE Niger"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain"
              />
            </div>
            <div>
              <p className="text-xl font-extrabold">ANPE</p>
              <p className="text-xs text-green-100">Pour l'emploi au Niger</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-green-100">
            L'agence nationale pour la promotion de l'emploi au service des
            demandeurs d'emploi et des entreprises.
          </p>
        </div>
        <div>
          <p className="font-bold">Navigation</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-green-100">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <Link href="/offres" className="hover:text-white">Offres d'emploi</Link>
            <Link href="/a-propos" className="hover:text-white">À propos</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
        <div>
          <p className="font-bold">Services</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-green-100">
            <Link href="/services" className="hover:text-white">Accompagnement</Link>
            <Link href="/inscription" className="hover:text-white">Inscription</Link>
            <Link href="/connexion" className="hover:text-white">Espace personnel</Link>
          </div>
        </div>
        <div>
          <p className="font-bold">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-green-100">
            <p>
              <a href="mailto:contact@exemple.ne" className="hover:text-white">
                contact@exemple.ne
              </a>
            </p>
            <p>+227 00 00 00 00</p>
            <p>Niamey, Niger</p>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="py-5 text-center text-sm text-green-100 sm:text-left">
          © 2026 ANPE Niger. Tous droits réservés.
        </Container>
      </div>
    </footer>
  );
}
