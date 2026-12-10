import { Building2, GraduationCap, Handshake, Landmark } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/**
 * The partners the agency works with.
 *
 * A row rather than a grid of cards: this names who stands behind the
 * agency, and four cards gave each name a box of its own to sit in, which
 * repeated the contact block directly below it.
 *
 * It sits on the page's grey, so the white card beneath it reads as a
 * card; on white the two ran together into one pale block.
 */
export async function HomePartners() {
  const t = await getTranslations("home");

  const partners = [
    { icon: Landmark, label: t("partnerMinistry") },
    { icon: Building2, label: t("partnerInstitutions") },
    { icon: Handshake, label: t("partnerTechnical") },
    { icon: GraduationCap, label: t("partnerProfessional") },
  ];

  return (
    <section className="bg-canvas pt-10 pb-10 sm:pt-12 sm:pb-12">
      <Container>
        {/* A rule along the foot closes the row, so the card below it
            starts rather than continuing the same stretch of grey. */}
        <div className="flex flex-col items-center gap-5 border-b border-border pb-10 sm:pb-12 lg:flex-row lg:items-center lg:gap-10">
          <div className="shrink-0 text-center lg:text-left">
            <h2 className="text-lg font-extrabold text-primary-dark sm:text-xl">
              {t("partnersTitle")}
            </h2>
            <div
              className="mx-auto mt-2 h-1 w-14 rounded-full bg-accent lg:mx-0"
              aria-hidden="true"
            />
          </div>

          {/* A rule, not a card edge, separates the heading from the names. */}
          <span
            className="hidden h-12 w-px shrink-0 bg-border lg:block"
            aria-hidden="true"
          />

          <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:gap-x-8">
            {partners.map((partner) => {
              const Icon = partner.icon;
              return (
                <li
                  key={partner.label}
                  className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-xs leading-snug font-semibold text-foreground sm:text-[0.8rem]">
                    {partner.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
