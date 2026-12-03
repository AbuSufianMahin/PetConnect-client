import { isAxiosError } from "axios";
import { cacheLife } from "next/cache";
import { axiosPublic } from "@/lib/api";
import type { Pet, PetSummary } from "@/types/pet";

// Server-side reads for the public pet pages, cached so the pages render on the server.

export type RecentPet = PetSummary & Pick<Pet, "createdAt">;

// Up to eight pets still waiting for a home, newest first.
export async function getRecentPets(): Promise<RecentPet[] | null> {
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

// One pet by id, whatever its adoption status. Null when there is no such pet. A failed request throws, so
// the error is not cached and the next visit asks again.
export async function getPet(id: string): Promise<Pet | null> {
  "use cache";
  cacheLife("minutes");
  // The server turns the id into an ObjectId; anything but 24 hex characters would make it fail with a 500.
  if (!/^[a-f\d]{24}$/i.test(id)) return null;
  try {
    const { data } = await axiosPublic.get<Pet>("/pet-details", { params: { petId: id } });
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) return null;
    throw error;
  }
}

// The first `pages` pages of pets still open for adoption, newest first, optionally of one kind and with
// `q` in the name or location. The server caps a page at 50 pets, so each page is its own request.
// Age, gender and size are sent as they are ("young", "female", "small"); empty ones are left out.
export async function getListedPets({
  category,
  q,
  age = "",
  gender = "",
  size = "",
  pages,
  pageSize,
}: {
  category: string;
  q: string;
  age?: string;
  gender?: string;
  size?: string;
  pages: number;
  pageSize: number;
}): Promise<{ pets: Pet[]; hasMore: boolean } | null> {
  "use cache";
  try {
    const results = await Promise.all(
      Array.from({ length: pages }, (_, i) =>
        axiosPublic.get<{ pets: Pet[]; hasMore: boolean }>("/active-donation-pets", {
          params: {
            page: i + 1,
            limit: pageSize,
            category: category || undefined,
            search: q || undefined,
            age: age || undefined,
            gender: gender || undefined,
            size: size || undefined,
          },
        }),
      ),
    );
    cacheLife("minutes");
    return { pets: results.flatMap((r) => r.data.pets), hasMore: results[results.length - 1].data.hasMore };
  } catch {
    cacheLife("seconds");
    return null;
  }
}
