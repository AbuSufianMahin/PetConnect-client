"use client";

import Link from "next/link";
import { LayoutDashboard, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { AuthUser } from "@/hooks/use-auth";
import { useUserRole } from "@/hooks/use-user-role";
import { cn } from "@/lib/utils";
import { UserAvatar } from "./user-avatar";
import { adoptLinks, rehomeLinks } from "../nav-data";

// Only the user's own lists. Adding a pet or starting a campaign stays in the Pets and Campaigns panels.
const shortcuts = [rehomeLinks[1], rehomeLinks[2], adoptLinks[0]];

// The signed-in user's avatar menu. NavAccount loads it only once someone is signed in, so the menu code is not
// part of the page's first download.
export function AccountMenu({ user, onLogOut }: { user: AuthUser; onLogOut: () => void }) {
  const { data: role } = useUserRole();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Account menu" className="hidden rounded-full lg:block">
        <UserAvatar user={user} className="size-9" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="flex items-center gap-2">
              <span className="truncate font-medium text-foreground">{user.displayName}</span>
              {role && (
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                    role === "admin" ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground",
                  )}
                >
                  {role}
                </span>
              )}
            </span>
            <span className="block truncate">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/dashboard" />} className="cursor-pointer">
          <LayoutDashboard aria-hidden />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {shortcuts.map(({ name, href, icon: Icon }) => (
            <DropdownMenuItem key={href} render={<Link href={href} />} className="cursor-pointer">
              <Icon aria-hidden />
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogOut} className="cursor-pointer">
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
