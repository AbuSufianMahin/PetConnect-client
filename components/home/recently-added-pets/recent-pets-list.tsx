import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PetPassCard } from "@/components/pets/pet-pass-card";
import { getRecentPets } from "@/lib/pets-data";
import { ExpandablePetGrid } from "./expandable-pet-grid";

// One across on phones, two from sm, four from lg: eight pets fill two rows on desktop.
// Shared with the loading skeleton so both lay out the same.
export const petGridClass =
  "mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-4 lg:gap-6";

export async function RecentPetsList() {
  const pets = await getRecentPets();

  if (!pets) {
    return (
      <p className="mt-8 rounded-2xl border border-dashed border-border p-6 text-muted-foreground sm:mt-14 lg:mt-16">
        The latest pets could not be loaded just now. Try again in a few
        minutes.
      </p>
    );
  }

  if (pets.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border p-6 sm:mt-14 lg:mt-16">
        <p className="text-muted-foreground">
          Every listed pet has found a home. New listings will show up here.
        </p>
        <Link
          href="/dashboard/add-pet"
          className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline sm:text-base"
        >
          List a pet
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    );
  }

  return (
    <ExpandablePetGrid count={pets.length} className={petGridClass}>
      {pets.map((pet) => (
        <li key={pet._id}>
          <PetPassCard pet={pet} />
        </li>
      ))}
    </ExpandablePetGrid>
  );
}
