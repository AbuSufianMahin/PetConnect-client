import { AdoptionPath } from "@/components/home/adoption-path/adoption-path";
import { Band } from "@/components/shared/band";
import { FAQ } from "@/components/home/faq/faq";
import { Hero } from "@/components/home/hero/hero";
import { Mission } from "@/components/home/mission/mission";
import { RecentlyAddedPets } from "@/components/home/recently-added-pets/recently-added-pets";
import { TopContributors } from "@/components/home/top-contributors/top-contributors";

// Grounds follow the page's two halves, not every other section: the hero card and the pets on paper,
// the adoption steps on apricot, the mission's photographs on paper, the giving pair (campaigns and the
// donors behind them) sharing one sky band, the FAQ on paper, then the closing call and footer in ink.
export default function HomePage() {
  return (
    <>
      <Hero />
      <RecentlyAddedPets />
      <Band tone="warm">
        <AdoptionPath />
      </Band>
      <Mission />
      <Band tone="cool">
        {/* <DonationCampaigns /> */}
        <TopContributors />
      </Band>
      <FAQ />
    </>
  );
}
