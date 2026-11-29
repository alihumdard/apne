import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/common/Container";

export function Hero() {
  return (
    <section className="overflow-hidden bg-[#087333] text-white">
      <Container className="grid min-h-[430px] items-stretch lg:grid-cols-[52%_48%]">
        <div className="flex max-w-2xl flex-col justify-center py-12">
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] sm:text-5xl">
            Favoriser l'emploi
            <br />
            et l'insertion professionnelle
            <br />
            au Niger
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-6 text-green-50 sm:text-base">
            La plateforme digitale ANPE pour connecter les demandeurs d'emploi,
            les entreprises, les emplois publics et les opportunités professionnelles.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/offres"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#F28C18] px-5 text-sm font-bold"
            >
              Rechercher un emploi
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/inscription"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/70 px-5 text-sm font-bold"
            >
              Espace employeur
            </Link>
          </div>
        </div>
        <div className="relative hidden min-h-[430px] overflow-hidden lg:block">
          <Image
            src="/anpe-hero-people.png"
            alt="Demandeurs d'emploi au Niger"
            fill
            sizes="48vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
