import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import { Window } from "./window";

export function StoryPreview() {
  return (
    <Window page="Pet details · Milo" className="flex items-center gap-3">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-24">
        <Image src="/images/how-it-works/cat.webp" alt="" fill sizes="6rem" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="font-heading text-base leading-tight">Milo</p>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.6875rem] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3" />2 years
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3" />
            Pickup location
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs text-pretty text-muted-foreground">
          Quiet, curious, and always first to the window when it rains.
        </p>
      </div>
    </Window>
  );
}
