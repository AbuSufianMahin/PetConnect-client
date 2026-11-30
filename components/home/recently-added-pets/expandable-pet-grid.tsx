"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Phones show the first four cards, then "Show more" reveals the rest in place; once all are out, the
// button becomes "See all pets". From sm every card shows and neither control renders visibly.
// The cards stay server-rendered: they come in as children, and only this wrapper runs in the browser.
export function ExpandablePetGrid({
  count,
  className,
  children,
}: {
  count: number;
  className: string;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const collapsible = count > 4;

  function showMore() {
    setExpanded(true);
    // Hand keyboard focus to the first card that just appeared, without jumping the page.
    requestAnimationFrame(() => {
      listRef.current?.querySelector<HTMLAnchorElement>("li:nth-child(5) a")?.focus({ preventScroll: true });
    });
  }

  const control = cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-4 h-12 w-full text-base sm:hidden");

  return (
    <>
      <ul
        id="recent-pets-list"
        ref={listRef}
        className={cn(className, collapsible && !expanded && "max-sm:[&>li:nth-child(n+5)]:hidden")}
      >
        {children}
      </ul>

      {collapsible &&
        (expanded ? (
          <Link href="/pet-listing" className={control}>
            See all pets
            <ArrowRight aria-hidden />
          </Link>
        ) : (
          <button
            type="button"
            onClick={showMore}
            aria-expanded={false}
            aria-controls="recent-pets-list"
            className={control}
          >
            Show more pets
            <ChevronDown aria-hidden />
          </button>
        ))}
    </>
  );
}
