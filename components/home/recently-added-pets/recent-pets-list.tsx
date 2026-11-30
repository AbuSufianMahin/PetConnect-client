import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  ArrowRight,
  Bird,
  Cake,
  MapPin,
  PawPrint,
  type LucideIcon,
} from "lucide-react";
import { petKinds } from "@/components/shared/navbar/nav-data";
import { axiosPublic } from "@/lib/api";
import type { Pet } from "@/types/pet";
import { ExpandablePetGrid } from "./expandable-pet-grid";
import { Perforation } from "./perforation";

// The fields /recent-pets returns.
type RecentPet = Pick<Pet, "_id" | "petName" | "petAge" | "petCategory" | "petLocation" | "photoURL" | "createdAt">;

// One across on phones, two from sm, four from lg: eight pets fill two rows on desktop.
// Shared with the loading skeleton so both lay out the same.
export const petGridClass =
  "mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-4 lg:gap-6";

// Up to eight pets still waiting for a home, newest first.
async function getRecentPets(): Promise<RecentPet[] | null> {
  "use cache";
  try {
    const { data } = await axiosPublic.get<RecentPet[]>("/recent-pets");
    cacheLife("minutes");
    return data;
  } catch {
    cacheLife("seconds"); // try again soon if the server was down
    return null;
  }
}

// Ages are stored as decimal years ("0.8", "2.5"); spell them out as years and months:
// "10 months old", "2 years 6 months old".
function formatAge(raw: string) {
  const total = Math.round(Number(raw) * 12);
  if (!Number.isFinite(total) || total <= 0) return null;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [
    years > 0 && `${years} ${years === 1 ? "year" : "years"}`,
    months > 0 && `${months} ${months === 1 ? "month" : "months"}`,
  ].filter(Boolean);
  return `${parts.join(" ")} old`;
}

// The icon and tint each kind wears in the hero's category tiles. Birds get their own icon on the
// "Other" tint; anything else falls back to the paw.
const other = petKinds[petKinds.length - 1];

function kindOf(category: string): { icon: LucideIcon; tint: string } {
  const kind = petKinds.find((k) => k.href.endsWith(`category=${category}`));
  if (kind) return kind;
  return { icon: category === "Bird" ? Bird : PawPrint, tint: other.tint };
}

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

  /*
    Each card is an adoption pass: the pet's photo mounted on the top half, a perforated tear line, and a
    stub with its name, age and area. The kind's tint carries the chip, the photo's mount and the arrow,
    so a page of cats, rabbits and birds reads as a mix at a glance.
  */
  return (
    <ExpandablePetGrid count={pets.length} className={petGridClass}>
      {pets.map((pet) => {
        const age = formatAge(pet.petAge);
        const { icon: Icon, tint } = kindOf(pet.petCategory);
        return (
          <li key={pet._id}>
            <Link
              href={`/pet-details/${pet._id}`}
              aria-label={`${pet.petName}, ${pet.petCategory.toLowerCase()}${age ? `, ${age}` : ""}, ${pet.petLocation}`}
              style={{ "--tint": tint } as CSSProperties}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xs outline-none transition-[translate,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--tint)_40%,transparent)] hover:shadow-[0_24px_40px_-26px_var(--tint)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-0"
            >
              <div className="p-1.5 pb-3 sm:p-2 sm:pb-4">
                {/* 4:3 on phones keeps a one-column list of eight from running too long; square from sm. */}
                <div className="relative aspect-4/3 overflow-hidden sm:aspect-square rounded-[0.875rem] bg-[color-mix(in_oklab,var(--tint)_14%,var(--card))]">
                  <Image
                    src={pet.photoURL}
                    alt=""
                    fill
                    sizes="(min-width: 1440px) 330px, (min-width: 1024px) 22vw, (min-width: 640px) 46vw, 94vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
                        <Cake
                          aria-hidden
                          className="size-3.5 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span className="truncate tabular-nums">{age}</span>
                      </p>
                    )}
                    <p className="flex items-center gap-1">
                      <MapPin
                        aria-hidden
                        className="size-3.5 shrink-0"
                        strokeWidth={1.75}
                      />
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
          </li>
        );
      })}
    </ExpandablePetGrid>
  );
}
