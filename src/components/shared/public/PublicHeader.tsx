import Image from "next/image";
import Link from "next/link";
import { LogIn, Mail, Phone, UserPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Container } from "@/components/shared/Container";
import { PublicNav } from "@/components/shared/public/PublicNav";
import { Button } from "@/components/ui/button";
import { publicNav } from "@/config/navigation";
import { siteSettings } from "@/config/settings";

/**
 * Public header from the approved homepage revision: a thin contact strip, the
 * ANPE identity, then the dark green navigation bar.
 */
export async function PublicHeader() {
  const t = await getTranslations();

  return (
    <header className="relative z-50">
      <div className="border-b border-border-subtle bg-surface">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            aria-label={`${siteSettings.agencyShortName} — ${t("nav.public.home")}`}
          >
            <Image
              src={siteSettings.logo.src}
              alt=""
              width={44}
              height={44}
              className="size-11 shrink-0 object-contain"
              priority
            />
            <span className="leading-tight">
              <span className="block text-lg font-extrabold text-primary-dark">
                {siteSettings.agencyShortName}
              </span>
              <span className="hidden text-[11px] text-muted-foreground sm:block">
                {siteSettings.agencyName}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-5 text-xs text-muted-foreground md:flex">
            <a
              href={`mailto:${siteSettings.contact.email}`}
              className="flex items-center gap-1.5 rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Mail className="size-4" aria-hidden="true" />
              {siteSettings.contact.email}
            </a>
            <a
              href={`tel:${siteSettings.contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Phone className="size-4" aria-hidden="true" />
              {siteSettings.contact.phone}
            </a>
          </div>
        </Container>
      </div>

      <div className="bg-primary-dark text-primary-foreground">
        <Container className="flex h-12 items-center justify-between gap-4">
          {/* PublicNav reads usePathname() for the active item, which cannot
              be prerendered. The fallback renders the same links without the
              highlight, so the navigation is in the static shell and the
              active state streams in. */}
          <Suspense fallback={<PublicNavFallback />}>
            <PublicNav />
          </Suspense>

          <div className="hidden items-center gap-2 lg:flex">
            <Button
              asChild
              size="sm"
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/connexion">
                <LogIn aria-hidden="true" />
                {t("nav.public.login")}
              </Link>
            </Button>
            <Button asChild size="sm" variant="accent">
              <Link href="/inscription">
                <UserPlus aria-hidden="true" />
                {t("nav.public.register")}
              </Link>
            </Button>
          </div>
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
    <nav aria-label={t("nav.sidebarLabel")} className="flex-1">
      <span
        className="inline-flex size-11 items-center justify-center lg:hidden"
        aria-hidden="true"
      />
      <ul className="hidden items-center gap-1 lg:flex">
        {publicNav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex h-12 items-center rounded-md px-3 text-sm font-semibold text-primary-foreground/90 hover:bg-primary-foreground/10 focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
            >
              {t(item.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
