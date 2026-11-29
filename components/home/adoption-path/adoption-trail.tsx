"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMotionAllowed } from "@/hooks/use-motion-allowed";
import { cn } from "@/lib/utils";

export type Stop = {
  title: string;
  text: string;
  /** The picture of the screen this step happens on. Rendered on the server and passed in. */
  preview: React.ReactNode;
  /** Shown in the marker instead of the step number. */
  marker?: React.ReactNode;
};

// Trail geometry, in CSS pixels.
const STRIDE = 38; // distance along the trail between prints
const GAIT = 8; // how far each print sits left or right of the line
const CLEAR = 34; // no prints this close to a stop's centre
const SAMPLES = 64; // curve samples between two stops

type Point = { x: number; y: number };
type Print = Point & { a: number };
type Trail = { w: number; h: number; prints: Print[]; stops: number[] };

const cubic = (p0: number, p1: number, p2: number, p3: number, t: number) => {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};

/*
  Lays a trail of paw prints through the stops' centres: a cubic between each pair that leaves and
  arrives vertically, so it sways from one stop to the next and only ever runs downwards. The curve is
  sampled, then prints are stamped at an even stride, stepping left and right of the line and turned
  to face along it.
*/
function layTrail(wrap: HTMLElement, marks: HTMLElement[]): Trail {
  const box = wrap.getBoundingClientRect();
  const pts = marks.map((m) => {
    const r = m.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
  });

  const samples: Point[] = [pts[0]];
  for (let s = 0; s < pts.length - 1; s++) {
    const a = pts[s];
    const b = pts[s + 1];
    const k = (b.y - a.y) / 2;
    for (let i = 1; i <= SAMPLES; i++) {
      const t = i / SAMPLES;
      samples.push({ x: cubic(a.x, a.x, b.x, b.x, t), y: cubic(a.y, a.y + k, b.y - k, b.y, t) });
    }
  }

  const prints: Print[] = [];
  let next = STRIDE / 2;
  let walked = 0;
  let side = 1;
  for (let i = 1; i < samples.length; i++) {
    const p = samples[i - 1];
    const q = samples[i];
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const len = Math.hypot(dx, dy);
    if (!len) continue;
    const tx = dx / len;
    const ty = dy / len;
    while (walked + len >= next) {
      const f = (next - walked) / len;
      const x = p.x + dx * f - ty * GAIT * side;
      const y = p.y + dy * f + tx * GAIT * side;
      if (pts.every((c) => Math.hypot(c.x - x, c.y - y) > CLEAR)) {
        prints.push({ x, y, a: (Math.atan2(tx, -ty) * 180) / Math.PI });
      }
      side = -side;
      next += STRIDE;
    }
    walked += len;
  }

  return { w: box.width, h: box.height, prints, stops: pts.map((c) => c.y) };
}

export function AdoptionTrail({ stops }: { stops: Stop[] }) {
  const live = useMotionAllowed();
  const wrapRef = useRef<HTMLDivElement>(null);
  const markRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const printRefs = useRef<(SVGUseElement | null)[]>([]);
  const [trail, setTrail] = useState<Trail | null>(null);
  // How many stops the walk has reached. Every stop is shown until the walk first runs.
  const [reached, setReached] = useState(stops.length);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let last: Trail | null = null;
    const measure = () => {
      // The observer's first report repeats the measure below; skip it when nothing moved.
      const { width, height } = wrap.getBoundingClientRect();
      if (last && last.w === width && last.h === height) return;
      const marks = markRefs.current.filter((m): m is HTMLSpanElement => !!m);
      last = layTrail(wrap, marks);
      setTrail(last);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // The walk follows the scrollbar: everything above a line 60% down the window has been walked.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!live || !wrap || !trail) return;

    let raf = 0;
    const draw = () => {
      raf = 0;
      const tip = innerHeight * 0.6 - wrap.getBoundingClientRect().top;
      trail.prints.forEach((p, i) => {
        printRefs.current[i]?.toggleAttribute("data-on", p.y <= tip);
      });
      setReached(trail.stops.filter((y) => y <= tip).length);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    draw();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [live, trail]);

  // Under reduced motion every stop stays shown, even if the walk had run before it was switched on.
  const shown = live ? reached : stops.length;

  return (
    <div ref={wrapRef} className="relative mt-8 sm:mt-14 lg:mt-16">
      {trail && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
          <defs>
            {/* One paw, toes pointing up the page (-y), about 10px across before the 1.4 scale. */}
            <g id="adoption-paw">
              <ellipse cx="0" cy="1.8" rx="3.1" ry="2.7" />
              <circle cx="-3.5" cy="-2" r="1.25" />
              <circle cx="-1.25" cy="-3.9" r="1.35" />
              <circle cx="1.25" cy="-3.9" r="1.35" />
              <circle cx="3.5" cy="-2" r="1.25" />
            </g>
          </defs>
          {trail.prints.map((p, i) => (
            <use
              // By index, so a resize moves the prints instead of remounting them.
              key={i}
              ref={(el) => {
                printRefs.current[i] = el;
              }}
              href="#adoption-paw"
              transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.a.toFixed(1)}) scale(1.4)`}
              data-on={live ? undefined : ""}
              className="fill-foreground/12 transition-[fill] duration-300 data-on:fill-primary"
            />
          ))}
        </svg>
      )}

      {/* From lg the stops stand in two staggered columns either side of the trail: each spans two
          half rows, and the next starts half way down it on the other side, so no side sits empty. */}
      <ol className="relative grid gap-y-7 sm:gap-y-12 lg:grid-cols-[minmax(0,1fr)_8rem_8rem_minmax(0,1fr)] lg:gap-y-4">
        {stops.map((s, i) => {
          const on = i < shown;
          const right = i % 2 === 1;
          return (
            <li
              key={s.title}
              style={{ "--r": i + 1 } as React.CSSProperties}
              className={cn(
                "grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 [grid-template-areas:'mark_panel'] sm:gap-x-6",
                "lg:row-[var(--r)/span_2] lg:content-start lg:gap-x-0",
                right
                  ? "lg:col-[3/5] lg:grid-cols-[8rem_minmax(0,1fr)]"
                  : "lg:col-[1/3] lg:grid-cols-[minmax(0,1fr)_8rem] lg:[grid-template-areas:'panel_mark']",
              )}
            >
              {/* The marker on the trail, tied to its panel by a short line. */}
              <span
                ref={(el) => {
                  markRefs.current[i] = el;
                }}
                aria-hidden
                className={cn(
                  "relative z-10 mt-3 grid size-11 place-items-center self-start rounded-full border font-heading text-sm tabular-nums transition-[background-color,border-color,color,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-area:mark] sm:mt-4",
                  "before:absolute before:top-1/2 before:left-full before:h-px before:w-4 before:transition-colors before:duration-500 sm:before:w-6 lg:before:w-5",
                  right
                    ? "lg:mr-5 lg:justify-self-end"
                    : "lg:ml-5 lg:justify-self-start lg:before:right-full lg:before:left-auto",
                  on
                    ? "border-primary bg-primary text-primary-foreground before:bg-primary"
                    : "scale-90 border-border bg-background text-muted-foreground before:bg-border",
                )}
              >
                {s.marker ?? String(i + 1).padStart(2, "0")}
              </span>

              {/* One panel per step: its words and the screen it happens on, so each picture is plainly its own. */}
              <div
                className={cn(
                  "grid gap-4 rounded-2xl border bg-card p-4 text-card-foreground transition-[opacity,translate,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-area:panel] sm:p-5",
                  on ? "border-primary/30" : "translate-y-4 border-border opacity-40",
                )}
              >
                <div>
                  <p className="text-xs font-medium text-primary tabular-nums sm:text-sm">
                    Step {i + 1} <span className="text-muted-foreground">of {stops.length}</span>
                  </p>
                  <h3 className="mt-1 text-xl leading-[1.15] font-normal tracking-[-0.02em] sm:text-2xl xl:text-[1.75rem]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-pretty text-muted-foreground sm:mt-2 sm:text-base">{s.text}</p>
                </div>
                {s.preview}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
