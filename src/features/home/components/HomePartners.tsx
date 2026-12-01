import { Building2, GraduationCap, Handshake, Landmark } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";

/** Partner strip from the artwork. */
export async function HomePartners() {
  const t = await getTranslations("home");

  const partners = [
    { icon: Landmark, label: t("partnerMinistry") },
    { icon: Building2, label: t("partnerInstitutions") },
    { icon: Handshake, label: t("partnerTechnical") },
    { icon: GraduationCap, label: t("partnerProfessional") },
  ];

  return (
    <section className="bg-canvas pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      <Container>
        <div className="text-center">
          <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-3xl">
            {t("partnersTitle")}
          </h2>
          <div
            className="mx-auto mt-2 h-1 w-20 rounded-full bg-accent"
            aria-hidden="true"
          />
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:gap-4 lg:grid-cols-4">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <li
                key={partner.label}
                className="flex h-full min-h-24 flex-col items-center justify-center gap-2.5 rounded-xl bg-surface px-3 py-4 text-center shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5 sm:min-h-28 sm:gap-3 sm:px-4 sm:py-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary sm:size-12">
                  <Icon className="size-5 sm:size-6" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="text-[0.68rem] font-semibold leading-tight text-foreground sm:text-sm">
                  {partner.label}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
