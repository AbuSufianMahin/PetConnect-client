import Link from "next/link";
import { ArrowDownWideNarrow, ArrowRight, RotateCw, SearchX } from "lucide-react";
import { PetPassCard } from "@/components/pets/pet-pass-card";
import { buttonVariants } from "@/components/ui/button";
import { getListedPets } from "@/lib/pets-data";
import { cn } from "@/lib/utils";
import {
  type RawSearchParams,
  countMoreFilters,
  listingHref,
  listingKinds,
  PAGE_SIZE,
  readListingQuery,
  resultsBarClass,
  resultsGridClass,
} from "./listing-params";
import { ShowMorePets } from "./show-more-pets";

const quietLink =
  "group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary sm:text-base [&>span]:link-draw";

// The list for the URL's kind, search and page: rendered on the server, newest first.
export async function PetResults({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const query = readListingQuery(await searchParams);
  const { page, ...filters } = query;
  const data = await getListedPets({ ...filters, pages: page, pageSize: PAGE_SIZE });
  const kind = listingKinds.find((k) => k.value === query.category) ?? listingKinds[0];

  if (!data) {
    return (
      <div className="rounded-2xl border border-dashed border-border p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">The pets could not be loaded</h2>
        <p className="mt-2 text-muted-foreground">The server did not answer just now. Try again in a minute.</p>
        <Link href={listingHref(query)} className={cn(quietLink, "mt-2")}>
          <span>Load the pets again</span>
          <RotateCw aria-hidden className="size-4 transition-transform duration-300 group-hover:rotate-90" />
        </Link>
      </div>
    );
  }

  if (data.pets.length === 0) {
    return (
      <div className="grid justify-items-center rounded-[1.75rem] border border-dashed border-border px-6 py-14 text-center sm:py-20">
        <span className="grid size-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <SearchX aria-hidden className="size-7" strokeWidth={1.75} />
        </span>
        <h2 aria-live="polite" className="mt-5 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          No {kind.many} found
        </h2>
        <p className="mt-2 max-w-md text-muted-foreground text-pretty">
          New pets are listed every week. Try another kind, fewer filters, or a shorter search.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-6">
          {query.q && (
            <Link href={listingHref({ ...filters, q: "" })} scroll={false} className={quietLink}>
              <span>Clear the search</span>
            </Link>
          )}
          {query.category && (
            <Link href={listingHref({ ...filters, category: "" })} scroll={false} className={quietLink}>
              <span>Search all kinds</span>
            </Link>
          )}
          {countMoreFilters(query) > 0 && (
            <Link href={listingHref({ category: query.category, q: query.q })} scroll={false} className={quietLink}>
              <span>Clear age, gender and size</span>
            </Link>
          )}
          <Link href="/dashboard/add-pet" className={quietLink}>
            <span>List a pet</span>
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    );
  }

  const count = data.pets.length;
  const noun = count === 1 ? kind.one : kind.many;
  return (
    <>
      {/* Sized and set level with the filter panel's "Search and filter". The server sends no total, so a
          list with more pages reads "12+". */}
      <div className={resultsBarClass}>
        {/* Polite, so a screen reader hears the new count after each filter change. */}
        <h2 aria-live="polite" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <span className="grid h-8 min-w-8 place-items-center rounded-full bg-foreground px-2.5 text-sm text-background tabular-nums">
            {count}
            {data.hasMore && "+"}
          </span>
          <span>
            {query.q ? (
              <>
                {noun} {count === 1 ? "matches" : "match"} “{query.q}”
              </>
            ) : (
              `${noun} up for adoption`
            )}
          </span>
        </h2>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <ArrowDownWideNarrow aria-hidden className="size-4" />
          Newest first
        </p>
      </div>

      <ul className={cn(resultsGridClass, "mt-5 sm:mt-6")}>
        {data.pets.map((pet, i) => (
          // Cards rise in once when they mount: on load, after a filter, or as "Show more" adds them.
          <li
            key={pet._id}
            style={{ animationDelay: `${(i % PAGE_SIZE) * 45}ms` }}
            className="animate-rise [--rise:18px]"
          >
            <PetPassCard pet={pet} />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center gap-3 sm:mt-14">
        {data.hasMore ? (
          <ShowMorePets href={listingHref({ ...query, page: query.page + 1 })} />
        ) : (
          <>
            <p className="flex w-full items-center gap-4 text-sm text-muted-foreground">
              <span aria-hidden className="h-0 flex-1 border-t-2 border-dashed border-foreground/15" />
              {query.q ? "That is every match" : `That is every ${kind.one} listed right now`}
              <span aria-hidden className="h-0 flex-1 border-t-2 border-dashed border-foreground/15" />
            </p>
            <Link href="/dashboard/add-pet" className={cn(buttonVariants({ variant: "ghost" }), "h-11 rounded-full px-5")}>
              List a pet for adoption
              <ArrowRight aria-hidden />
            </Link>
          </>
        )}
      </div>
    </>
  );
}
