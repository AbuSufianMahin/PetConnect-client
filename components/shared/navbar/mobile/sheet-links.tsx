import Link from "next/link";
import { cn } from "@/lib/utils";
import type { NavLinkItem } from "../nav-data";

export function SheetLinks({ links, tile, onNavigate }: { links: NavLinkItem[]; tile: string; onNavigate: () => void }) {
  return (
    <ul>
      {links.map(({ name, href, icon: Icon }) => (
        <li key={href}>
          <Link href={href} onClick={onNavigate} className="flex h-12 items-center gap-3 font-medium">
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", tile)}>
              <Icon aria-hidden className="size-4" />
            </span>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
