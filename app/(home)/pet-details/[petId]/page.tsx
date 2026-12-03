import type { Metadata } from "next";
import { Suspense } from "react";
import { PetDetails } from "@/components/pet-details/pet-details";
import { PetDetailsSkeleton } from "@/components/pet-details/pet-details-skeleton";
import { getPet, getRecentPets } from "@/lib/pets-data";

// The newest pets are prerendered at build. Any other pet renders on its first visit and is cached from then
// on. Cache Components needs at least one id, so with the server down the build gets one no pet has.
export async function generateStaticParams() {
  const pets = await getRecentPets();
  return pets?.length ? pets.map((p) => ({ petId: p._id })) : [{ petId: "000000000000000000000000" }];
}

export async function generateMetadata({ params }: PageProps<"/pet-details/[petId]">): Promise<Metadata> {
  const { petId } = await params;
  const pet = await getPet(petId).catch(() => null);
  if (!pet) return { title: "Pet not found · PetConnect" };
  return {
    title: `${pet.petName}, ${pet.petCategory.toLowerCase()} for adoption in ${pet.petLocation} · PetConnect`,
    description: pet.shortDescription,
    openGraph: { title: `Adopt ${pet.petName}`, description: pet.shortDescription, images: [pet.photoURL] },
  };
}

// The id is read inside the boundary, so a pet the build didn't prerender can still be served its shell at once.
export default function PetDetailsPage({ params }: PageProps<"/pet-details/[petId]">) {
  return (
    <Suspense fallback={<PetDetailsSkeleton />}>
      <PetDetails params={params} />
    </Suspense>
  );
}
