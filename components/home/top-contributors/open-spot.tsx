import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { pad, tierOf } from "./board-layout";

// A rank no one holds yet: same footprint as its tier, so the shape of the board stays readable.
export function OpenSpot({ rank, pending = false }: { rank: number; pending?: boolean }) {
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
