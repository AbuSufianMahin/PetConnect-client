import Image from "next/image";
import { Check } from "lucide-react";
import { Window } from "./window";

export function HomePreview() {
  return (
    <Window page="Pet details · Milo" className="flex items-center gap-3">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src="/images/how-it-works/cat.webp" alt="" fill sizes="3rem" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="font-heading text-base leading-tight">Milo</p>
        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 text-[0.6875rem] font-medium text-primary">
          <Check className="size-3" strokeWidth={2.5} />
          Adopted
        </span>
      </div>
    </Window>
  );
}
