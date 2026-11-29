import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, Handshake, Landmark } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

/** "À propos de l'ANPE" plus the partner strip. */
export async function HomeAbout() {
  const t = await getTranslations("home");

  const partners = [
    { icon: Landmark, label: t("partnerMinistry") },
    { icon: Building2, label: t("partnerInstitutions") },
    { icon: Handshake, label: t("partnerTechnical") },
    { icon: GraduationCap, label: t("partnerprofessional") },
  ];

  return (
    <>
      <section className="py-14">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {t("aboutText")}
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/a-propos">
                {t("aboutCta")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {/* Stylised building rather than a photograph: it recolours with the
              theme and costs no extra request on a slow connection. */}
          <div className="relative overflow-hidden rounded-2xl bg-primary-subtle p-8">
            <svg
              viewBox="0 0 320 180"
              className="h-auto w-full text-primary"
              role="img"
              aria-label={t("aboutTitle")}
            >
              <rect x="40" y="60" width="240" height="110" rx="6" fill="currentColor" opacity="0.15" />
              <rect x="60" y="80" width="200" height="90" rx="4" fill="currentColor" opacity="0.25" />
              {Array.from({ length: 4 }).map((_, row) =>
                Array.from({ length: 6 }).map((__, col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={74 + col * 31}
                    y={92 + row * 19}
                    width="20"
                    height="12"
                    rx="2"
                    fill="currentColor"
                    opacity="0.45"
                  />
                )),
              )}
              <rect x="146" y="20" width="28" height="42" rx="3" fill="currentColor" opacity="0.4" />
              <path d="M160 10l14 8-14 8z" className="fill-accent" />
              <rect x="20" y="170" width="280" height="8" rx="4" fill="currentColor" opacity="0.3" />
            </svg>
          </div>
        </Container>
      </section>

      <section className="border-t border-border-subtle py-12">
        <Container>
          <h2 className="text-center text-xl font-extrabold text-primary-dark">
            {t("partnersTitle")}
          </h2>
          <ul className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {partners.map((partner) => {
              const Icon = partner.icon;
              return (
                <li
                  key={partner.label}
                  className="flex min-h-20 items-center gap-3 rounded-xl border border-border-subtle bg-surface px-4 py-3"
                >
                  <Icon
                    className="size-7 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {partner.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}
