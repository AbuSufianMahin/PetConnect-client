"use client";

import Image from "next/image";
import { PawPrint } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/shared/container";
import { useMotionAllowed } from "@/hooks/use-motion-allowed";
import { cn } from "@/lib/utils";

const chapters = [
  {
    title: "Care before the move",
    text: "Owners list each pet with its age, pickup place and full story. A pet that needs treatment first can get its own donation campaign.",
    src: "/images/mission/sleeping-dog.webp",
    alt: "A French bulldog puppy asleep in the arms of someone in a knitted jumper",
    position: "50% 50%",
  },
  {
    title: "Owners and adopters, side by side",
    text: "No middleman decides. The person caring for a pet reads every adoption request, and donors fund pets they have never met.",
    src: "/images/mission/sleeping-cats.webp",
    alt: "Two cats asleep side by side on a wooden bench in a garden",
    position: "50% 45%",
  },
  {
    title: "Home in a few steps",
    text: "Pick a kind, open a pet's page and send a request. You follow it, and can cancel it, from your dashboard.",
    src: "/images/mission/home.webp",
    alt: "A woman in a yellow raincoat holding a tabby cat close",
    position: "50% 40%",
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const pad = (v: number) => String(v).padStart(2, "0");

// Live at every screen size whenever motion is allowed. Under reduced motion the chapters stand
// side by side instead: the same words and pictures, nothing hidden.

function MissionHead({ live = false }: { live?: boolean }) {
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

export function Mission() {
  // The server renders the live version too, so the page doesn't swap layouts (and fetch every photo
  // a second time) on hydration. Only reduced-motion visitors switch, to the at-rest grid.
  const live = useMotionAllowed(true);

  return live ? <MissionLive /> : <MissionAtRest />;
}

/*
  Photo chapters: the section is three screens tall and its frame sticks under the navbar. Scrolling
  only picks the chapter in hand; each change then plays as a timed transition, so the motion is the
  same smooth glide with a mouse wheel's steps, a trackpad or a scrollbar drag, and runs back on the
  way up. The next photograph is uncovered over the last from its foot up while settling from a
  slight zoom.

  The wipe is two opposite translates (the clipping box slides up, the photo inside slides down by the
  same amount, so it stays put), which the compositor runs without repainting the photo. Scroll work
  only runs while the section is near, and only sets state when the chapter changes.
*/
function MissionLive() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = chapters.length;

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    let raf = 0;
    const read = () => {
      raf = 0;
      const s = section.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      // 0 when the frame first sticks, 1 when it lets go. Chapter k takes over a little before k/n,
      // so the last one holds for the longest stretch.
      const p = clamp((f.top - s.top) / (s.height - f.height));
      setActive(Math.min(n - 1, Math.floor(p * n + 0.15)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    let listening = false;
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        addEventListener("scroll", onScroll, { passive: true });
        addEventListener("resize", onScroll);
        read();
      } else {
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", onScroll);
      }
    };
    // Only follow the scroll while the section is within a screen of the viewport.
    const io = new IntersectionObserver(([entry]) => listen(entry.isIntersecting), {
      rootMargin: "100% 0px",
    });
    io.observe(section);
    read();

    return () => {
      io.disconnect();
      listen(false);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  return (
    // The pinned frame pads itself (pt-8 sm:pt-12, pb-8 sm:pb-12), so the margin tops it up to the other
    // sections' pt-10 sm:pt-16 lg:pt-20; padding here would change the 300svh scroll track.
    <section
      ref={sectionRef}
      aria-labelledby="mission-title"
      className="relative mt-2 h-[300svh] sm:mt-4 lg:mt-8"
    >
      <div
        ref={frameRef}
        className="sticky top-(--nav-h) h-[calc(100svh-var(--nav-h))] overflow-clip"
      >
        <Container className="grid h-full grid-rows-[auto_minmax(0,1fr)] gap-6 pt-8 pb-8 sm:gap-8 sm:pt-12 sm:pb-12 max-lg:[@media(max-height:43.75rem)]:gap-3 max-lg:[@media(max-height:43.75rem)]:pt-4">
          <MissionHead live />

          {/* The panel never covers the photograph: on a phone it sits under it, from md up beside it
              (so the photograph keeps the frame's full height). */}
          <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-3 sm:gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:grid-rows-1 md:gap-6">
            <div className="relative min-h-0 overflow-clip rounded-[1.75rem] bg-muted sm:rounded-[2rem]">
              {chapters.map((c, i) => {
                const shown = i <= active;
                const wipe =
                  i > 0 &&
                  "transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform";
                return (
                  <div
                    key={c.src}
                    className={cn(
                      "absolute inset-0 overflow-clip",
                      wipe,
                      i > 0 && (shown ? "translate-y-0" : "translate-y-full"),
                    )}
                  >
                    <div
                      className={cn(
                        "absolute inset-0",
                        wipe,
                        i > 0 && (shown ? "translate-y-0" : "-translate-y-full"),
                      )}
                    >
                      <Image
                        src={c.src}
                        alt={c.alt}
                        fill
                        sizes="(min-width: 1536px) 880px, (min-width: 768px) 60vw, calc(100vw - 1.5rem)"
                        className={cn(
                          "origin-bottom object-cover",
                          i > 0 &&
                            "transition-transform duration-1400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          i > 0 && (shown ? "scale-100" : "scale-[1.08]"),
                        )}
                        style={{ objectPosition: c.position }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* From xl the column holds every chapter as its own card, stacked: the cards up to the photo
                in hand show fully (the one in hand marked), the next one faintly, the rest not yet. */}
            <ol className="hidden min-h-0 flex-col gap-4 xl:flex">
              {chapters.map((c, i) => (
                <li
                  key={c.title}
                  className={cn(
                    "flex flex-1 flex-col justify-between gap-4 rounded-2xl border bg-card p-6 text-card-foreground transition-[opacity,translate,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    i === active
                      ? "border-primary/35 shadow-md dark:shadow-black/30"
                      : "border-border",
                    i <= active
                      ? "translate-y-0 opacity-100"
                      : i === active + 1
                        ? "translate-y-0 opacity-35"
                        : "translate-y-4 opacity-0",
                  )}
                >
                  <p
                    aria-hidden
                    className={cn(
                      "text-sm font-medium tracking-[0.02em] tabular-nums transition-colors duration-700",
                      i === active ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {pad(i + 1)}
                  </p>
                  <div>
                    <h3 className="text-2xl leading-[1.15] font-normal tracking-[-0.02em]">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-pretty text-muted-foreground">
                      {c.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Below xl, one panel shows the chapter in hand. */}
            <div className="relative z-10 grid content-start gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground sm:gap-4 sm:p-6 md:self-end md:p-8 xl:hidden max-md:[@media(max-height:43.75rem)]:gap-2 max-md:[@media(max-height:43.75rem)]:p-4">
              <p
                aria-hidden
                className="text-sm font-medium tracking-[0.02em] text-muted-foreground tabular-nums"
              >
                {pad(active + 1)} / {pad(n)}
              </p>
              {/* The chapters share one cell, so the panel is as tall as the longest and never jumps.
                  Only the one in hand shows; the others stay in the page for a screen reader. */}
              <ol className="grid">
                {chapters.map((c, i) => (
                  <li
                    key={c.title}
                    className={cn(
                      "[grid-area:1/1] transition-[opacity,translate]",
                      i === active
                        ? "translate-y-0 opacity-100 delay-150 duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        : "pointer-events-none translate-y-2 opacity-0 duration-200 ease-out",
                    )}
                  >
                    <h3 className="text-2xl leading-[1.15] font-normal tracking-[-0.02em] sm:text-[1.75rem] max-md:[@media(max-height:43.75rem)]:text-xl">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-pretty text-muted-foreground max-md:[@media(max-height:43.75rem)]:text-sm">
                      {c.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}


function MissionAtRest() {
  return (
    <section aria-labelledby="mission-title" className="pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      <Container>
        <MissionHead />
        <ol className="mt-10 grid gap-10 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {chapters.map((c) => (
            <li key={c.title}>
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-muted sm:aspect-4/5">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: c.position }}
                />
              </div>
              <h3 className="mt-5 text-xl leading-[1.2] font-normal tracking-[-0.02em] sm:text-2xl">
                {c.title}
              </h3>
              <p className="mt-2 text-pretty text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
