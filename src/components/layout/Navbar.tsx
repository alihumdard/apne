"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/offres", label: "Offres d'emploi" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Navigation principale">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white lg:hidden"
        aria-expanded={open}
        aria-controls="navigation-mobile"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div       className="hidden items-center gap-7 lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-semibold text-white transition hover:text-[#F28C18]"
          >
            {link.label}
          </Link>
        ))}
      </div>

      {open ? (
        <div
          id="navigation-mobile"
          className="absolute left-0 right-0 top-full border-t border-gray-100 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-gray-100 py-3 text-sm font-semibold text-gray-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/connexion"
              className="mt-4 text-center text-sm font-semibold text-[#087333]"
              onClick={() => setOpen(false)}
            >
              Connexion
            </Link>
            <Link
              href="/inscription"
              className="mt-2 rounded-lg bg-[#087333] px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Créer un compte
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
