import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, UserCircle, UserPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Container } from "@/components/shared/Container";
import { PublicNav } from "@/components/shared/public/PublicNav";
import { Button } from "@/components/ui/button";
import { publicNav } from "@/config/navigation";
import { siteSettings } from "@/config/settings";

/**
 * Public header following the reference: a white brand strip carrying the
 * agency's identity and contact details, over a dark green bar holding the
 * navigation and the two account actions.
 */
export async function PublicHeader() {
  const t = await getTranslations();

  return (
    <header className="sticky top-0 z-50 shadow-sm">
      {/* Brand strip. Hidden on a phone, where it would hold only the
          mark: the contacts beside it are already hidden below md, so
          the mark moves into the green bar instead. */}
      <div className="hidden border-b border-border-subtle bg-surface lg:block">
        <Container className="flex flex-nowrap items-center justify-between gap-2 py-2 sm:gap-4 sm:py-2.5">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            aria-label={`${siteSettings.agencyShortName} — ${t("nav.public.home")}`}
          >
            <Image
              src={siteSettings.logo.src}
              alt=""
              width={80}
              height={80}
              className="size-11 shrink-0 object-contain sm:size-12"
              priority
            />
            <span className="leading-tight">
              <span className="block text-lg font-extrabold leading-none tracking-tight text-primary sm:text-xl">
                {siteSettings.agencyShortName}
              </span>
              <span className="mt-0.5 hidden max-w-60 text-[10px] font-semibold leading-tight text-muted-foreground sm:block lg:max-w-none">
                {siteSettings.agencyName}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-x-6 text-[0.82rem] text-foreground md:flex">
            <a
              href={`mailto:${siteSettings.contact.email}`}
              className="hidden items-center gap-1.5 rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:flex"
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
              {siteSettings.contact.email}
            </a>
            <a
              href={`tel:${siteSettings.contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
              {siteSettings.contact.phone}
            </a>
          </div>
        </Container>
      </div>

      {/* Navigation bar. */}
      <div className="bg-primary">
        <Container className="flex items-center justify-between gap-3 py-1.5">
          {/* The agency's mark, shown here only while the brand strip above
              is hidden. */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-sm focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none lg:hidden"
            aria-label={`${siteSettings.agencyShortName} — ${t("nav.public.home")}`}
          >
            <Image
              src={siteSettings.logo.src}
              alt=""
              width={80}
              height={80}
              className="size-10 shrink-0 rounded-lg bg-surface object-contain p-0.5"
              priority
            />
            <span className="text-base font-extrabold tracking-tight text-primary-foreground">
              {siteSettings.agencyShortName}
            </span>
          </Link>

          {/* PublicNav reads usePathname() for the active item, which cannot
              be prerendered. The fallback renders the same links without the
              highlight, so navigation stays in the static shell. */}
          <Suspense fallback={<PublicNavFallback />}>
            <PublicNav />
          </Suspense>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full text-primary-foreground hover:bg-white/15"
            >
              <Link href="/connexion">
                <UserCircle aria-hidden="true" />
                {t("nav.public.memberSpace")}
              </Link>
            </Button>
            <Button asChild variant="accent" size="sm" className="rounded-full">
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
    <nav aria-label={t("nav.sidebarLabel")} className="flex flex-1 justify-end lg:block">
      <span
        className="inline-flex size-11 items-center justify-center lg:hidden"
        aria-hidden="true"
      />
      <ul className="hidden items-center gap-2 lg:flex">
        {publicNav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex h-10 items-center rounded-lg px-3.5 text-[0.9rem] font-semibold text-primary-foreground/90 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              {t(item.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
