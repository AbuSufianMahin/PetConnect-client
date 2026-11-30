import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { CampaignsPanel } from "./campaigns-panel";
import { Current } from "./current";
import { navWords } from "../nav-data";
import { PetsPanel } from "./pets-panel";

// On the ink bar a link brightens on hover or while its panel is open; the current page's link keeps a tint.
const linkClass =
  "gap-2 text-inverse-foreground/80 hover:bg-inverse-foreground/10 hover:text-inverse-foreground focus:bg-inverse-foreground/10 focus:text-inverse-foreground data-popup-open:bg-inverse-foreground/10 data-popup-open:text-inverse-foreground data-popup-open:hover:bg-inverse-foreground/10 data-open:bg-inverse-foreground/10 data-open:hover:bg-inverse-foreground/10 data-open:focus:bg-inverse-foreground/10 in-data-current:bg-inverse-foreground/15 in-data-current:text-inverse-foreground";

export function DesktopNav() {
  return (
    <NavigationMenu align="center" className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        {navWords.map((word) => {
          const Icon = word.icon;
          const label = (
            <>
              <Icon aria-hidden className="size-4 shrink-0 text-hero-accent" />
              {word.name}
            </>
          );
          return (
            <NavigationMenuItem key={word.href}>
              <Current href={word.href} match={word.match}>
                {word.panel ? (
                  <NavigationMenuTrigger className={linkClass}>{label}</NavigationMenuTrigger>
                ) : (
                  <NavigationMenuLink
                    render={<Link href={word.href} />}
                    className={cn(navigationMenuTriggerStyle(), linkClass)}
                  >
                    {label}
                  </NavigationMenuLink>
                )}
              </Current>
              {word.panel && (
                <NavigationMenuContent>{word.panel === "pets" ? <PetsPanel /> : <CampaignsPanel />}</NavigationMenuContent>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
