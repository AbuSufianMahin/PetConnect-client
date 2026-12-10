import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { PawPrint } from "lucide-react";
import { ListingControls } from "@/components/pet-listing/listing-controls";
import { PetResults } from "@/components/pet-listing/pet-results";
import { PAGE_SIZE, readListingQuery, resultsBarClass, resultsGridClass } from "@/components/pet-listing/listing-params";
import { PetPassSkeleton } from "@/components/pets/pet-pass-skeleton";
import { Band } from "@/components/shared/band";
import { Container } from "@/components/shared/container";
import { getListedPets } from "@/lib/pets-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pets for adoption · PetConnect",
  description:
    "Cats, dogs, rabbits, fish and birds listed for adoption. Search by name or location, filter by kind, and open a pet to send an adoption request.",
};

/*
  The header panel is static, so it arrives in the first HTML. The filters and the list depend on the URL,
  so they stream in behind it. The section is the "browse" group: while the filters have a change in
  flight, the list dims.
*/
export default function PetListingPage({ searchParams }: PageProps<"/pet-listing">) {
  // How many pets the list holds, for the phone filter sheet's button: the same cached read the list makes.
  const shown = searchParams.then(async (raw) => {
    const { page, ...query } = readListingQuery(raw);
    const data = await getListedPets({ ...query, pages: page, pageSize: PAGE_SIZE });
    return data ? data.pets.length : null;
  });

  return (
    <section aria-labelledby="listing-title" className="group/browse">
      {/* The header panel on the home page's sky band, straight under the navbar. Its bottom wave hangs
          over the apricot band below, so it sits a layer above it. */}
      <Band tone="cool" topWave={false} className="z-10">
        <Container className="pt-4 pb-8 sm:pt-6 sm:pb-12">
          <div className="overflow-hidden rounded-[1.75rem] bg-hero text-hero-foreground sm:rounded-[2rem] dark:ring-1 dark:ring-hero-muted/15">
            <div className="grid gap-8 px-5 py-12 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-center lg:gap-14 lg:px-16 lg:py-16">
              <div className="animate-rise">
                <div className="flex items-center gap-3 text-hero-accent">
                  <PawPrint aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
                  <p className="text-base font-medium sm:text-xl">Adopt a pet</p>
                  <span aria-hidden className="h-px max-w-40 flex-1 bg-hero-accent/40" />
                </div>
                <h1
                  id="listing-title"
                  className="mt-3 text-[clamp(2.25rem,9vw,3rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:mt-4 lg:text-[clamp(3rem,5.2vw,4.75rem)]"
                >
                  Pets up for adoption
                </h1>
                <p className="mt-5 max-w-lg text-base text-pretty text-hero-muted sm:text-lg">
                  Cats, dogs, rabbits, fish and birds, each listed by the person caring for them now. Adopting is
                  free: open a pet to read its story and send a request.
                </p>
              </div>

              {/* Hidden on phones, so the filter bar and the first pets come up sooner. */}
              <div className="relative hidden aspect-video overflow-hidden rounded-2xl bg-white/5 animate-rise delay-150 [--rise:20px] sm:block lg:aspect-auto lg:h-104">
                <Image
                  src="/images/pet-listing/kitten-in-hands.webp"
                  alt="A grey kitten held in a circle of hands, a child's and an older person's among them"
                  fill
                  preload
                  sizes="(min-width: 1440px) 680px, (min-width: 1024px) 48vw, 90vw"
                  className="object-cover object-[48%_45%]"
                />
              </div>
            </div>
          </div>
        </Container>
      </Band>

      {/* The browsing area on the apricot band: its top edge is the sky band's wave, its bottom wave hangs
          into the footer. The pass cards' punched holes take the band's colour. From lg: the filters in a
          sticky left column, the list beside them. Below lg they stack. */}
      <Band tone="warm" topWave={false} className="[--hole:var(--band-warm)]">
        <Container className="grid grid-cols-1 gap-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pt-20 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-12">
          {/* Sticky from lg. The filters fit a 2xl screen; on a shorter one the column scrolls on its own,
              with no scrollbar drawn. */}
          <aside
            aria-label="Filters"
            className="min-w-0 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:max-h-[calc(100dvh-var(--nav-h)-3rem)] lg:overflow-y-auto lg:overscroll-contain lg:rounded-[1.375rem] lg:scrollbar-none lg:[&::-webkit-scrollbar]:hidden"
          >
            <Suspense fallback={<ListingControls />}>
              <ListingControls params={searchParams} shown={shown} />
            </Suspense>
          </aside>

          {/* Stretched to the row, so the empty state can stand as tall as the filter column. */}
          <div id="pet-results" className="min-w-0 lg:self-stretch transition-opacity duration-300 group-has-data-pending/browse:opacity-45">
            <Suspense
              fallback={
                <>
                  <div aria-hidden className={resultsBarClass}>
                    <span className="h-8 w-56 animate-pulse rounded-full bg-muted" />
                  </div>
                  <ul className={cn(resultsGridClass, "mt-5 sm:mt-6")}>
                    {Array.from({ length: 6 }, (_, i) => (
                      <PetPassSkeleton key={i} className="max-sm:nth-[n+3]:hidden" />
                    ))}
                  </ul>
                </>
              }
            >
              <PetResults searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </Band>
    </section>
  );
}
