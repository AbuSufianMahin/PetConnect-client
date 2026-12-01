import { cn } from "@/lib/utils";
import { type ListingFilters, type MoreFilterKey, moreFilters } from "./listing-params";

/*
  Age, gender and size as segmented rows: one value or none, so pressing the set option clears it. Shared
  by the desktop filter column (compact) and the phone filter sheet (taller, finger-sized options). The
  listing controls own the state; `onPick` passes the new value, "" to clear.
*/
export function MoreFilters({
  filters,
  onPick,
  compact = false,
  className,
}: {
  filters: ListingFilters;
  onPick: (key: MoreFilterKey, value: string) => void;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid", compact ? "gap-3.5" : "gap-5", className)}>
      {moreFilters.map(({ key, label, options }) => (
        <div key={key} role="group" aria-labelledby={`filter-${key}${compact ? "" : "-sheet"}`}>
          <p
            id={`filter-${key}${compact ? "" : "-sheet"}`}
            className={cn(
              "text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase",
              compact ? "mb-1.5 px-2" : "mb-2.5",
            )}
          >
            {label}
          </p>
          <div
            className={cn(
              "grid gap-1 rounded-xl border border-border bg-card p-1",
              // Age has four options, so it wraps to two rows; the others fit on one.
              options.length === 3 ? "grid-cols-3" : "grid-cols-2",
            )}
          >
            {options.map((option) => {
              const on = filters[key] === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onPick(key, on ? "" : option.value)}
                  className={cn(
                    "flex flex-col items-center justify-center rounded-lg px-1 font-medium leading-tight transition-[background-color,color,scale] duration-200 ease-out hover:bg-muted active:scale-97 aria-pressed:bg-hero aria-pressed:text-hero-foreground aria-pressed:hover:bg-hero dark:aria-pressed:bg-hero-muted dark:aria-pressed:text-hero",
                    compact ? "min-h-9 text-[0.8125rem]" : "min-h-11 text-sm",
                    "hint" in option && (compact ? "py-1" : "py-2"),
                  )}
                >
                  {option.label}
                  {"hint" in option && (
                    <span className={cn("font-normal whitespace-nowrap opacity-65", compact ? "text-[0.6875rem]" : "mt-0.5 text-xs")}>
                      {option.hint}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
