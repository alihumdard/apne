import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, UserCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Container } from "@/components/shared/Container";
import { LanguageSwitcher } from "@/components/shared/public/LanguageSwitcher";
import { PublicNav } from "@/components/shared/public/PublicNav";
import { Button } from "@/components/ui/button";
import { publicNav } from "@/config/navigation";
import { siteSettings } from "@/config/settings";

/**
 * Public header following the approved homepage artwork: a white contact
 * strip, the ANPE identity on the left, then the navigation row with the
 * active item underlined in orange.
 */
export async function PublicHeader() {
  const t = await getTranslations();

  return (
    <header className="sticky top-0 z-50 min-h-20 bg-surface shadow-sm">
      <Container className="flex flex-nowrap items-center justify-between gap-2 py-4 sm:gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          aria-label={`${siteSettings.agencyShortName} — ${t("nav.public.home")}`}
        >
          <Image
            src={siteSettings.logo.src}
            alt=""
            width={80}
            height={80}
            className="size-12 shrink-0 object-contain sm:size-16 lg:size-20"
            priority
          />
          <span className="leading-tight">
            <span className="block text-xl font-extrabold leading-none tracking-tight text-primary sm:text-2xl lg:text-[1.7rem]">
              {siteSettings.agencyShortName}
            </span>
            <span className="mt-1 hidden max-w-64 text-[11px] font-bold uppercase leading-snug text-primary-dark sm:block">
              {siteSettings.agencyName}
            </span>
          </span>
        </Link>

        <div className="mr-16 flex items-center gap-x-7 gap-y-2 text-sm text-foreground lg:mr-0">
          <span className="hidden items-center gap-1.5 xl:flex">
            <MapPin className="size-5 shrink-0 text-accent" aria-hidden="true" />
            {t("nav.public.headquarters")}
          </span>
          <a
            href={`tel:${siteSettings.contact.phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-1.5 rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none md:flex"
          >
            <Phone className="size-5 shrink-0 text-accent" aria-hidden="true" />
            {siteSettings.contact.phone}
          </a>
          <a
            href={`mailto:${siteSettings.contact.email}`}
            className="hidden items-center gap-1.5 rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:flex"
          >
            <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
            {siteSettings.contact.email}
          </a>
          <LanguageSwitcher />
        </div>
      </Container>

      <div className="relative z-[60] -mt-16 border-t-0 bg-transparent lg:mt-0 lg:border-t lg:border-border-subtle lg:bg-surface">
        <Container className="flex items-center justify-between gap-4 lg:pr-8">
          {/* PublicNav reads usePathname() for the active item, which cannot be
              prerendered. The fallback renders the same links without the
              highlight, so navigation stays in the static shell. */}
          <Suspense fallback={<PublicNavFallback />}>
            <PublicNav />
          </Suspense>

          <Button asChild variant="accent" className="hidden shrink-0 rounded-full lg:inline-flex">
            <Link href="/connexion">
              <UserCircle aria-hidden="true" />
              {t("nav.public.memberSpace")}
            </Link>
          </Button>
        </Container>
      </div>
    </header>
  );
}

/**
 * Static stand-in for PublicNav while the pathname-dependent active state
 * streams in. Renders the same links so navigation works before hydration.
 */
async function PublicNavFallback() {
  const t = await getTranslations();

  return (
    <nav aria-label={t("nav.sidebarLabel")} className="flex flex-1 justify-end lg:block">
      <span
        className="inline-flex size-11 items-center justify-center lg:hidden"
        aria-hidden="true"
      />
      <ul className="hidden items-center gap-1 lg:flex">
        {publicNav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex h-14 items-center border-b-[3px] border-transparent px-4 text-[0.95rem] font-semibold text-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              {t(item.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
