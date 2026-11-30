import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "../container";
import { Logo } from "../logo";
import { DesktopNav } from "./desktop/desktop-nav";
import { inkOutline } from "./ink";
import { MobileMenu } from "./mobile/mobile-menu";
import { NavAccount } from "./account/nav-account";

const toggleClass = buttonVariants({ variant: "outline", size: "icon-lg" });

// A server component: only the active-link mark, the account end, the phone menu and the theme toggle
// run on the client. The bar is full width in the footer's ink, so the page opens and closes on the same colour;
// the band colours stay for separating sections.
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-(--nav-h) bg-inverse text-inverse-foreground **:focus-visible:outline-inverse-foreground">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <Container className="flex h-full items-center gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Logo inverse className="justify-self-start" />
        <DesktopNav />

        <div className="ml-auto flex items-center gap-2 justify-self-end">
          <AnimatedThemeToggler className={cn(toggleClass, inkOutline, "hidden sm:inline-flex")} />
          <NavAccount />
          <MobileMenu toggleClass={toggleClass} />
        </div>
      </Container>
    </header>
  );
}
