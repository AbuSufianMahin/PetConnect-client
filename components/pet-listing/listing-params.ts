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

export type ListingQuery = { category: PetCategory | ""; q: string; page: number };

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
  return {
    category: listingKinds.find((k) => k.value === one("category"))?.value ?? "",
    q: one("q").trim().slice(0, 60),
    page: Math.min(Math.max(Number.parseInt(one("page"), 10) || 1, 1), MAX_PAGES),
  };
}

export function listingHref({ category = "", q = "", page = 1 }: Partial<ListingQuery>) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/pet-listing?${query}` : "/pet-listing";
}

// One across on phones, two from sm, three from xl, where the filter column leaves room. Shared with the
// loading skeleton.
export const resultsGridClass = "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6";
