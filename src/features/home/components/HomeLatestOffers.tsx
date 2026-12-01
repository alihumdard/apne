import Link from "next/link";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { REGIONS } from "@/config/roles";
import { offerFixtures } from "@/mocks/fixtures/offers";

/**
 * The most recently published offers.
 *
 * Reads the same fixture the offers page does, so the homepage cannot
 * advertise an offer the listing does not have.
 */
export async function HomeLatestOffers() {
  const t = await getTranslations("home");
  const tc = await getTranslations();

  const offers = offerFixtures
    .filter((offer) => offer.statut === "publiee")
    .sort((a, b) => (b.date_publication ?? "").localeCompare(a.date_publication ?? ""))
    .slice(0, 6);

  return (
    <section className="py-10 sm:py-12 lg:py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-primary-dark sm:text-2xl lg:text-[1.75rem]">
              {t("latestOffersTitle")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("latestOffersSubtitle")}
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link href="/offres">
              {t("latestOffersAll")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => {
            const region = REGIONS.find((item) => item.code === offer.region_code);

            return (
              <li key={offer.id}>
                <Link
                  href={`/offres/${offer.id}`}
                  className="flex h-full flex-col gap-2.5 rounded-2xl bg-surface p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_14px_30px_-10px_rgba(0,0,0,0.18)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-balance text-primary-dark">
                      {offer.intitule}
                    </h3>
                    <Badge tone="info">{tc(`contractTypes.${offer.type_contrat}`)}</Badge>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {offer.employeur.raison_sociale}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-foreground/70">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {region?.name ?? offer.lieu}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {tc(`sectors.${offer.secteur}`)}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
