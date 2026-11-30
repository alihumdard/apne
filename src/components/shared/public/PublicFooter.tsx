import Image from "next/image";
import Link from "next/link";
import {
  AtSign,
  Briefcase,
  Globe,
  IdCard,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Search,
  Send,
  UserPlus,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { siteSettings } from "@/config/settings";

/**
 * Public footer following the artwork: identity, quick links, online services,
 * contact and a newsletter box, over a legal strip.
 *
 * Contacts stay placeholders until ANPE confirms them (correction G5), and the
 * version label satisfies G1.
 */
export async function PublicFooter() {
  const t = await getTranslations();

  const quickLinks = [
    { href: "/", label: t("nav.public.home") },
    { href: "/a-propos", label: t("nav.public.about") },
    { href: "/services", label: t("nav.public.services") },
    { href: "/offres", label: t("nav.public.offers") },
    { href: "/employeurs", label: t("nav.public.employers") },
    { href: "/actualites", label: t("nav.public.news") },
    { href: "/contact", label: t("nav.public.contact") },
  ];

  const services = [
    { href: "/offres", icon: Search, label: t("footer.searchJobs") },
    { href: "/inscription", icon: UserPlus, label: t("footer.createAccount") },
    { href: "/carte-anpe", icon: IdCard, label: t("nav.public.card") },
    { href: "/visas-travail", icon: Globe, label: t("footer.visaRequests") },
    { href: "/employeurs", icon: Briefcase, label: t("nav.public.employerSpace") },
  ];

  // lucide v1 dropped brand marks. Generic icons stand in, which also suits
  // correction G6: no brand assets until ANPE confirms them.
  const socials = [
    { icon: MessageCircle, label: "Facebook" },
    { icon: AtSign, label: "LinkedIn" },
    { icon: Play, label: "YouTube" },
  ];

  return (
    <footer className="mt-auto bg-primary-dark text-primary-foreground">
      {/* Wave separating the page from the footer, as in the artwork. */}
      <div className="-mt-px bg-surface" aria-hidden="true">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            d="M0 70V34c240-40 480 24 720 18s480-62 720-30v48z"
            className="fill-accent"
          />
          <path
            d="M0 70V46c240-38 480 22 720 16s480-58 720-28v36z"
            className="fill-primary-dark"
          />
        </svg>
      </div>

      <Container className="grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={siteSettings.logo.src}
              alt=""
              width={48}
              height={48}
              className="size-12 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <p className="text-xl font-extrabold">
                {siteSettings.agencyShortName}
              </p>
              <p className="max-w-44 text-[10px] font-bold uppercase text-primary-foreground/70">
                {siteSettings.agencyName}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-primary-foreground/80">
            {t("footer.blurb")}
          </p>
        </div>

        <nav aria-label={t("footer.quickLinks")}>
          <p className="font-bold">{t("footer.quickLinks")}</p>
          <div className="mt-2 h-0.5 w-10 rounded-full bg-accent" aria-hidden="true" />
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {quickLinks.map((link) => (
              <li key={link.href}>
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

        <nav aria-label={t("footer.onlineServices")}>
          <p className="font-bold">{t("footer.onlineServices")}</p>
          <div className="mt-2 h-0.5 w-10 rounded-full bg-accent" aria-hidden="true" />
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="flex items-center gap-2 rounded-sm hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {service.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div>
          <p className="font-bold">{t("footer.contact")}</p>
          <div className="mt-2 h-0.5 w-10 rounded-full bg-accent" aria-hidden="true" />
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              {t("nav.public.headquarters")}
            </li>
            <li>
              <a
                href={`tel:${siteSettings.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 rounded-sm hover:text-primary-foreground"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                {siteSettings.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteSettings.contact.email}`}
                className="flex items-center gap-2 rounded-sm hover:text-primary-foreground"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {siteSettings.contact.email}
              </a>
            </li>
          </ul>

          <ul className="mt-5 flex gap-2">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.label}>
                  <span
                    className="flex size-9 items-center justify-center rounded-full bg-primary-foreground/10"
                    title={social.label}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    <span className="sr-only">{social.label}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="mt-5 text-sm font-bold">{t("footer.newsletter")}</p>
          <p className="mt-1 text-xs text-primary-foreground/70">
            {t("footer.newsletterText")}
          </p>
          <form className="mt-3 flex gap-2">
            <label htmlFor="newsletter-email" className="sr-only">
              {t("footer.emailPlaceholder")}
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder={t("footer.emailPlaceholder")}
              className="h-10 min-w-0 flex-1 rounded-lg bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            />
            <button
              type="submit"
              aria-label={t("footer.subscribe")}
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </Container>

      <div className="border-t border-primary-foreground/15">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-4 text-xs text-primary-foreground/75">
          <span>{t("footer.copyright")}</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>{t("footer.legal")}</span>
            <span aria-hidden="true">|</span>
            <span>{t("footer.privacy")}</span>
            <span aria-hidden="true">|</span>
            <span>{t("footer.terms")}</span>
          </div>
        </Container>
      </div>

      <div className="border-t border-primary-foreground/15 bg-primary-dark">
        <Container className="py-2.5 text-center text-[11px] font-semibold text-primary-foreground/60">
          {siteSettings.versionLabel}
        </Container>
      </div>
    </footer>
  );
}
