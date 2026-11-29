import Link from "next/link";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { ArrowRight, Crown, HandHeart, Plus } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { API_URL } from "@/lib/api";
import { cn } from "@/lib/utils";

type Contributor = { name: string; photoURL?: string; totalAmount: number };

// The server sums every donation per person (refunds delete theirs) and returns the five largest totals.
// Only the name, photo and total are kept: the server also sends emails, which never reach the page.
async function getTopContributors(): Promise<Contributor[] | null> {
  "use cache";
  try {
    const res = await fetch(`${API_URL}/top-contributors`);
    if (!res.ok) throw new Error(String(res.status));
    const rows: { name?: string; photoURL?: string; totalAmount: number }[] = await res.json();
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

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const pad = (n: number) => String(n).padStart(2, "0");
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/*
  Three tiers, so rank reads before any number does:
  1st is a tall feature card, 2nd and 3rd are medium cards, 4th and 5th are compact rows.
  From lg: 1st fills the left column across both rows, 2nd and 3rd sit top right, 4th and 5th under them.
*/
const slotClass = [
  "sm:col-span-2 lg:col-span-1 lg:row-span-2",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-3 lg:row-start-2",
];
const tierOf = (i: number) => (i === 0 ? 1 : i < 3 ? 2 : 3);

function Face({ c, className }: { c: Contributor; className: string }) {
  return (
    <Avatar className={cn("after:hidden", className)}>
      {c.photoURL && <AvatarImage src={c.photoURL} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback className="bg-secondary font-heading text-foreground">{initials(c.name)}</AvatarFallback>
    </Avatar>
  );
}

// Each total as a share of the leader's, so the gap between ranks shows at a glance.
function Share({ value, top, className }: { value: number; top: number; className?: string }) {
  return (
    <span aria-hidden className={cn("block h-1 overflow-hidden rounded-full bg-muted", className)}>
      <span
        className="block h-full rounded-full bg-primary"
        style={{ width: `${Math.max(4, (value / top) * 100)}%` }}
      />
    </span>
  );
}

function Filled({ c, rank, top }: { c: Contributor; rank: number; top: number }) {
  const tier = tierOf(rank - 1);
  const amount = usd.format(c.totalAmount);

  if (tier === 1) {
    return (
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary/30 bg-card p-6 text-card-foreground sm:p-8">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-6 -right-2 font-heading text-[9rem] leading-none tracking-[-0.06em] text-primary/8 tabular-nums select-none sm:text-[11rem]"
        >
          01
        </span>
        <p className="flex items-center gap-2 text-sm font-medium text-primary">
          <Crown aria-hidden className="size-4" strokeWidth={2} />
          Leads the board
        </p>
        <Face c={c} className="mt-6 size-20 ring-4 ring-primary/15 sm:mt-8 sm:size-28" />
        <h3 className="mt-5 text-2xl leading-tight font-normal tracking-[-0.02em] text-balance sm:text-3xl">
          {c.name}
        </h3>
        <div className="mt-6 lg:mt-auto lg:pt-10">
          <p className="text-sm text-muted-foreground">Given in total</p>
          <p className="mt-1 font-heading text-4xl tracking-[-0.03em] tabular-nums sm:text-5xl xl:text-6xl">
            {amount}
          </p>
          <Share value={c.totalAmount} top={top} className="mt-4 h-1.5" />
        </div>
      </div>
    );
  }

  if (tier === 2) {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <Face c={c} className="size-14" />
          <span className="font-heading text-2xl leading-none text-muted-foreground tabular-nums">{pad(rank)}</span>
        </div>
        <h3 className="mt-4 truncate text-lg leading-tight font-normal tracking-[-0.01em] sm:text-xl">{c.name}</h3>
        <div className="mt-auto pt-5">
          <p className="font-heading text-2xl tracking-[-0.02em] tabular-nums sm:text-3xl">{amount}</p>
          <Share value={c.totalAmount} top={top} className="mt-3" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground">
      <span className="w-6 shrink-0 font-heading text-sm text-muted-foreground tabular-nums">{pad(rank)}</span>
      <Face c={c} className="size-9 text-xs" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium sm:text-base sm:font-normal">{c.name}</h3>
        <Share value={c.totalAmount} top={top} className="mt-1.5 h-0.5" />
      </div>
      <p className="font-heading text-sm tabular-nums sm:text-base">{amount}</p>
    </div>
  );
}

// A rank no one holds yet: same footprint as its tier, so the shape of the board stays readable.
function Open({ rank, pending = false }: { rank: number; pending?: boolean }) {
  const tier = tierOf(rank - 1);
  const frame = cn(
    "h-full border",
    // Open spots carry a faint wash of the accent; the loading skeleton stays neutral.
    pending
      ? "animate-pulse border-border bg-muted/40 text-muted-foreground"
      : "border-dashed border-chart-2/35 bg-chart-3/12 text-chart-2 dark:border-primary/30 dark:bg-primary/7 dark:text-primary/80",
  );
  const mark = (size: string) => (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full border border-dashed",
        pending ? "border-input" : "border-current/40 bg-chart-3/15 dark:bg-primary/10",
        size,
      )}
    >
      {!pending && <Plus className="size-1/3" strokeWidth={1.75} />}
    </span>
  );
  const label = pending ? null : <span className="sr-only">Rank {rank}: </span>;

  if (tier === 1) {
    return (
      <div className={cn(frame, "flex flex-col rounded-2xl p-6 sm:p-8")}>
        {label}
        <p className="text-sm font-medium">{pending ? " " : "No. 1 is open"}</p>
        <div className="mt-6 sm:mt-8">{mark("size-20 sm:size-28")}</div>
        {!pending && (
          <>
            <h3 className="mt-5 text-2xl leading-tight font-normal tracking-[-0.02em] text-foreground sm:text-3xl">
              No one has given yet
            </h3>
            <p className="mt-2 max-w-sm text-pretty">The first donation to any campaign puts its donor here.</p>
          </>
        )}
      </div>
    );
  }

  if (tier === 2) {
    return (
      <div className={cn(frame, "flex flex-col rounded-2xl p-5 sm:p-6")}>
        {label}
        <div className="flex items-start justify-between gap-4">
          {mark("size-14")}
          <span className="font-heading text-2xl leading-none tabular-nums">{pad(rank)}</span>
        </div>
        {!pending && (
          <>
            <h3 className="mt-4 text-lg leading-tight font-normal sm:text-xl">Open spot</h3>
            <p className="mt-auto pt-5 text-sm">Give to any campaign to take it.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={cn(frame, "flex items-center gap-3 rounded-xl px-4 py-3")}>
      {label}
      <span className="w-6 shrink-0 font-heading text-sm tabular-nums">{pad(rank)}</span>
      {mark("size-9")}
      {!pending && <h3 className="text-sm sm:text-base">Open spot</h3>}
    </div>
  );
}

function BoardGrid({ children }: { children: React.ReactNode }) {
  return (
    <ol className="mt-8 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_auto]">
      {children}
    </ol>
  );
}

async function Board() {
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
    <BoardGrid>
      {slotClass.map((cls, i) => (
        <li key={i} className={cls}>
          {list[i] ? <Filled c={list[i]} rank={i + 1} top={top} /> : <Open rank={i + 1} />}
        </li>
      ))}
    </BoardGrid>
  );
}

function BoardSkeleton() {
  return (
    <BoardGrid>
      {slotClass.map((cls, i) => (
        <li key={i} aria-hidden className={cls}>
          <Open rank={i + 1} pending />
        </li>
      ))}
    </BoardGrid>
  );
}

export function TopContributors() {
  return (
    <section aria-labelledby="top-contributors-title" className="pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      <Container>
        <div className="grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-primary">
              <HandHeart aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
              <p className="text-base font-medium sm:text-xl">Top contributors</p>
              <span aria-hidden className="h-px flex-1 bg-primary/30" />
            </div>
            <h2
              id="top-contributors-title"
              className="mt-2 text-[clamp(1.625rem,6vw,3rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance sm:mt-3 lg:text-6xl"
            >
              The donors funding care
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-xl text-[0.9375rem] text-pretty text-muted-foreground sm:text-lg">
              Ranked by everything each person has given across all campaigns, refunds taken out. The five
              largest totals make the board.
            </p>
            <Link
              href="/donation-campaigns"
              className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline sm:text-base"
            >
              Browse campaigns
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <Suspense fallback={<BoardSkeleton />}>
          <Board />
        </Suspense>
      </Container>
    </section>
  );
}
