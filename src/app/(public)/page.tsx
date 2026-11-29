import { Hero } from "@/components/home/Hero";
import { JobSearch } from "@/components/home/JobSearch";
import { Partners } from "@/components/home/Partners";
import { Services } from "@/components/home/Services";
import { Statistics } from "@/components/home/Statistics";

export const metadata = {
  title: "Accueil",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <JobSearch />
      <Statistics />
      <Services />
      <Partners />
    </main>
  );
}
