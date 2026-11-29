"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Plays once on load: Cat (held a little longer), then each other kind, and lands on Pet, which gets the swoosh.
// Plain CSS animations and a timer; there is no animation library.
const words = ["Cat", "Dog", "Rabbit", "Fish", "Pet"];
const last = words.length - 1;
const swoosh = "M4 13 C 48 5, 128 2, 196 8";

// On the first load, Cat is on screen from the server render, before this timer starts at hydration,
// so its hold counts from page load and ends ~1.6s in (or right after hydration, if that is later).
// Later mounts (client navigation back to home) start fresh and hold Cat for the full 1.6s.
let firstMount = true;
function catHold() {
  if (!firstMount) return 1600;
  firstMount = false;
  return Math.min(1600, Math.max(250, 1600 - performance.now()));
}

export function HeroWord() {
  const [step, setStep] = useState(0);
  const [width, setWidth] = useState<number>();
  const measureRef = useRef<HTMLSpanElement>(null);
  // Worked out once, so Strict Mode's second effect run in dev doesn't count as a later mount.
  const holdRef = useRef<number>(undefined);
  const done = step === last;

  useEffect(() => {
    // Once the line has settled, hand the width back to the text so it follows resizes.
    if (done) {
      const t = setTimeout(() => setWidth(undefined), 500);
      return () => clearTimeout(t);
    }
    // Reduced motion: skip straight to Pet.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setStep(last));
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => {
        const next = words[step + 1];
        const el = measureRef.current?.querySelector<HTMLElement>(
          `[data-word="${next}"]`,
        );
        setWidth(el?.offsetWidth);
        setStep(step + 1);
      },
      step === 0 ? (holdRef.current ??= catHold()) : 700,
    );
    return () => clearTimeout(t);
  }, [step, done]);

  return (
    <span className="relative inline-block text-hero-accent">
      <span
        ref={measureRef}
        className="invisible absolute top-0 left-0 flex flex-col items-start whitespace-nowrap"
      >
        {words.map((w) => (
          <span key={w} data-word={w}>
            {w}
          </span>
        ))}
      </span>

      <span
        style={{ width }}
        className="inline-flex mb-[-0.14em] overflow-hidden pb-[0.14em] align-bottom whitespace-nowrap transition-[width] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        <span
          key={step}
          className={cn(
            "inline-block",
            step > 0 &&
              "animate-[hero-word-in_450ms_cubic-bezier(0.22,1,0.36,1)]",
          )}
        >
          {words[step]}
        </span>
      </span>

      {/* Hand-drawn swoosh under the final "Pet". */}
      {done && (
        <svg
          aria-hidden
          viewBox="0 0 200 20"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-[94%] h-[0.2em] w-full overflow-visible"
        >
          {/* A thicker copy of the same curve, drawn along its length, reveals the stroke like a pen.
              The visible path keeps non-scaling-stroke, so its shape and thickness never change. */}
          <mask id="hero-swoosh" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="60">
            <path
              d={swoosh}
              pathLength={1}
              fill="none"
              stroke="white"
              strokeWidth={16}
              strokeLinecap="round"
              className="[stroke-dasharray:1] animate-[hero-draw_650ms_cubic-bezier(0.55,0.1,0.35,1)_350ms_both]"
            />
          </mask>
          <path
            d={swoosh}
            mask="url(#hero-swoosh)"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-[0.07em]"
          />
        </svg>
      )}
    </span>
  );
}
