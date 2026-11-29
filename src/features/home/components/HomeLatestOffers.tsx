import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { OfferCard } from "@/features/offers/components/OfferCard";
import { offersService } from "@/services/offers";

/**
 * Latest published offers, reusing the shared OfferCard so the homepage and
 * the search results cannot drift apart.
 */
export async function HomeLatestOffers() {
  const t = await getTranslations();
  const { data } = await offersService.listPublic({
    per_page: 6,
    sort: "-date_publication",
  });

  if (data.length === 0) return null;

  return (
    <section className="bg-canvas py-14">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-primary-dark sm:text-3xl">
            {t("home.latestOffersTitle")}
          </h2>
          <Link
            href="/offres"
            className="flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            {t("home.latestOffersCta")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {data.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </Container>
    </section>
  );
}
