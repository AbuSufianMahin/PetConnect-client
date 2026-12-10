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
import { UserAvatar } from "./user-avatar";

// The signed-in user's avatar menu. NavAccount loads it only once someone is signed in, so the menu code is not
// part of the page's first download.
export function AccountMenu({ user, onLogOut }: { user: AuthUser; onLogOut: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Account menu" className="hidden rounded-full lg:block">
        <UserAvatar user={user} className="size-9" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block truncate font-medium text-foreground">{user.displayName}</span>
            <span className="block truncate">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/dashboard" />}>
          <LayoutDashboard aria-hidden />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onLogOut}>
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
