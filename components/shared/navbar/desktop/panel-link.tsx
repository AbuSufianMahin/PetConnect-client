import Link from "next/link";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import type { NavLinkItem } from "../nav-data";

// A panel link with its icon on the home band colour for its topic; the line under the name is optional.
export function PanelLink({ link, tile, described = true }: { link: NavLinkItem; tile: string; described?: boolean }) {
  const Icon = link.icon;
  return (
    <li>
      <NavigationMenuLink
        render={<Link href={link.href} />}
        closeOnClick
        className={cn("gap-3 rounded-xl p-2.5", described ? "items-start" : "py-2")}
      >
        <span className={cn("grid shrink-0 place-items-center rounded-lg text-foreground", tile, described ? "size-9" : "size-8")}>
          <Icon aria-hidden className="size-4" />
        </span>
        <span className="grid gap-0.5">
          <span className="font-medium text-foreground">{link.name}</span>
          {described && <span className="text-xs leading-snug text-muted-foreground">{link.text}</span>}
        </span>
      </NavigationMenuLink>
    </li>
  );
}
