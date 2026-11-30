import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, MapPin } from "lucide-react";
import { formatAge, kindOf } from "@/lib/pets";
import type { PetSummary } from "@/types/pet";
import { Perforation } from "./perforation";

/*
  A pet as an adoption pass: the photo mounted on the top half, a perforated tear line, and a stub with
  its name, age and area. The kind's tint carries the chip, the photo's mount and the arrow, so a page of
  cats, rabbits and birds reads as a mix at a glance. Used on the home page and the pet listing.
*/
export function PetPassCard({ pet }: { pet: PetSummary }) {
  const age = formatAge(pet.petAge);
  const { icon: Icon, tint } = kindOf(pet.petCategory);
  return (
    <Link
      href={`/pet-details/${pet._id}`}
      aria-label={`${pet.petName}, ${pet.petCategory.toLowerCase()}${age ? `, ${age}` : ""}, ${pet.petLocation}`}
      style={{ "--tint": tint } as CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xs outline-none transition-[translate,box-shadow,border-color] duration-200 ease-out hover:-translate-y-px hover:border-[color-mix(in_oklab,var(--tint)_40%,transparent)] hover:shadow-[0_12px_24px_-15px_var(--tint)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-0"
    >
      <div className="p-1.5 pb-3 sm:p-2 sm:pb-4">
        {/* 4:3 on phones keeps a one-column list from running too long; square from sm. */}
        <div className="group/photo relative aspect-4/3 overflow-hidden rounded-[0.875rem] bg-[color-mix(in_oklab,var(--tint)_14%,var(--card))] sm:aspect-square">
          <Image
            src={pet.photoURL}
            alt=""
            fill
            sizes="(min-width: 1440px) 330px, (min-width: 1024px) 22vw, (min-width: 640px) 46vw, 94vw"
            className="object-cover transition-transform duration-500 ease-out group-hover/photo:scale-[1.03]"
          />
          <span className="absolute top-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-card/92 py-1 pr-2.5 pl-1 text-xs font-medium shadow-xs backdrop-blur-sm sm:top-3 sm:left-3 sm:text-[0.8125rem]">
            <span className="grid size-5 place-items-center rounded-full bg-(--tint) text-white">
              <Icon aria-hidden className="size-3" strokeWidth={2.25} />
            </span>
            {pet.petCategory}
          </span>
        </div>
      </div>

      {/* The stub: tinted in the pet's kind, torn from the photo half along the perforation. */}
      <div className="relative flex flex-1 items-end justify-between gap-3 bg-[color-mix(in_oklab,var(--tint)_13%,var(--card))] px-3 pt-3.5 pb-3 transition-colors duration-200 group-hover:bg-[color-mix(in_oklab,var(--tint)_20%,var(--card))] sm:px-5 sm:pt-5 sm:pb-5">
        <Perforation className="absolute inset-x-0 top-0" />
        <div className="min-w-0">
          <h3 className="truncate font-heading text-lg leading-tight font-semibold tracking-[-0.02em] sm:text-2xl">
            {pet.petName}
          </h3>
          {/* Age and area on their own lines, so the full age never gets cut off. */}
          <div className="mt-1 space-y-0.5 text-xs text-muted-foreground sm:mt-1.5 sm:text-sm">
            {age && (
              <p className="flex items-center gap-1">
                <Cake aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />
                <span className="truncate tabular-nums">{age}</span>
              </p>
            )}
            <p className="flex items-center gap-1">
              <MapPin aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />
              <span className="truncate">{pet.petLocation}</span>
            </p>
          </div>
        </div>
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors duration-200 group-hover:border-transparent group-hover:bg-(--tint) group-hover:text-white"
        >
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
