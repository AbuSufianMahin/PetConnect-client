import { cn } from "@/lib/utils";
import { Perforation } from "./perforation";

// A pet card's loading placeholder, laid out like the card so nothing shifts when the pets arrive.
export function PetPassSkeleton({ className }: { className?: string }) {
  return (
    <li aria-hidden className={cn("overflow-hidden rounded-2xl border border-border bg-card", className)}>
      <div className="p-1.5 pb-3 sm:p-2 sm:pb-4">
        <div className="aspect-4/3 animate-pulse rounded-[0.875rem] bg-muted sm:aspect-square" />
      </div>
      <div className="relative space-y-2 bg-muted/50 px-3 pt-3.5 pb-3 sm:px-5 sm:pt-5 sm:pb-5">
        <Perforation className="absolute inset-x-0 top-0" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-muted sm:h-7" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-muted sm:h-4" />
        <div className="h-3 w-2/5 animate-pulse rounded bg-muted sm:h-4" />
      </div>
    </li>
  );
}
