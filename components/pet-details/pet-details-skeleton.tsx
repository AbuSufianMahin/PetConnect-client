import { Band } from "@/components/shared/band";
import { Container } from "@/components/shared/container";

// Shown once, on the first visit to a pet the build didn't prerender: the navy panel, empty.
export function PetDetailsSkeleton() {
  return (
    <Band tone="cool" topWave={false} aria-hidden>
      <Container className="pt-4 pb-8 sm:pt-6 sm:pb-12">
        <div className="h-[min(56rem,90vh)] animate-pulse rounded-[2rem] bg-hero" />
      </Container>
    </Band>
  );
}
