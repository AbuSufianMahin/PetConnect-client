import { PawPrint } from "lucide-react";
import { kindOf } from "@/lib/pets";
import type { PetCategory } from "@/types/pet";

// The listing keeps its whole state in the URL (?category=Cat&q=milo&page=2), so a filtered list can be
// shared, the back button works, and the server renders it. Read by the server results and the filter bar.

export const PAGE_SIZE = 12; // four rows of three on desktop
const MAX_PAGES = 20;

export const listingKinds: { value: PetCategory | ""; label: string; one: string; many: string }[] = [
  { value: "", label: "All pets", one: "pet", many: "pets" },
  { value: "Cat", label: "Cats", one: "cat", many: "cats" },
  { value: "Dog", label: "Dogs", one: "dog", many: "dogs" },
  { value: "Rabbit", label: "Rabbits", one: "rabbit", many: "rabbits" },
  { value: "Fish", label: "Fish", one: "fish", many: "fish" },
  { value: "Bird", label: "Birds", one: "bird", many: "birds" },
  { value: "Other", label: "Other", one: "other pet", many: "other pets" },
];

// Filters beyond kind and search. Each takes one value or none; the server receives them as query params
// of the same names (age, gender, size).
export const moreFilters = [
  {
    key: "age",
    label: "Age",
    options: [
      { value: "baby", label: "Baby", hint: "Under 1" },
      { value: "young", label: "Young", hint: "1 to 3" },
      { value: "adult", label: "Adult", hint: "3 to 8" },
      { value: "senior", label: "Senior", hint: "8 and up" },
    ],
  },
  {
    key: "gender",
    label: "Gender",
    options: [
      { value: "female", label: "Female" },
      { value: "male", label: "Male" },
    ],
  },
  {
    key: "size",
    label: "Size",
    options: [
      { value: "small", label: "Small" },
      { value: "medium", label: "Medium" },
      { value: "large", label: "Large" },
    ],
  },
] as const satisfies readonly { key: string; label: string; options: readonly { value: string; label: string; hint?: string }[] }[];

type MoreFilter = (typeof moreFilters)[number];
export type MoreFilterKey = MoreFilter["key"];
export type MoreFilterValues = { [F in MoreFilter as F["key"]]: F["options"][number]["value"] | "" };

// Everything the filter controls set: the kind and the filters above (the search box keeps its own text).
export type ListingFilters = { category: PetCategory | "" } & MoreFilterValues;
export const noFilters: ListingFilters = { category: "", age: "", gender: "", size: "" };

export type ListingQuery = ListingFilters & { q: string; page: number };

export function filtersOf({ category, age, gender, size }: ListingQuery): ListingFilters {
  return { category, age, gender, size };
}

// How many of the filters beyond kind are set, for the phone pill and chip.
export function countMoreFilters(filters: ListingFilters) {
  return moreFilters.filter(({ key }) => filters[key] !== "").length;
}

// Each kind's icon, colour and the text colour on it when selected: the header's cream on every colour.
// "All pets" wears the header's navy, which is the same in both themes.
export function kindLook(value: ListingQuery["category"]) {
  return value
    ? { ...kindOf(value), ink: "var(--hero-foreground)" }
    : { icon: PawPrint, tint: "var(--hero)", ink: "var(--hero-foreground)" };
}
export type RawSearchParams = Record<string, string | string[] | undefined>;

export function readListingQuery(raw: RawSearchParams): ListingQuery {
  const one = (key: string) => {
    const value = raw[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  // A value outside a filter's options is dropped, as an unknown kind is.
  const pick = <F extends MoreFilter>({ key, options }: F) =>
    (options.find((o) => o.value === one(key))?.value ?? "") as MoreFilterValues[F["key"]];
  const [age, gender, size] = moreFilters;
  return {
    category: listingKinds.find((k) => k.value === one("category"))?.value ?? "",
    age: pick(age),
    gender: pick(gender),
    size: pick(size),
    q: one("q").trim().slice(0, 60),
    page: Math.min(Math.max(Number.parseInt(one("page"), 10) || 1, 1), MAX_PAGES),
  };
}

export function listingHref({ category = "", q = "", page = 1, ...more }: Partial<ListingQuery>) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  for (const { key } of moreFilters) {
    const value = more[key];
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/pet-listing?${query}` : "/pet-listing";
}

// One across on phones, two from sm, three from xl, where the filter column leaves room. Shared with the
// loading skeleton.
// The count bar over the list, shared with the loading skeleton so the cards don't jump when it resolves.
// From lg its top padding sets the count level with the filter panel's heading.
export const resultsBarClass =
  "flex min-h-12.5 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-dashed border-foreground/15 pb-4 lg:pt-4";

export const resultsGridClass = "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6";
