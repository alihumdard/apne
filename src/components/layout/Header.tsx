import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/common/Container";
import { Navbar } from "@/components/layout/Navbar";

export function Header() {
  return (
    <header className="relative z-50 bg-primary-dark text-white">
      <div className="hidden border-b border-gray-100 bg-white md:block">
        <Container className="flex h-9 items-center justify-between text-xs text-gray-600">
          <span>Agence Nationale Pour la Promotion de l'Emploi</span>
          <div className="flex items-center gap-5">
            <a href="mailto:contact@exemple.ne">contact@exemple.ne</a>
            <a href="tel:+22700000000">+227 00 00 00 00</a>
          </div>
        </Container>
      </div>
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="ANPE Niger - Accueil">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
            <Image
              src="/anpe-logo.png"
              alt=""
              width={52}
              height={52}
              className="h-[52px] w-[52px] object-contain"
              priority
            />
          </div>
          <span className="leading-tight">
            <span className="block text-xl font-extrabold">ANPE</span>
            <span className="block text-xs font-semibold text-green-100">Pour l'emploi</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Navbar />
          <div className="hidden items-center gap-2 2xl:flex">
            <Link
              href="/connexion"
              className="rounded-lg border border-white/40 px-3 py-2 text-sm font-semibold"
            >
              Connexion
            </Link>
            <Link
              href="/inscription"
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Créer un compte
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}
