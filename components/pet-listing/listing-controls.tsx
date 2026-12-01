"use client";

import type { CSSProperties, MouseEvent } from "react";
import { use, useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Perforation } from "@/components/pets/perforation";
import { cn } from "@/lib/utils";
import { FilterSheet } from "./filter-sheet";
import {
  type ListingFilters,
  type MoreFilterKey,
  type RawSearchParams,
  countMoreFilters,
  filtersOf,
  kindLook,
  listingHref,
  listingKinds,
  noFilters,
  readListingQuery,
} from "./listing-params";
import { MoreFilters } from "./more-filters";
import { SearchField } from "./search-field";

/*
  The filters: search by name or location, one chip per kind, then age, gender and size. From lg they are
  the left column beside the list (the page makes it sticky), the kinds stacked as a list and the rest
  below them. Below lg they sit above the list, the chips in a row that scrolls sideways and ends in a
  "More filters" chip that opens the filter sheet, whose pill also keeps them in reach once they scroll away. Every change replaces the URL in a transition, so the server renders the new list while the old
  one stays up, dimmed through the data-pending mark (the page reads it with group-has). Without `params`
  it renders the unfiltered state: the Suspense fallback the page shows until the URL is known. `shown`
  resolves to how many pets the list holds, for the sheet's button.
*/
export function ListingControls({
  params,
  shown,
}: {
  params?: Promise<RawSearchParams>;
  shown?: Promise<number | null>;
}) {
  const query = params ? readListingQuery(use(params)) : null;
  const q = query?.q ?? "";
  const filters = query ? filtersOf(query) : noFilters;
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [view, setView] = useOptimistic(filters);
  const [text, setText] = useState(q);
  const [sentQ, setSentQ] = useState(q);
  const [seenQ, setSeenQ] = useState(q);
  const [pillUp, setPillUp] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const inlineRef = useRef<HTMLDivElement>(null);

  // The URL changed without this field (back, forward, a chip link): show its search in the box.
  if (q !== seenQ) {
    setSeenQ(q);
    if (q !== sentQ) setText(q);
  }

  // The pill shows while the inline filters are off screen, and steps aside again at the footer.
  useEffect(() => {
    const inline = inlineRef.current;
    const footer = document.querySelector("footer");
    if (!inline) return;
    const visible = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target, entry.isIntersecting);
      setPillUp(!visible.get(inline) && !(footer && visible.get(footer)));
    });
    observer.observe(inline);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  function go(next: ListingFilters, nextQ: string) {
    window.clearTimeout(timer.current);
    setSentQ(nextQ);
    startTransition(() => {
      setView(next);
      router.replace(listingHref({ ...next, q: nextQ }), { scroll: false });
    });
  }

  function onType(value: string) {
    setText(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => go(view, value.trim()), 350);
  }

  function onClear() {
    setText("");
    go(view, "");
  }

  function onChip(e: MouseEvent<HTMLAnchorElement>, value: ListingFilters["category"]) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // let a new tab open
    e.preventDefault();
    go({ ...view, category: value }, text.trim());
  }

  function onPick(key: MoreFilterKey, value: string) {
    go({ ...view, [key]: value }, text.trim());
  }

  // The sheet's button: send any search still waiting on the pause, close, and bring the list's top into view.
  function showResults() {
    if (text.trim() !== sentQ) go(view, text.trim());
    setSheetOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("pet-results")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function reset() {
    setText("");
    go(noFilters, "");
  }

  const extra = countMoreFilters(view);
  const filtered = view.category !== "" || extra > 0 || text.trim() !== "";

  /*
    From lg the filters are a card cut like the pet cards' adoption pass: the search on the card, a
    perforated tear line, and the kinds on a stub in the header's warm cream. Below lg none of the
    card shows: the search and the chip row sit plainly above the list.
  */
  return (
    <>
      <div
        ref={inlineRef}
        data-pending={pending || undefined}
        className="animate-rise delay-200 lg:overflow-hidden lg:rounded-[1.375rem] lg:border lg:border-[color-mix(in_oklab,var(--hero)_13%,transparent)] lg:bg-card dark:lg:border-border"
      >
        <div className="lg:px-4 lg:pt-4 lg:pb-5">
          <div className="mb-3 hidden min-h-7 items-center justify-between gap-2 px-1 lg:flex">
            <h2 className="font-heading text-lg font-semibold tracking-tight">Search and filter</h2>
            {filtered && (
              <button
                type="button"
                onClick={reset}
                className="-mr-1.5 inline-flex h-7 items-center gap-1 rounded-full px-2 text-[0.8125rem] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-95"
              >
                <X aria-hidden className="size-3.5" />
                Clear all
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <SearchField
              id="pet-search"
              value={text}
              pending={pending && !sheetOpen}
              onChange={onType}
              onClear={onClear}
              onSubmit={() => go(view, text.trim())}
              className="flex-1"
            />
            {/* Below lg, age, gender and size live in the filter sheet: this button opens it. */}
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-label={extra > 0 ? `More filters, ${extra} set` : "More filters"}
              className="relative grid size-12 shrink-0 place-items-center rounded-full border border-[color-mix(in_oklab,var(--hero)_15%,transparent)] bg-card transition-[border-color,scale] duration-200 hover:border-[color-mix(in_oklab,var(--hero)_35%,transparent)] active:scale-95 lg:hidden dark:border-border"
            >
              <SlidersHorizontal aria-hidden className="size-4.5" strokeWidth={2} />
              {extra > 0 && (
                <span className="absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-hero text-xs font-medium text-hero-foreground tabular-nums dark:bg-hero-muted dark:text-hero">
                  {extra}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="lg:relative lg:bg-[color-mix(in_oklab,var(--hero-foreground)_70%,var(--card))] lg:px-3 lg:pt-5 lg:pb-3 dark:lg:bg-[color-mix(in_oklab,var(--hero-foreground)_4%,var(--card))]">
          <Perforation className="absolute inset-x-0 top-0 hidden lg:block" />
          <p aria-hidden className="mb-2 hidden px-2 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase lg:block">
            Kind
          </p>

          {/* Below lg the row scrolls sideways; the negative margin lets the chips run to the screen's edge. */}
          <nav
            aria-label="Filter by kind"
            className="-mx-3 mt-3 overflow-x-auto px-3 scrollbar-none sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex w-max gap-1.5 lg:w-full lg:flex-col lg:gap-0.5">
              {listingKinds.map(({ value, label }) => {
                const { icon: Icon, tint, ink } = kindLook(value);
                return (
                  <li key={label}>
                    <Link
                      href={listingHref({ ...view, category: value, q })}
                      scroll={false}
                      onClick={(e) => onChip(e, value)}
                      aria-current={value === view.category || undefined}
                      style={{ "--tint": tint, "--tint-ink": ink } as CSSProperties}
                      className="group/chip inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card pr-4 pl-1.5 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--tint)_45%,transparent)] active:translate-y-0 aria-current:border-transparent aria-current:bg-(--tint) aria-current:text-(--tint-ink) lg:flex lg:h-9 lg:w-full lg:gap-3 lg:rounded-xl lg:border-transparent lg:bg-transparent lg:text-[0.9375rem] lg:hover:translate-x-0.5 lg:hover:translate-y-0 lg:hover:bg-card lg:aria-current:hover:bg-(--tint)"
                    >
                      {/* "All pets" is navy, which vanishes on the evening ground: its disc takes the header's muted blue there. */}
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-full lg:size-7 bg-[color-mix(in_oklab,var(--tint)_15%,var(--card))] text-(--tint) transition-[background-color,color,scale] duration-300 group-hover/chip:scale-105 group-aria-current/chip:bg-hero-foreground/20 group-aria-current/chip:text-(--tint-ink)",
                          !value && "dark:bg-hero dark:text-hero-muted",
                        )}
                      >
                        <Icon aria-hidden className="size-4" strokeWidth={2} />
                      </span>
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <MoreFilters filters={view} onPick={onPick} compact className="mt-4 hidden lg:grid" />
        </div>
      </div>

      <FilterSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        pillUp={pillUp}
        filters={view}
        q={q}
        text={text}
        pending={pending}
        shown={shown}
        onType={onType}
        onClear={onClear}
        onChip={onChip}
        onPick={onPick}
        onReset={reset}
        onShow={showResults}
      />
    </>
  );
}
