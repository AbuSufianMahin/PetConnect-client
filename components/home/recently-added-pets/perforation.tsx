import { cn } from "@/lib/utils";

// The tear line between a pet card's photo half and its stub: a dashed rule with a half-circle bitten
// out of each edge. Placed on the top edge of the stub (absolute, top-0), so the bites sit across the
// seam. They are paper-coloured circles that the card's rounded overflow cuts in half; the section sits
// on the paper ground, so they read as holes. Used by the cards and their loading skeleton.
export function Perforation({ className }: { className?: string }) {
  const bite = "absolute top-1/2 size-5 -translate-y-1/2 rounded-full border border-border bg-background sm:size-6";
  return (
    <div aria-hidden className={cn("relative", className)}>
      <span className={cn(bite, "-left-2.5 sm:-left-3")} />
      <span className={cn(bite, "-right-2.5 sm:-right-3")} />
      <span className="mx-4 block border-t-2 border-dashed border-foreground/20 sm:mx-6" />
    </div>
  );
}
