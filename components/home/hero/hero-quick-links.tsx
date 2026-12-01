import Link from "next/link";
import { Flag, HandHeart, PawPrint, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Pets", href: "/pet-listing", icon: PawPrint },
  { name: "Campaigns", href: "/donation-campaigns", icon: HandHeart },
  { name: "About us", href: "#about", icon: Users },
  { name: "Missions", href: "#missions", icon: Flag },
];

// The pill's slot (--i) and visibility (--on) come from which link is hovered or focused: CSS only, no script.
const pillState = [
  // --d holds the slide back to slot 0 until the fade-out ends, so the pill fades where it is instead of drifting left.
  "[--i:0] [--on:0] [--d:300ms]",
  "has-[a:hover]:[--on:1] has-[a:focus-visible]:[--on:1] has-[a:hover]:[--d:0ms] has-[a:focus-visible]:[--d:0ms]",
  "has-[li:nth-child(2)>a:hover]:[--i:1] has-[li:nth-child(2)>a:focus-visible]:[--i:1]",
  "has-[li:nth-child(3)>a:hover]:[--i:2] has-[li:nth-child(3)>a:focus-visible]:[--i:2]",
  "has-[li:nth-child(4)>a:hover]:[--i:3] has-[li:nth-child(4)>a:focus-visible]:[--i:3]",
];

// Phones: a tab bar just below the band, on the page's 16px gutter. From sm: it straddles the band's lower edge,
// centred, then under the text column on large screens (its width matches the 1fr column of hero.tsx) so it never
// covers the pets. A dark pill slides to the hovered or focused link.
export function HeroQuickLinks() {
  return (
    <nav
      aria-label="Quick links"
      className={cn(
        "relative z-10 mx-2 mt-2 rounded-2xl sm:absolute sm:bottom-0 sm:left-1/2 sm:mx-0 sm:mt-0 sm:w-[calc(100%-5rem)] sm:max-w-xl md:w-[calc(100%-8rem)] sm:-translate-x-1/2 sm:translate-y-1/2 border border-border bg-card p-1 shadow-md sm:shadow-lg dark:shadow-black/40 animate-rise delay-300 lg:left-16 lg:w-[calc((100%-10rem)/2.12)] lg:max-w-none lg:translate-x-0",
        pillState,
      )}
    >
      <div className="relative">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 z-1 w-1/4 translate-x-[calc(var(--i)*100%)] rounded-xl bg-hero opacity-(--on) transition-[translate,opacity] [transition-delay:var(--d),0ms] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <ul className="grid grid-cols-4">
          {links.map(({ name, href, icon: Icon }) => (
            <li
              key={href}
              className="relative not-first:before:absolute not-first:before:top-1/2 not-first:before:left-0 not-first:before:h-8 not-first:before:w-px not-first:before:-translate-y-1/2 not-first:before:bg-border sm:not-first:before:h-5"
            >
              <Link
                href={href}
                className="group relative z-2 flex h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[0.6875rem] font-medium whitespace-nowrap transition-[color,scale] duration-200 hover:text-hero-foreground focus-visible:text-hero-foreground active:scale-[0.96] sm:h-12 sm:flex-row sm:gap-2 sm:px-2 sm:text-sm"
              >
                <Icon
                  aria-hidden
                  className="size-4 text-muted-foreground transition-colors duration-200 group-hover:text-hero-accent group-focus-visible:text-hero-accent lg:max-xl:hidden"
                />
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
