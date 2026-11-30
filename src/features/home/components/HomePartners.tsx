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
    <section className="pb-12">
      <Container>
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
            {t("partnersTitle")}
          </h2>
          <div
            className="mx-auto mt-2 h-1 w-20 rounded-full bg-accent"
            aria-hidden="true"
          />
        </div>

        <ul className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <li
                key={partner.label}
                className="flex min-h-24 items-center gap-4 rounded-xl border border-border-subtle bg-surface px-5 py-4"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-foreground sm:text-sm">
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
