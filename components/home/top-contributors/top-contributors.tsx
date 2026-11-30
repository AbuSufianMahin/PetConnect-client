import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, HandHeart } from "lucide-react";
import { Container } from "@/components/shared/container";
import { boardGridClass, slotClass } from "./board-layout";
import { ContributorsBoard } from "./contributors-board";
import { OpenSpot } from "./open-spot";

export function TopContributors() {
  return (
    <section aria-labelledby="top-contributors-title" className="pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      <Container>
        <div className="grid gap-x-8 gap-y-3 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-primary">
              <HandHeart aria-hidden className="size-4.5 shrink-0 sm:size-6" strokeWidth={1.75} />
              <p className="text-base font-medium sm:text-xl">Top contributors</p>
              <span aria-hidden className="h-px flex-1 bg-primary/30" />
            </div>
            <h2
              id="top-contributors-title"
              className="mt-2 text-[clamp(1.625rem,6vw,3rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance sm:mt-3 lg:text-6xl"
            >
              The donors funding care
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-xl text-[0.9375rem] text-pretty text-muted-foreground sm:text-lg">
              Ranked by everything each person has given across all campaigns, refunds taken out. The five
              largest totals make the board.
            </p>
            <Link
              href="/donation-campaigns"
              className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline sm:text-base"
            >
              Browse campaigns
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* The board fetches on the server; open spots in each tier hold its place meanwhile. */}
        <Suspense
          fallback={
            <ol className={boardGridClass}>
              {slotClass.map((cls, i) => (
                <li key={i} aria-hidden className={cls}>
                  <OpenSpot rank={i + 1} pending />
                </li>
              ))}
            </ol>
          }
        >
          <ContributorsBoard />
        </Suspense>
      </Container>
    </section>
  );
}
