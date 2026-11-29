import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { siteSettings } from "@/config/settings";

/**
 * Public footer. The thin bar at the bottom carries the Version 1 mockup
 * label and the placeholder contacts (corrections G1 and G5).
 */
export async function PublicFooter() {
  const t = await getTranslations();

  const columns = [
    {
      title: t("nav.public.home"),
      links: [
        { href: "/", label: t("nav.public.home") },
        { href: "/offres", label: t("nav.public.offers") },
        { href: "/employeurs", label: t("nav.public.employers") },
        { href: "/a-propos", label: t("footer.about") },
      ],
    },
    {
      title: t("footer.services"),
      links: [
        { href: "/carte-anpe", label: t("nav.public.card") },
        { href: "/visas-travail", label: t("nav.public.visas") },
        { href: "/inscription", label: t("nav.public.register") },
        { href: "/connexion", label: t("nav.public.login") },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-primary-dark text-primary-foreground">
      <Container className="grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface">
              <Image
                src={siteSettings.logo.src}
                alt=""
                width={44}
                height={44}
                className="size-11 object-contain"
              />
            </span>
            <div>
              <p className="text-lg font-extrabold">
                {siteSettings.agencyShortName}
              </p>
              <p className="text-xs text-primary-foreground/70">
                {siteSettings.agencyName}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/80">
            {t("footer.blurb")}
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="font-bold">{column.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
              {column.links.map((link) => (
                <li key={`${column.title}-${link.href}`}>
                  <Link
                    href={link.href}
                    className="rounded-sm hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>

      <div className="border-t border-primary-foreground/15 bg-primary-dark">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4 text-xs text-primary-foreground/80">
          <span className="font-semibold">{siteSettings.versionLabel}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {siteSettings.contact.address}
            </span>
            <a
              href={`mailto:${siteSettings.contact.email}`}
              className="flex items-center gap-1.5 rounded-sm hover:text-primary-foreground"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {siteSettings.contact.email}
            </a>
            <span className="flex items-center gap-1.5">
              <Phone className="size-3.5" aria-hidden="true" />
              {siteSettings.contact.phone}
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
