import Image from "next/image";
import { Search } from "lucide-react";
import { Pointer } from "./pointer";
import { Window } from "./window";

export function FindPreview() {
  return (
    <Window page="Pet listing">
      <div className="flex items-center gap-2 rounded-md border border-input bg-card px-2.5 py-1.5 text-xs text-muted-foreground">
        <Search className="size-3.5 shrink-0" />
        Search by name or location
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[0.6875rem] font-medium">
        {["Cats", "Dogs", "Rabbits", "Fish"].map((k) => (
          <span key={k} className="rounded-full border border-border px-2.5 py-0.5">
            {k}
          </span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["/images/how-it-works/cat.webp", "/images/how-it-works/hamster.webp", "/images/how-it-works/parrot.webp"].map(
          (src, i) => (
            <div key={src} className="relative aspect-3/2 rounded-md bg-muted">
              <Image src={src} alt="" fill sizes="10rem" className="rounded-md object-cover" />
              {i === 0 && <Pointer className="right-1 -bottom-2" />}
            </div>
          ),
        )}
      </div>
    </Window>
  );
}
