import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

export function MissionHead({ live = false }: { live?: boolean }) {
  return (
    <div className="grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        {/* Label row: a paw mark, the label, and a hairline running out to the column's edge. */}
        <div className="flex items-center gap-3 text-primary">
          <PawPrint aria-hidden className="size-5 shrink-0 sm:size-6" strokeWidth={1.75} />
          <p className="text-lg font-medium sm:text-xl">Our mission</p>
          <span aria-hidden className="h-px flex-1 bg-primary/30" />
        </div>
        <h2
          id="mission-title"
          className={cn(
            "mt-3 text-[clamp(2rem,6vw,3rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance lg:text-6xl",
            live && "max-lg:[@media(max-height:43.75rem)]:text-[1.75rem]",
          )}
        >
          A good home for every pet
        </h2>
      </div>
      {/* In the pinned frame on a short screen the lead gives way, so the photograph keeps its room. */}
      <p
        className={cn(
          "max-w-xl text-base text-pretty text-muted-foreground sm:text-lg lg:col-span-5",
          live && "max-lg:[@media(max-height:43.75rem)]:hidden",
        )}
      >
        PetConnect puts the person caring for a pet now in touch with the person
        who will care for it next, and raises money for the pets that need
        treatment first.
      </p>
    </div>
  );
}
