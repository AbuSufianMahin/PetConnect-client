import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { PetPassCard } from "@/components/pets/pet-pass-card";
import { buttonVariants } from "@/components/ui/button";
import { getListedPets } from "@/lib/pets-data";
import { cn } from "@/lib/utils";
import {
  type ListingQuery,
  countMoreFilters,
  filtersOf,
  kindLook,
  listingHref,
  listingKinds,
  moreFilters,
  resultsGridClass,
} from "./listing-params";

const SUGGESTIONS = 3; // one row of three on desktop; two show below xl

// Nothing matched. A short strip says what was asked for and takes filters off one by one; under it, the
// newest pets that are listed: the same kind without the search and filters when it has any, else every kind.
export async function EmptyResults({ query }: { query: ListingQuery }) {
  const filters = filtersOf(query);
  const kind = listingKinds.find((k) => k.value === query.category) ?? listingKinds[0];
  const { icon: KindIcon, tint, ink } = kindLook(query.category);

  // "No other pets" reads as "no more pets", so the Other kind is named by its label.
  const noun = query.category === "Other" ? "pets under Other" : kind.many;
  const extra = countMoreFilters(query) > 0;
  const heading = query.q
    ? `No ${noun} match “${query.q}”`
    : extra
      ? `No ${noun} fit these filters`
      : `No ${noun} listed right now`;
  const hint = query.q
    ? "Try a shorter name, or search by town."
    : extra
      ? "Take a filter off to widen the list."
      : null;

  // Every filter in the URL, each removable on its own.
  const chips = [
    query.category && { label: kind.label, href: listingHref({ ...filters, q: query.q, category: "" }) },
    query.q && { label: `“${query.q}”`, href: listingHref(filters) },
    ...moreFilters.map(({ key, options }) => {
      const option = options.find((o) => o.value === query[key]);
      return option && { label: option.label, href: listingHref({ ...filters, q: query.q, [key]: "" }) };
    }),
  ].filter((chip): chip is { label: string; href: string } => Boolean(chip));

  // The same kind with nothing else set is only worth asking for when something else was set.
  const sameKind =
    query.category && (query.q || extra)
      ? await getListedPets({ category: query.category, q: "", pages: 1, pageSize: SUGGESTIONS })
      : null;
  const suggested = sameKind?.pets.length
    ? { pets: sameKind.pets, title: `Newest ${noun}`, more: listingHref({ category: query.category }) }
    : {
        pets: (await getListedPets({ category: "", q: "", pages: 1, pageSize: SUGGESTIONS }))?.pets ?? [],
        title: "Newest pets of every kind",
        more: null,
      };

  return (
    <div className="flex flex-col gap-10 lg:h-full">
      <div
        style={{ "--tint": tint, "--tint-ink": ink } as CSSProperties}
        className={cn(
          "relative isolate flex flex-col gap-6 overflow-hidden rounded-[1.375rem] border border-border bg-[color-mix(in_oklab,var(--tint)_9%,var(--card))] p-6 sm:p-8 xl:flex-row xl:items-center xl:justify-between xl:gap-10",
          // With nothing to suggest, the strip stands as tall as the filter column on its own.
          suggested.pets.length === 0 && "justify-center lg:flex-1",
        )}
      >
        <KindIcon
          aria-hidden
          strokeWidth={1.25}
          className="pointer-events-none absolute -right-6 -bottom-10 -z-10 hidden size-44 text-(--tint) opacity-10 sm:block"
        />
        <div className="flex min-w-0 gap-4 sm:gap-5">
          <span
            className={cn(
              "grid size-12 shrink-0 place-items-center rounded-2xl bg-(--tint) text-(--tint-ink) sm:size-14",
              !query.category && "dark:bg-hero dark:text-hero-muted",
            )}
          >
            <KindIcon aria-hidden className="size-6" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <h2 aria-live="polite" className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
              {heading}
            </h2>
            {hint && <p className="mt-1 text-muted-foreground text-pretty">{hint}</p>}

            {chips.length > 0 && (
              <ul aria-label="Filters on" className="mt-4 flex flex-wrap gap-2">
                {chips.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      scroll={false}
                      aria-label={`Remove ${label}`}
                      className="group inline-flex h-11 items-center gap-1 rounded-full border border-border bg-background pr-2 pl-4 text-sm font-medium transition-colors hover:border-foreground/30"
                    >
                      {label}
                      <span className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors group-hover:bg-muted group-hover:text-foreground">
                        <X aria-hidden className="size-3.5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row xl:flex-col">
          {chips.length > 0 && (
            <Link href="/pet-listing" scroll={false} className={cn(buttonVariants(), "h-11 rounded-full px-5")}>
              Show all pets
            </Link>
          )}
          <Link
            href="/dashboard/add-pet"
            className={cn(
              buttonVariants({ variant: chips.length > 0 ? "outline" : "default" }),
              "h-11 rounded-full px-5",
            )}
          >
            List a pet
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </div>

      {suggested.pets.length > 0 && (
        <section aria-labelledby="suggested-pets">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-dashed border-foreground/15 pb-4">
            <h3 id="suggested-pets" className="text-lg font-semibold tracking-tight">
              {suggested.title}
            </h3>
            {suggested.more && (
              <Link
                href={suggested.more}
                scroll={false}
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary [&>span]:link-draw"
              >
                <span>See every {query.category === "Other" ? "pet under Other" : kind.one}</span>
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
          <ul className={cn(resultsGridClass, "mt-5 sm:mt-6")}>
            {suggested.pets.map((pet, i) => (
              <li
                key={pet._id}
                style={{ animationDelay: `${i * 60}ms` }}
                className="animate-rise [--rise:18px] max-xl:nth-3:hidden"
              >
                <PetPassCard pet={pet} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
