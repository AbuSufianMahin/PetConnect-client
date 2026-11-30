"use client";

import type { CSSProperties, MouseEvent } from "react";
import { use, useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Perforation } from "@/components/pets/perforation";
import { cn } from "@/lib/utils";
import { FilterSheet } from "./filter-sheet";
import { type ListingQuery, type RawSearchParams, kindLook, listingHref, listingKinds, readListingQuery } from "./listing-params";
import { SearchField } from "./search-field";

/*
  The filters: search by name or location, and one chip per kind. From lg they are the left column beside
  the list (the page makes it sticky), the kinds stacked as a list. Below lg they sit above the list, the
  chips in a row that scrolls sideways, and once they scroll away the filter sheet's pill keeps them in
  reach. Every change replaces the URL in a transition, so the server renders the new list while the old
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
  const { category, q } = params ? readListingQuery(use(params)) : { category: "" as const, q: "" };
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [shownCategory, setShownCategory] = useOptimistic(category);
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

  function go(next: Pick<ListingQuery, "category" | "q">) {
    window.clearTimeout(timer.current);
    setSentQ(next.q);
    startTransition(() => {
      setShownCategory(next.category);
      router.replace(listingHref(next), { scroll: false });
    });
  }

  function onType(value: string) {
    setText(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => go({ category: shownCategory, q: value.trim() }), 350);
  }

  function onClear() {
    setText("");
    go({ category: shownCategory, q: "" });
  }

  function onChip(e: MouseEvent<HTMLAnchorElement>, value: ListingQuery["category"]) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // let a new tab open
    e.preventDefault();
    go({ category: value, q: text.trim() });
  }

  // The sheet's button: send any search still waiting on the pause, close, and bring the list's top into view.
  function showResults() {
    if (text.trim() !== sentQ) go({ category: shownCategory, q: text.trim() });
    setSheetOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("pet-results")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function reset() {
    setText("");
    go({ category: "", q: "" });
  }

  const filtered = shownCategory !== "" || text.trim() !== "";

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
        <div className="lg:px-4 lg:pt-5 lg:pb-6">
          <h2 className="mb-3.5 hidden px-1 font-heading text-lg font-semibold tracking-tight lg:block">Search and filter</h2>
          <SearchField
            id="pet-search"
            value={text}
            pending={pending && !sheetOpen}
            onChange={onType}
            onClear={onClear}
            onSubmit={() => go({ category: shownCategory, q: text.trim() })}
          />
        </div>

        <div className="lg:relative lg:bg-[color-mix(in_oklab,var(--hero-foreground)_70%,var(--card))] lg:px-3 lg:pt-6 lg:pb-3 dark:lg:bg-[color-mix(in_oklab,var(--hero-foreground)_4%,var(--card))]">
          <Perforation className="absolute inset-x-0 top-0 hidden lg:block" />
          <p aria-hidden className="mb-2 hidden px-2 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase lg:block">
            Kind
          </p>

          {/* Below lg the row scrolls sideways; the negative margin lets the chips run to the screen's edge. */}
          <nav
            aria-label="Filter by kind"
            className="-mx-3 mt-3 overflow-x-auto px-3 scrollbar-none sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex w-max gap-1.5 lg:w-full lg:flex-col lg:gap-1">
              {listingKinds.map(({ value, label }) => {
                const { icon: Icon, tint, ink } = kindLook(value);
                return (
                  <li key={label}>
                    <Link
                      href={listingHref({ category: value, q })}
                      scroll={false}
                      onClick={(e) => onChip(e, value)}
                      aria-current={value === shownCategory || undefined}
                      style={{ "--tint": tint, "--tint-ink": ink } as CSSProperties}
                      className="group/chip inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card pr-4 pl-1.5 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--tint)_45%,transparent)] active:translate-y-0 aria-current:border-transparent aria-current:bg-(--tint) aria-current:text-(--tint-ink) lg:flex lg:w-full lg:gap-3 lg:rounded-xl lg:border-transparent lg:bg-transparent lg:text-[0.9375rem] lg:hover:translate-x-0.5 lg:hover:translate-y-0 lg:hover:bg-card lg:aria-current:hover:bg-(--tint)"
                    >
                      {/* "All pets" is navy, which vanishes on the evening ground: its disc takes the header's muted blue there. */}
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-full bg-[color-mix(in_oklab,var(--tint)_15%,var(--card))] text-(--tint) transition-[background-color,color,scale] duration-300 group-hover/chip:scale-105 group-aria-current/chip:bg-hero-foreground/20 group-aria-current/chip:text-(--tint-ink)",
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

          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="mt-1.5 hidden h-10 w-full items-center justify-center gap-1.5 rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground lg:flex"
            >
              <X aria-hidden className="size-4" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <FilterSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        pillUp={pillUp}
        category={shownCategory}
        q={q}
        text={text}
        pending={pending}
        shown={shown}
        onType={onType}
        onClear={onClear}
        onChip={onChip}
        onReset={reset}
        onShow={showResults}
      />
    </>
  );
}
