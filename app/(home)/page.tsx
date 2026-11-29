import { AdoptionPath } from "@/components/home/adoption-path/adoption-path";
import { Hero } from "@/components/home/hero/hero";
import { Mission } from "@/components/home/mission/mission";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <AdoptionPath />
    </>
  );
}
