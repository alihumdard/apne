import type { Metadata } from "next";

import { HomeAbout } from "@/features/home/components/HomeAbout";
import { HomeEntryCards } from "@/features/home/components/HomeEntryCards";
import { HomeFigures } from "@/features/home/components/HomeFigures";
import { HomeContact } from "@/features/home/components/HomeContact";
import { HomeEmployers } from "@/features/home/components/HomeEmployers";
import { HomeHero } from "@/features/home/components/HomeHero";
import { HomeLatestOffers } from "@/features/home/components/HomeLatestOffers";
import { HomeNews } from "@/features/home/components/HomeNews";
import { HomeSteps } from "@/features/home/components/HomeSteps";
import { HomePartners } from "@/features/home/components/HomePartners";
import { HomeServices } from "@/features/home/components/HomeServices";
import { HomeStats } from "@/features/home/components/HomeStats";

export const metadata: Metadata = {
  title: "Accueil",
};

/**
 * Public homepage. Fully static — no data reads, so the whole page prerenders.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeEntryCards />
      <HomeServices />
      <HomeLatestOffers />
      <HomeSteps />
      <HomeFigures />
      <HomeAbout />
      <HomeEmployers />
      <HomeNews />
      <HomeStats />
      <HomePartners />
      <HomeContact />
    </>
  );
}
