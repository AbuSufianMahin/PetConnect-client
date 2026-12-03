"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// The pet's photos: one large, with a row of thumbnails to switch it when there is more than one.
export function PetGallery({ photos, name }: { photos: string[]; name: string }) {
  const [shown, setShown] = useState(0);

  return (
    // From lg the large photo takes whatever height the details column beside it has, so the two end level.
    <div className="flex h-full flex-col">
      <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-muted lg:aspect-auto lg:min-h-80 lg:flex-1">
        <Image
          key={shown}
          src={photos[shown]}
          alt={`${name}, photo ${shown + 1} of ${photos.length}`}
          fill
          preload={shown === 0}
          sizes="(min-width: 1024px) 660px, 94vw"
          className="animate-in object-cover duration-300 fade-in"
        />
      </div>

      {photos.length > 1 && (
        <div className="mt-3 flex gap-2 sm:gap-3">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === shown}
              onClick={() => setShown(i)}
              className={cn(
                "relative size-14 overflow-hidden rounded-lg sm:size-18 ring-2 ring-offset-2 ring-offset-band-cool transition hover:-translate-y-0.5",
                i === shown ? "ring-foreground" : "ring-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image src={src} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
