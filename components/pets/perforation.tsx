import { cn } from "@/lib/utils";

// The tear line between a pet card's photo half and its stub: a dashed rule with a half-circle bitten
// out of each edge. Placed on the top edge of the stub (absolute, top-0), so the bites sit across the
// seam. They are circles in the ground's colour that the card's rounded overflow cuts in half, so they
// read as holes: paper by default, or whatever --hole names (a colour band sets it to its own colour).
// Used by the cards, their loading skeleton and the listing's filter card.
export function Perforation({ className }: { className?: string }) {
  const bite =
    "absolute top-1/2 size-5 -translate-y-1/2 rounded-full border border-border bg-[var(--hole,var(--background))] sm:size-6";
  return (
    <div aria-hidden className={cn("relative", className)}>
      <span className={cn(bite, "-left-2.5 sm:-left-3")} />
      <span className={cn(bite, "-right-2.5 sm:-right-3")} />
      <span className="mx-4 block border-t-2 border-dashed border-foreground/20 sm:mx-6" />
    </div>
  );
}
