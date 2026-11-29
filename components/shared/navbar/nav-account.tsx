"use client";

import Link from "next/link";
import { ArrowRight, LayoutDashboard, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type AuthUser, useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { inkGhost, inkSolid } from "./ink";

export function UserAvatar({ user }: { user: AuthUser }) {
  return (
    <Avatar size="lg">
      {user.photoURL && <AvatarImage src={user.photoURL} alt="" referrerPolicy="no-referrer" />}
      <AvatarFallback>{(user.displayName || user.email || "?").charAt(0).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
}

// The bar's right end: the account menu when signed in, otherwise Log in and Create account.
export function NavAccount() {
  const { user, logOutUser } = useAuth();

  if (!user) {
    return (
      <>
        <Link
          href="/login"
          className={cn(buttonVariants({ variant: "ghost", size: "lg" }), inkGhost, "hidden lg:inline-flex")}
        >
          Log in
        </Link>
        <Link href="/register" className={cn(buttonVariants({ size: "lg" }), inkSolid, "hidden sm:inline-flex")}>
          Create account
          <ArrowRight aria-hidden className="transition-transform group-hover/button:translate-x-0.5" />
        </Link>
      </>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Account menu" className="hidden rounded-full lg:block">
        <UserAvatar user={user} />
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
        <DropdownMenuItem onClick={() => logOutUser()}>
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
