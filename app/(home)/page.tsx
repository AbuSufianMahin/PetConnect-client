import { AdoptionPath } from "@/components/home/adoption-path/adoption-path";
import { Hero } from "@/components/home/hero/hero";
import { Mission } from "@/components/home/mission/mission";
import { TopContributors } from "@/components/home/top-contributors/top-contributors";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* <RecentlyAddedPets */}
      <AdoptionPath />
      <Mission />
      {/* <CampaignsNeedEye> */}
      <TopContributors />
      {/* <FAQ/> */}
    </>
  );
}
