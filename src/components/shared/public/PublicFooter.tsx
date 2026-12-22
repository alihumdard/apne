import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Globe,
  IdCard,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  UserPlus,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Container } from "@/components/shared/Container";
import {
  FacebookIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/shared/public/SocialIcons";
import { siteSettings } from "@/config/settings";

/**
 * Public footer following the artwork: identity, quick links, online services,
 * contact and newsletter as five columns, over a legal strip.
 *
 * Contacts stay placeholders until ANPE confirms them (correction G5).
 */
export async function PublicFooter() {
  const t = await getTranslations();

  const quickLinks = [
    { href: "/", label: t("nav.public.home") },
    { href: "/a-propos", label: t("footer.aboutAnpe") },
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
    {
      href: "/employeurs",
      icon: Briefcase,
      label: t("nav.public.employerSpace"),
    },
  ];

  const socials = [
    { Icon: FacebookIcon, label: "Facebook", href: "#" },
    { Icon: LinkedInIcon, label: "LinkedIn", href: "#" },
    { Icon: YouTubeIcon, label: "YouTube", href: "#" },
    {
      Icon: WhatsAppIcon,
      label: "WhatsApp",
      href: `https://wa.me/${siteSettings.contact.phone.replace(/\D/g, "")}`,
    },
  ];

  return (
    <footer className="mt-auto bg-primary-dark text-primary-foreground">
      {/* Wave separating the page from the footer, as in the artwork. */}
      <div className="-mt-px bg-surface" aria-hidden="true">
        {/* Both paths run past the bottom of the viewBox. Ending them on
            it left a hairline of the page showing through under the wave,
            because the scaled height rounds to a fraction of a pixel. */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="-mb-px block h-10 w-full sm:h-14"
        >
          <path
            d="M0 72V34c240-40 480 24 720 18s480-62 720-30v50z"
            className="fill-accent"
          />
          <path
            d="M0 72V46c240-38 480 22 720 16s480-58 720-28v38z"
            className="fill-primary-dark"
          />
        </svg>
      </div>

      <Container className="grid grid-cols-2 gap-x-5 gap-y-8 py-8 sm:gap-8 sm:py-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2 sm:col-span-1">
          <div className="flex items-center gap-3">
            {/* The agency's own emblem, as the header and the workspaces
                show it. The footer carried a different mark entirely.
                It is drawn on white here, since the emblem's own
                background would otherwise sit as a square on the green. */}
            <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-surface p-1">
              <Image
                src={siteSettings.logo.src}
                alt=""
                width={80}
                height={80}
                className="size-full object-contain"
              />
            </span>
            <div className="leading-tight">
              <p className="text-lg font-extrabold">
                {siteSettings.agencyShortName}
              </p>
              <p className="max-w-40 text-[9px] font-bold text-primary-foreground/70 uppercase">
                {siteSettings.agencyName}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-primary-foreground/80">
            {t("footer.blurb")}
          </p>
        </div>

        <nav aria-label={t("footer.quickLinks")}>
          <FooterHeading>{t("footer.quickLinks")}</FooterHeading>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex cursor-pointer items-center gap-2 rounded-sm hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
                >
                  <span className="text-accent" aria-hidden="true">
                    ›
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("footer.onlineServices")}>
          <FooterHeading>{t("footer.onlineServices")}</FooterHeading>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="flex cursor-pointer items-center gap-2 rounded-sm hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {service.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-1">
          <FooterHeading>{t("footer.contact")}</FooterHeading>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2">
              <MapPin
                className="size-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              {t("nav.public.headquarters")}
            </li>
            <li>
              <a
                href={`tel:${siteSettings.contact.phone.replace(/\s/g, "")}`}
                className="flex cursor-pointer items-center gap-2 rounded-sm hover:text-primary-foreground"
              >
                <Phone
                  className="size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {siteSettings.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteSettings.contact.email}`}
                className="flex cursor-pointer items-center gap-2 rounded-sm hover:text-primary-foreground"
              >
                <Mail
                  className="size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {siteSettings.contact.email}
              </a>
            </li>
          </ul>

          <ul className="mt-5 flex gap-2">
            {socials.map(({ Icon, label, href }) => {
              return (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <FooterHeading>{t("footer.newsletter")}</FooterHeading>
          <p className="mt-4 text-sm text-primary-foreground/80">
            {t("footer.newsletterText")}
          </p>
          <form className="mt-4 flex gap-2">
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
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent text-accent-foreground hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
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
            <span className="cursor-pointer hover:text-primary-foreground">
              {t("footer.legal")}
            </span>
            <span aria-hidden="true">|</span>
            <span className="cursor-pointer hover:text-primary-foreground">
              {t("footer.privacy")}
            </span>
            <span aria-hidden="true">|</span>
            <span className="cursor-pointer hover:text-primary-foreground">
              {t("footer.terms")}
            </span>
            <span aria-hidden="true">|</span>
            {/* The studio credit the client asks every site they commission
                to carry, last on the page. A name, so it is not translated. */}
            <span>design&nbsp;: {siteSettings.designCredit}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}

/** Column heading with the orange underline used across the footer. */
function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="font-bold">{children}</p>
      <div
        className="mt-2 h-0.5 w-10 rounded-full bg-accent"
        aria-hidden="true"
      />
    </>
  );
}
