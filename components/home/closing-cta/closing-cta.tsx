import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HandHeart, PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

// A wave line 2880 wide holding eight half-periods, so sliding it left by half its width loops without a seam.
// `startUp` picks whether it opens on a crest or a trough. Add "V80H0Z" to fill below it.
function waveLine(mid: number, amp: number, startUp: boolean) {
  const peak = (up: boolean) => mid + (up ? -amp : amp);
  let d = `M0 ${mid}C120 ${peak(startUp)} 240 ${peak(startUp)} 360 ${mid}`;
  for (let x = 720, up = !startUp; x <= 2880; x += 360, up = !up) d += `S${x - 120} ${peak(up)} ${x} ${mid}`;
  return d;
}

const frontLine = waveLine(44, 30, true);
const backLine = waveLine(36, 28, false);
const swoosh = "M4 13 C 48 5, 128 2, 196 8";
const stamp = "adopt a pet · list a pet · give · ";

const waveClass = "absolute inset-y-0 left-0 h-full w-[200%] max-w-none motion-reduce:animate-none";

// The page's last word, joined to the footer: the ink rises out of the paper in two waves drifting against
// each other, and the footer's links carry on under a hairline. The photograph sits in an arch that rises
// through the waves into the paper, the way the hero's quick links straddle its edge. "home" gets the
// hero's swoosh, so the page closes on the mark it opened with.
export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-cta-title"
      className="relative mt-12 bg-inverse text-inverse-foreground sm:mt-16"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full -mb-px h-10 overflow-hidden text-inverse sm:h-14 lg:h-20">
        <svg
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          className={cn(waveClass, "animate-[wave-drift_38s_linear_infinite_reverse] opacity-35 dark:text-hero-accent dark:opacity-25")}
        >
          <path d={`${backLine}V80H0Z`} fill="currentColor" />
        </svg>
        <svg viewBox="0 0 2880 80" preserveAspectRatio="none" className={cn(waveClass, "animate-[wave-drift_26s_linear_infinite]")}>
          <path d={`${frontLine}V80H0Z`} fill="currentColor" />
          {/* Evening: ink on a near-black page barely shows, so an amber line rides the crest. */}
          <path
            d={frontLine}
            fill="none"
            stroke="var(--hero-accent)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            className="hidden opacity-70 dark:block"
          />
        </svg>
      </div>

      <Container>
        <div className="grid border-b border-inverse-foreground/15 pb-8 md:grid-cols-12 md:items-center md:gap-x-8 lg:gap-x-10">
          {/* Phones: the arch first, on the right, so it can rise through the waves; centred at sm; from md it stands beside the words. */}
          <div className="relative z-10 -mt-10 ml-auto w-1/2 max-w-64 sm:mx-auto sm:-mt-14 sm:max-w-72 md:order-last md:col-span-5 md:col-start-8 md:w-full md:max-w-none lg:-mt-20 lg:mr-0 lg:max-w-100">
            {/* The top radius is 50% across and 40% down (a half circle on a 4:5 box); a "full" radius would make
                the browser scale every corner down to fit, flattening the rounded bottom. */}
            <div className="relative aspect-4/5 overflow-hidden rounded-t-[50%_40%] rounded-b-[2rem] bg-inverse-muted/20 shadow-2xl shadow-black/30">
              <Image
                src="/images/closing-cta/kitten-paw-in-hand.webp"
                alt="A tabby kitten lying on a white blanket, resting one paw in an open hand"
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, (min-width: 640px) 288px, 50vw"
                className="object-cover"
              />
            </div>

            {/* A stamp turning slowly over the arch's lower corner: the three things the site is for. */}
            <div
              aria-hidden
              className="absolute -bottom-3 -left-10 grid size-22 place-items-center rounded-full bg-hero-accent text-inverse shadow-lg sm:-left-14 sm:size-26 md:-left-8 lg:bottom-10 lg:-left-14 lg:size-28"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none">
                <defs>
                  <path id="closing-stamp-ring" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
                </defs>
                <text className="fill-current text-[9.5px] font-semibold tracking-[0.12em] uppercase">
                  <textPath href="#closing-stamp-ring" textLength="230">
                    {stamp}
                  </textPath>
                </text>
              </svg>
              <PawPrint className="size-6 sm:size-7 lg:size-8" strokeWidth={2} />
            </div>
          </div>

          <div className="mt-6 sm:mt-8 md:col-span-7 md:mt-0 md:pt-10 lg:pt-12">
            <div className="flex items-center gap-3 text-hero-accent">
              <PawPrint aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
              <p className="text-base font-medium sm:text-xl">Adopt, list, give</p>
              <span aria-hidden className="h-px max-w-40 flex-1 bg-hero-accent/40" />
            </div>

            <h2
              id="closing-cta-title"
              className="mt-3 text-[clamp(2rem,8.5vw,3rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:mt-4 md:text-[clamp(2.25rem,4.6vw,3rem)] lg:text-[clamp(3rem,5.2vw,4.75rem)]"
            >
              A pet near you is waiting for a{" "}
              <span className="relative inline-block whitespace-nowrap text-hero-accent">
                home
                <svg
                  aria-hidden
                  viewBox="0 0 200 20"
                  preserveAspectRatio="none"
                  className="absolute inset-x-0 top-[92%] h-[0.2em] w-full overflow-visible"
                >
                  <path
                    d={swoosh}
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-[0.07em]"
                  />
                </svg>
              </span>
              .
            </h2>

            <p className="mt-5 max-w-lg text-base text-pretty lg:max-w-md text-inverse-muted sm:text-lg">
              Browse the pets listed for adoption, or find a new home for one of yours. Both are free.
            </p>

            <div className="mt-4 flex flex-row gap-2">
              <Link
                href="/pet-listing"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 justify-center gap-2 rounded-xl px-4 text-sm sm:px-5 sm:text-base",
                  "bg-hero-accent text-inverse hover:bg-hero-accent/90 focus-visible:ring-hero-accent/50",
                )}
              >
                Find a pet to adopt
                <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
              <Link
                href="/dashboard/add-pet"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 justify-center rounded-xl border-inverse-foreground/25 bg-transparent px-4 text-sm text-inverse-foreground sm:px-5 sm:text-base",
                  "hover:bg-inverse-foreground/10 focus-visible:ring-inverse-foreground/40",
                )}
              >
                List a pet
              </Link>
            </div>

            <Link
              href="/donation-campaigns"
              className="underline group mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-inverse-muted transition-colors hover:text-inverse-foreground focus-visible:text-inverse-foreground sm:text-base"
            >
              <HandHeart aria-hidden className="size-4 text-hero-accent" />
              <span className="underline-offset-4">Or help a pet through a campaign</span>
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
