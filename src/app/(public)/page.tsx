import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/shared/Container";
import { HomeAbout } from "@/features/home/components/HomeAbout";
import { HomeEntryCards } from "@/features/home/components/HomeEntryCards";
import { HomeHero } from "@/features/home/components/HomeHero";
import { HomeLatestOffers } from "@/features/home/components/HomeLatestOffers";
import { HomeServices } from "@/features/home/components/HomeServices";
import { HomeStats } from "@/features/home/components/HomeStats";

export const metadata: Metadata = {
  title: "Accueil",
};

/**
 * Public homepage, following the approved full-page revision: hero, three
 * entry cards, services, key figures, about and partners.
 *
 * Everything except the offers band is static and prerenders; the offers read
 * data, so they stream in behind a Suspense boundary.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeEntryCards />
      <HomeServices />
      <Suspense fallback={<LatestOffersSkeleton />}>
        <HomeLatestOffers />
      </Suspense>
      <HomeStats />
      <HomeAbout />
    </>
  );
}

function LatestOffersSkeleton() {
  return (
    <section className="bg-canvas py-14">
      <Container>
        <Skeleton className="h-8 w-64" />
        <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-40 rounded-xl" />
          ))}
        </div>
      </Container>
    </section>
  );
}
