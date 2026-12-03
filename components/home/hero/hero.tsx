import Image from "next/image";
import { Container } from "@/components/shared/container";
import { HeroQuickLinks } from "./hero-quick-links";
import { HeroWord } from "./hero-word";
import { PetCategories } from "./pet-categories";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-4 pb-8 sm:pt-6 sm:pb-16">
      <Container>
        <div className="overflow-hidden rounded-[1.75rem] bg-band-cool shadow-lg sm:rounded-[2rem] sm:shadow-xl dark:shadow-black/40">
          <div className="relative">
            <div className="overflow-hidden bg-hero text-hero-foreground">
              <div className="grid items-end gap-4 px-4 pt-10 sm:px-10 md:px-16 md:pt-14 lg:grid-cols-[1fr_1.12fr] lg:gap-8 lg:pt-14">
                {/* [--rise-from:0.01]: so Chrome counts the heading as painted on the first frame (see globals.css). */}
                <div className="relative z-1 self-center pb-2 text-center animate-rise [--rise-from:0.01] lg:pb-16 lg:text-left">
                  <h1
                    id="hero-title"
                    className="text-[clamp(2rem,9.5vw,2.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-[clamp(2.5rem,6vw,3rem)] lg:text-[clamp(2.5rem,4.8vw,4.5rem)]"
                  >
                    <span className="sr-only">Find the right pet for you</span>
                    <span aria-hidden>
                      Find the Right
                      <br />
                      {/* nowrap: the longest word (Rabbit) must never push "for You" onto a third line. */}
                      <span className="whitespace-nowrap">
                        <HeroWord /> for You
                      </span>
                    </span>
                  </h1>
                  <p className="mx-auto mt-6 max-w-md text-base text-pretty text-hero-muted sm:text-lg lg:mx-0">
                    Cats, dogs, rabbits, fish and birds, each listed by the person caring for them now. Read a pet&apos;s
                    story and send an adoption request from its page.
                  </p>
                </div>

                <div className="relative -mx-4 pt-2 animate-rise delay-150 [--rise:20px] sm:mx-auto sm:w-full sm:max-w-xl sm:pt-0 lg:max-w-none">
                  {/* Sunrise rings behind the pets, centred on the band's lower edge; the band clips the lower half. */}
                  <span
                    aria-hidden
                    className="hero-rings absolute bottom-0 left-1/2 aspect-square w-[160%] -translate-x-1/2 translate-y-1/2"
                  />
                  <Image
                    src="/images/hero/group-of-pets.webp"
                    alt="A black and white cat, a golden retriever with a budgie on its head, a hamster, a lop-eared rabbit and a goldfish in a bowl"
                    width={1586}
                    height={992}
                    preload
                    sizes="(min-width: 1440px) 720px, (min-width: 1024px) 50vw, 90vw"
                    className="relative h-auto w-full"
                  />
                </div>
              </div>
            </div>

            <HeroQuickLinks />
          </div>

          <div className="px-4 pt-4 pb-5 sm:px-10 sm:pt-14 sm:pb-10 md:px-16 md:pt-16 md:pb-14 lg:pb-16">
            <h2 className="text-xl font-semibold tracking-tight sm:text-3xl">Browse pets by kind</h2>
            <PetCategories className="mt-2 sm:mt-4" />
          </div>
        </div>
      </Container>
    </section>
  );
}
