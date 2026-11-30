import { cacheLife } from "next/cache";
import { axiosPublic } from "@/lib/api";
import type { Contributor } from "@/types/campaign";
import { boardGridClass, slotClass } from "./board-layout";
import { ContributorCard } from "./contributor-card";
import { OpenSpot } from "./open-spot";

// The server sums every donation per person (refunds delete theirs) and returns the five largest totals.
// Only the name, photo and total are kept: the server also sends emails, which never reach the page.
async function getTopContributors(): Promise<Contributor[] | null> {
  "use cache";
  try {
    const { data: rows } = await axiosPublic.get<{ name?: string; photoURL?: string; totalAmount: number }[]>(
      "/top-contributors",
    );
    cacheLife("hours");
    return rows.slice(0, 5).map((r) => ({
      name: r.name?.trim() || "Anonymous donor",
      photoURL: r.photoURL || undefined,
      totalAmount: r.totalAmount,
    }));
  } catch {
    cacheLife("minutes");
    return null;
  }
}

export async function ContributorsBoard() {
  const list = await getTopContributors();

  if (!list) {
    return (
      <p className="mt-8 rounded-2xl border border-dashed border-border p-6 text-muted-foreground sm:mt-14 lg:mt-16">
        The board could not be loaded just now. Try again in a few minutes.
      </p>
    );
  }

  const top = list[0]?.totalAmount || 1;
  return (
    <ol className={boardGridClass}>
      {slotClass.map((cls, i) => (
        <li key={i} className={cls}>
          {list[i] ? <ContributorCard c={list[i]} rank={i + 1} top={top} /> : <OpenSpot rank={i + 1} />}
        </li>
      ))}
    </ol>
  );
}
