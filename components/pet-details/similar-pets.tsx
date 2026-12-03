import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { listingHref, type listingKinds } from "@/components/pet-listing/listing-params";
import { PetPassCard } from "@/components/pets/pet-pass-card";
import { Container } from "@/components/shared/container";
import { getListedPets } from "@/lib/pets-data";
import type { Pet } from "@/types/pet";

// Up to three other pets of the same kind still up for adoption. Left out when there are none.
export async function SimilarPets({ pet, kind }: { pet: Pet; kind: (typeof listingKinds)[number] }) {
  const data = await getListedPets({ category: pet.petCategory, q: "", pages: 1, pageSize: 4 });
  const pets = data?.pets.filter((p) => p._id !== pet._id).slice(0, 3) ?? [];
  if (pets.length === 0) return null;

  return (
    <section className="pt-20 pb-20 sm:pt-28 sm:pb-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(2rem,6vw,3.75rem)] leading-none tracking-[-0.03em]">More {kind.many} to meet</h2>
          <Link href={listingHref({ category: pet.petCategory })} className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-primary">
            <span className="link-draw">See all {kind.many}</span>
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {pets.map((p) => (
            <li key={p._id}>
              <PetPassCard pet={p} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
