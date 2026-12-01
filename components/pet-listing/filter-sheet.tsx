"use client";

import type { CSSProperties, MouseEvent } from "react";
import { use, useRef } from "react";
import Link from "next/link";
import { LoaderCircle, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  type ListingFilters,
  type MoreFilterKey,
  countMoreFilters,
  kindLook,
  listingHref,
  listingKinds,
} from "./listing-params";
import { MoreFilters } from "./more-filters";
import { SearchField } from "./search-field";

/*
  Phones and tablets: a pill fixed at the bottom of the screen while the inline filters are scrolled away.
  It names the active filters and opens them in a bottom sheet: the search, the kinds as tiles, age, gender
  and size, and a button that closes the sheet onto the list. Changes apply at once, as inline, so the list behind updates
  and the button's count follows. The listing controls own the state; this only lays it out.
*/
export function FilterSheet({
  open,
  onOpenChange,
  pillUp,
  filters,
  q,
  text,
  pending,
  shown,
  onType,
  onClear,
  onChip,
  onPick,
  onReset,
  onShow,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pillUp: boolean;
  filters: ListingFilters;
  q: string;
  text: string;
  pending: boolean;
  shown?: Promise<number | null>;
  onType: (value: string) => void;
  onClear: () => void;
  onChip: (e: MouseEvent<HTMLAnchorElement>, value: ListingFilters["category"]) => void;
  onPick: (key: MoreFilterKey, value: string) => void;
  onReset: () => void;
  onShow: () => void;
}) {
  const currentTileRef = useRef<HTMLAnchorElement>(null);
  // Read only while the sheet is open; a filter change inside it waits for the new count in its transition.
  const count = open && shown ? use(shown) : null;

  const { category } = filters;
  const kind = listingKinds.find((k) => k.value === category) ?? listingKinds[0];
  const searched = text.trim();
  const extra = countMoreFilters(filters);
  const filtered = category !== "" || extra > 0 || searched !== "";
  const pill = kindLook(category);
  const PillIcon = category ? pill.icon : SlidersHorizontal;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <button
            type="button"
            inert={!pillUp}
            data-up={pillUp || undefined}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] left-1/2 z-40 flex h-12 max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-[calc(100%+2rem)] items-center gap-2 rounded-full bg-hero py-1.5 pr-5 pl-1.5 text-[0.9375rem] font-medium text-hero-foreground opacity-0 shadow-[0_18px_36px_-14px_color-mix(in_oklab,var(--hero)_75%,transparent)] transition-[translate,opacity,scale] duration-300 ease-out active:scale-97 data-up:translate-y-0 data-up:opacity-100 lg:hidden"
          />
        }
      >
        <span
          style={{ "--tint": pill.tint } as CSSProperties}
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full",
            category ? "bg-(--tint) text-hero-foreground" : "bg-hero-accent/20 text-hero-accent",
          )}
        >
          <PillIcon aria-hidden className="size-4.5" strokeWidth={2} />
        </span>
        <span className="truncate">
          {filtered ? (
            <>
              {kind.label}
              {extra > 0 && <span className="text-hero-muted"> · {extra === 1 ? "1 filter" : `${extra} filters`}</span>}
              {searched && <span className="text-hero-muted"> · “{searched}”</span>}
            </>
          ) : (
            "Search and filter"
          )}
        </span>
      </SheetTrigger>

      <SheetContent
        side="bottom"
        initialFocus={currentTileRef}
        className="max-h-[88dvh] rounded-t-[1.75rem] border-border pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <span aria-hidden className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-border" />
        <SheetHeader className="px-5 pt-3 pb-4">
          <SheetTitle className="text-xl font-semibold tracking-tight">Search and filter</SheetTitle>
        </SheetHeader>

        <div className="min-h-0 overflow-y-auto px-5 pb-2">
          <SearchField
            id="pet-search-sheet"
            value={text}
            pending={false}
            onChange={onType}
            onClear={onClear}
            onSubmit={onShow}
          />
          <p aria-hidden className="mt-6 mb-2.5 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Kind
          </p>
          <ul aria-label="Filter by kind" className="grid grid-cols-2 gap-2">
            {listingKinds.map(({ value, label }) => {
              const { icon: Icon, tint, ink } = kindLook(value);
              const current = value === category;
              return (
                <li key={label}>
                  <Link
                    ref={current ? currentTileRef : undefined}
                    href={listingHref({ ...filters, category: value, q })}
                    scroll={false}
                    onClick={(e) => onChip(e, value)}
                    aria-current={current || undefined}
                    style={{ "--tint": tint, "--tint-ink": ink } as CSSProperties}
                    className="group/tile flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-2.5 text-[0.9375rem] font-medium transition-[background-color,border-color,color,scale] duration-200 active:scale-97 aria-current:border-transparent aria-current:bg-(--tint) aria-current:text-(--tint-ink)"
                  >
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-xl bg-[color-mix(in_oklab,var(--tint)_15%,var(--card))] text-(--tint) transition-colors group-aria-current/tile:bg-hero-foreground/20 group-aria-current/tile:text-(--tint-ink)",
                        !value && "dark:bg-hero dark:text-hero-muted", // navy would vanish on the evening ground
                      )}
                    >
                      <Icon aria-hidden className="size-4.5" strokeWidth={2} />
                    </span>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <MoreFilters filters={filters} onPick={onPick} className="mt-6 pb-2" />
        </div>

        <SheetFooter className="flex-row items-center gap-2 border-t border-border px-5 pt-3 pb-4">
          {filtered && (
            <button
              type="button"
              onClick={onReset}
              className="h-12 shrink-0 rounded-full px-4 text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Clear filters
            </button>
          )}
          <button
            type="button"
            onClick={onShow}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[0.9375rem] font-medium text-primary-foreground transition-[scale,opacity] active:scale-98"
          >
            {pending ? (
              <>
                <LoaderCircle aria-hidden className="size-4.5 animate-spin" />
                Updating the list
              </>
            ) : count === 0 ? (
              `No ${kind.many} found`
            ) : count === null ? (
              `Show ${kind.many}`
            ) : (
              `Show ${count} ${count === 1 ? kind.one : kind.many}`
            )}
          </button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
