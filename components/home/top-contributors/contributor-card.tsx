import { Crown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Contributor } from "@/types/campaign";
import { pad, tierOf } from "./board-layout";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

// A held rank, drawn at its tier's size. `top` is the leader's total, for the share bar.
export function ContributorCard({ c, rank, top }: { c: Contributor; rank: number; top: number }) {
  const tier = tierOf(rank - 1);
  const amount = usd.format(c.totalAmount);

  const face = (className: string) => (
    <Avatar className={cn("after:hidden", className)}>
      {c.photoURL && <AvatarImage src={c.photoURL} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback className="bg-secondary font-heading text-foreground">{initials(c.name)}</AvatarFallback>
    </Avatar>
  );

  // The total as a share of the leader's, so the gap between ranks shows at a glance.
  const share = (className?: string) => (
    <span aria-hidden className={cn("block h-1 overflow-hidden rounded-full bg-muted", className)}>
      <span
        className="block h-full rounded-full bg-primary"
        style={{ width: `${Math.max(4, (c.totalAmount / top) * 100)}%` }}
      />
    </span>
  );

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
        {face("mt-6 size-20 ring-4 ring-primary/15 sm:mt-8 sm:size-28")}
        <h3 className="mt-5 text-2xl leading-tight font-normal tracking-[-0.02em] text-balance sm:text-3xl">
          {c.name}
        </h3>
        <div className="mt-6 lg:mt-auto lg:pt-10">
          <p className="text-sm text-muted-foreground">Given in total</p>
          <p className="mt-1 font-heading text-4xl tracking-[-0.03em] tabular-nums sm:text-5xl xl:text-6xl">
            {amount}
          </p>
          {share("mt-4 h-1.5")}
        </div>
      </div>
    );
  }

  if (tier === 2) {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground sm:p-6">
        <div className="flex items-start justify-between gap-4">
          {face("size-14")}
          <span className="font-heading text-2xl leading-none text-muted-foreground tabular-nums">{pad(rank)}</span>
        </div>
        <h3 className="mt-4 truncate text-lg leading-tight font-normal tracking-[-0.01em] sm:text-xl">{c.name}</h3>
        <div className="mt-auto pt-5">
          <p className="font-heading text-2xl tracking-[-0.02em] tabular-nums sm:text-3xl">{amount}</p>
          {share("mt-3")}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground">
      <span className="w-6 shrink-0 font-heading text-sm text-muted-foreground tabular-nums">{pad(rank)}</span>
      {face("size-9 text-xs")}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium sm:text-base sm:font-normal">{c.name}</h3>
        {share("mt-1.5 h-0.5")}
      </div>
      <p className="font-heading text-sm tabular-nums sm:text-base">{amount}</p>
    </div>
  );
}
