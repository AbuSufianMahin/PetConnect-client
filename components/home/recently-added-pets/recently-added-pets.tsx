import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, PawPrint } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PetPassSkeleton } from "@/components/pets/pet-pass-skeleton";
import { petGridClass, RecentPetsList } from "./recent-pets-list";

export function RecentlyAddedPets() {
  return (
    <section aria-labelledby="recent-pets-title" className="pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      <Container>
        <div className="grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-primary">
              <PawPrint aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
              <p className="text-base font-medium sm:text-xl">Recently added</p>
              <span aria-hidden className="h-px flex-1 bg-primary/30" />
            </div>
            <h2
              id="recent-pets-title"
              className="mt-2 text-[clamp(1.625rem,6vw,3rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance sm:mt-3 lg:text-6xl"
            >
              New pets waiting for a home
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-xl text-[0.9375rem] text-pretty text-muted-foreground sm:text-lg">
              The latest listings that are still open for adoption. Open a pet to read its story and send a
              request.
            </p>
            <Link
              href="/pet-listing"
              className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline sm:text-base"
            >
              See all pets
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* The list fetches on the server; eight placeholder cards hold its place meanwhile. */}
        <Suspense
          fallback={
            <ul className={petGridClass}>
              {Array.from({ length: 8 }, (_, i) => (
                <PetPassSkeleton key={i} className="max-sm:nth-[n+5]:hidden" />
              ))}
            </ul>
          }
        >
          <RecentPetsList />
        </Suspense>
      </Container>
    </section>
  );
}
