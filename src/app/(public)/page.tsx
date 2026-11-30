import type { Metadata } from "next";

import { HomeAbout } from "@/features/home/components/HomeAbout";
import { HomeEntryCards } from "@/features/home/components/HomeEntryCards";
import { HomeHero } from "@/features/home/components/HomeHero";
import { HomeStats } from "@/features/home/components/HomeStats";

export const metadata: Metadata = {
  title: "Accueil",
};

/**
 * Public homepage, following the approved artwork: hero, quick-access bar,
 * mission block and the key-figures band.
 *
 * Fully static — no data reads, so the whole page prerenders.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeEntryCards />
      <HomeAbout />
      <HomeStats />
    </>
  );
}
